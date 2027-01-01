import manifest from './command-manifest.json'

export interface CommandTab {
  label: string
  key: string
  route: string
}

export interface CommandMetric {
  label: string
  value: string
  note: string
}

export interface CommandDepartment {
  name: string
  key: string
  role: string
  subtitle: string
  metrics: [string, string, string][]
  nav: string
  workflow: string
  guard: string
  tabs: CommandTab[]
}

export interface CommandRow {
  id: string
  cells: string[]
  created: string
  brand: string
  values: Record<string, unknown>
  audit: unknown[]
}

export type CommandLayout =
  | 'analytics'
  | 'queue'
  | 'calendar'
  | 'table'
  | 'ledger'
  | 'funnel'
  | 'cards'
  | 'profile'
  | 'kanban'
  | 'media'
  | 'exercise'
  | 'blog'
  | 'create'
  | 'catalog'
  | 'settings'
  | 'feed'
  | 'inbox'
  | 'leaderboard'
  | 'health'
  | 'workflow'
  | 'tree'
  | 'search'
  | 'brand'

export interface CommandView {
  dept: string
  label: string
  key: string
  route: string
  layout: CommandLayout
  purpose: string
  action: string
  cols: string[]
  fields: string[]
  gate: string
  rows: CommandRow[]
}

export interface CommandManifest {
  version: string
  stage: string
  departments: CommandDepartment[]
  views: CommandView[]
  route_count: number
  department_count: number
  design: string
  source: string
}

const baseline = manifest as unknown as CommandManifest
const contentOverview: CommandView = {
  dept: 'content', label: 'Overview', key: 'content-overview', route: '/admin/content', layout: 'analytics',
  purpose: 'Inspect saved editorial documents and navigate to the corresponding workspace.', action: 'Create draft',
  cols: ['Document', 'Format', 'Status', 'Owner'], fields: [], gate: 'Review and publishing require connected approval records.', rows: [],
}
export const COMMAND_MANIFEST: CommandManifest = {
  ...baseline,
  views: [...baseline.views, contentOverview],
  route_count: baseline.views.length + 1,
  departments: baseline.departments.map(dept => dept.key === 'content' ? {
    ...dept, tabs: [{ label: 'Overview', key: contentOverview.key, route: contentOverview.route }, ...dept.tabs],
  } : dept),
}

export function canonicalCommandRoute(route: string): string {
  const aliases: Record<string, string> = {
    '/admin': '/admin/founder/decision-brief', '/admin/content/queue': '/admin/content/content-queue',
    '/admin/content/media': '/admin/content/media-library', '/admin/content/exercises': '/admin/content/exercise-library',
    '/admin/content/create': '/admin/content/create-content', '/admin/content/published': '/admin/content/publish',
  }
  if (aliases[route]) return aliases[route]
  if (route === '/admin/content') return route
  const dept = COMMAND_MANIFEST.departments.find(item => route === `/admin/${item.key}`)
  return dept?.tabs[0]?.route || route
}

export function findViewByRoute(route: string): CommandView | null {
  return COMMAND_MANIFEST.views.find((view) => view.route === route) ?? null
}

export function findDepartment(key: string): CommandDepartment | null {
  return COMMAND_MANIFEST.departments.find((dept) => dept.key === key) ?? null
}

export function departmentByView(view: CommandView): CommandDepartment | null {
  return findDepartment(view.dept)
}
