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

export const COMMAND_MANIFEST = manifest as unknown as CommandManifest

export function findViewByRoute(route: string): CommandView | null {
  return COMMAND_MANIFEST.views.find((view) => view.route === route) ?? null
}

export function findDepartment(key: string): CommandDepartment | null {
  return COMMAND_MANIFEST.departments.find((dept) => dept.key === key) ?? null
}

export function departmentByView(view: CommandView): CommandDepartment | null {
  return findDepartment(view.dept)
}
