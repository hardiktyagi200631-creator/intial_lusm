import rawSimulations from '../data/simulations.json';
import rawCategories from '../data/categories.json';
import rawSimulationFaqs from '../data/simulation-faqs.json';

export interface SimulationConcept {
  title: string;
  formula?: string;
  explanation: string;
}

export interface SimulationFAQ {
  question: string;
  answer: string;
  link?: {
    href: string;
    label: string;
  };
}

export interface SimulationEntry {
  id: string;
  name: string;
  slug: string;
  subject: string;
  category: string;
  shortDescription: string;
  detailedDescription: string;
  seoTitle?: string;
  metaDescription?: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  thumbnail?: string;
  simulationPath: string;
  status: 'available' | 'coming-soon' | 'maintenance';
  indexable?: boolean;
  lastModified?: string;
  featured?: boolean;
  recommendedLandscape?: boolean;
  workspaceHeight?: string;
  tags: string[];
  learningObjectives: string[];
  instructions: string[];
  concepts: SimulationConcept[];
  observations?: string[];
  applications?: string[];
  faqs?: SimulationFAQ[];
}

export interface CategoryFAQ {
  question: string;
  answer: string;
  link?: {
    href: string;
    label: string;
  };
}

export interface CategoryEntry {
  slug: string;
  subject: string;
  creativeName: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  howItHelps: string;
  subcategories: string[];
  relatedSubjects: string[];
  faqs: CategoryFAQ[];
}

const simulationFaqs = rawSimulationFaqs as Record<string, SimulationFAQ[]>;
const simulations = (rawSimulations as SimulationEntry[]).map((sim) => ({
  ...sim,
  indexable: sim.indexable ?? true,
  faqs: sim.faqs ?? simulationFaqs[sim.slug] ?? [],
}));
const categories = rawCategories as CategoryEntry[];

// Build-time registry validation to catch duplicate slugs or broken metadata early
const seenSlugs = new Set<string>();
for (const sim of simulations) {
  if (!sim.slug || !/^[a-z0-9-]+$/.test(sim.slug)) {
    throw new Error(`Invalid simulation slug "${sim.slug}" in simulations.json`);
  }
  if (seenSlugs.has(sim.slug)) {
    throw new Error(`Duplicate simulation slug "${sim.slug}" in simulations.json`);
  }
  seenSlugs.add(sim.slug);
  if (sim.status === 'available' && (!sim.name || !sim.shortDescription || !sim.simulationPath)) {
    throw new Error(`Simulation "${sim.slug}" is missing required metadata.`);
  }
}

/** Returns all simulations marked as available in the central registry. */
export function getAvailableSimulations(): SimulationEntry[] {
  return simulations.filter((sim) => sim.status === 'available');
}

/** Returns available simulations eligible for search engine indexing and sitemap inclusion. */
export function getIndexableSimulations(): SimulationEntry[] {
  return getAvailableSimulations().filter((sim) => sim.indexable !== false);
}

/** Returns featured available simulations for the homepage. */
export function getFeaturedSimulations(): SimulationEntry[] {
  const available = getAvailableSimulations();
  const featured = available.filter((sim) => sim.featured);
  return featured.length > 0 ? featured : available.slice(0, 6);
}

/** Returns the most recently added simulations (preserving registry append order). */
export function getRecentlyAddedSimulations(limit = 6): SimulationEntry[] {
  const available = getAvailableSimulations();
  return [...available].reverse().slice(0, limit);
}

/** Finds an available simulation by its URL slug. */
export function getSimulationBySlug(slug: string): SimulationEntry | undefined {
  return getAvailableSimulations().find((sim) => sim.slug === slug);
}

/** Returns unique sorted subjects across available simulations. */
export function getSubjects(): string[] {
  return Array.from(new Set(getAvailableSimulations().map((s) => s.subject))).sort();
}

/** Returns unique sorted subcategories across available simulations. */
export function getCategories(): string[] {
  return Array.from(new Set(getAvailableSimulations().map((s) => s.category))).sort();
}

/** Returns all discipline category definitions that have at least one active simulation. */
export function getActiveCategories(): (CategoryEntry & { count: number; subcategoriesActive: string[] })[] {
  const available = getAvailableSimulations();
  return categories
    .map((cat) => {
      const sims = available.filter((s) => s.subject === cat.subject);
      const subcategoriesActive = Array.from(new Set(sims.map((s) => s.category))).sort();
      return {
        ...cat,
        count: sims.length,
        subcategoriesActive,
      };
    })
    .filter((cat) => cat.count > 0);
}

/** Finds an active discipline category by its URL slug. */
export function getCategoryBySlug(slug: string): (CategoryEntry & { count: number; subcategoriesActive: string[] }) | undefined {
  return getActiveCategories().find((cat) => cat.slug === slug);
}

/** Finds an active discipline category by subject name. */
export function getCategoryBySubject(subject: string): (CategoryEntry & { count: number; subcategoriesActive: string[] }) | undefined {
  return getActiveCategories().find((cat) => cat.subject === subject);
}

/** Returns all available simulations for a given subject. */
export function getSimulationsBySubject(subject: string): SimulationEntry[] {
  return getAvailableSimulations().filter((s) => s.subject === subject);
}

/** Returns subject counts and category slugs for exploration cards. */
export function getSubjectSummaries(): {
  subject: string;
  slug: string;
  creativeName: string;
  count: number;
  categories: string[];
}[] {
  return getActiveCategories().map((cat) => ({
    subject: cat.subject,
    slug: cat.slug,
    creativeName: cat.creativeName,
    count: cat.count,
    categories: cat.subcategoriesActive,
  }));
}

/** Returns related available simulations prioritizing same category, same subject, and cross-subject links. */
export function getRelatedSimulations(currentSlug: string, limit = 3): SimulationEntry[] {
  const available = getAvailableSimulations();
  const current = available.find((s) => s.slug === currentSlug);
  if (!current) return available.slice(0, limit);

  const currentCat = getCategoryBySubject(current.subject);
  const relatedSubjects = new Set(
    (currentCat?.relatedSubjects ?? [])
      .map((slug) => getCategoryBySlug(slug)?.subject)
      .filter((s): s is string => Boolean(s)),
  );

  const scored = available
    .filter((s) => s.slug !== currentSlug)
    .map((s) => {
      let score = 0;
      if (s.category === current.category) score += 4;
      if (s.subject === current.subject) score += 2;
      if (relatedSubjects.has(s.subject)) score += 1;
      return { sim: s, score };
    })
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, limit).map((item) => item.sim);
}
