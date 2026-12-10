import rawSimulations from '../data/simulations.json';

export interface SimulationConcept {
  title: string;
  formula?: string;
  explanation: string;
}

export interface SimulationEntry {
  id: string;
  name: string;
  slug: string;
  subject: string;
  category: string;
  shortDescription: string;
  detailedDescription: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  thumbnail?: string;
  simulationPath: string;
  status: 'available' | 'coming-soon' | 'maintenance';
  featured?: boolean;
  recommendedLandscape?: boolean;
  workspaceHeight?: string;
  tags: string[];
  learningObjectives: string[];
  instructions: string[];
  concepts: SimulationConcept[];
}

const simulations = rawSimulations as SimulationEntry[];

/** Returns all simulations marked as available in the central registry. */
export function getAvailableSimulations(): SimulationEntry[] {
  return simulations.filter((sim) => sim.status === 'available');
}

/** Returns featured available simulations for the homepage. */
export function getFeaturedSimulations(): SimulationEntry[] {
  const available = getAvailableSimulations();
  const featured = available.filter((sim) => sim.featured);
  return featured.length > 0 ? featured : available.slice(0, 3);
}

/** Finds an available simulation by its URL slug. */
export function getSimulationBySlug(slug: string): SimulationEntry | undefined {
  return getAvailableSimulations().find((sim) => sim.slug === slug);
}

/** Returns unique sorted subjects across available simulations. */
export function getSubjects(): string[] {
  return Array.from(new Set(getAvailableSimulations().map((s) => s.subject))).sort();
}

/** Returns unique sorted categories across available simulations. */
export function getCategories(): string[] {
  return Array.from(new Set(getAvailableSimulations().map((s) => s.category))).sort();
}

/** Returns subject counts for category exploration cards. */
export function getSubjectSummaries(): { subject: string; count: number; categories: string[] }[] {
  const available = getAvailableSimulations();
  const map = new Map<string, { count: number; categories: Set<string> }>();

  for (const sim of available) {
    const existing = map.get(sim.subject) ?? { count: 0, categories: new Set<string>() };
    existing.count += 1;
    existing.categories.add(sim.category);
    map.set(sim.subject, existing);
  }

  return Array.from(map.entries())
    .map(([subject, info]) => ({
      subject,
      count: info.count,
      categories: Array.from(info.categories).sort(),
    }))
    .sort((a, b) => a.subject.localeCompare(b.subject));
}

/** Returns related available simulations excluding the current one. */
export function getRelatedSimulations(currentSlug: string, limit = 3): SimulationEntry[] {
  const available = getAvailableSimulations().filter((s) => s.slug !== currentSlug);
  return available.slice(0, limit);
}
