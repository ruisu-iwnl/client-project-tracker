import { PRIORITIES, STATUSES, type SortKey } from '../types'

interface ToolbarProps {
  search: string
  onSearchChange: (value: string) => void
  statusFilter: string
  onStatusFilterChange: (value: string) => void
  priorityFilter: string
  onPriorityFilterChange: (value: string) => void
  sortKey: SortKey
  onSortKeyChange: (value: SortKey) => void
  onCreate: () => void
}

export function Toolbar({
  search,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  priorityFilter,
  onPriorityFilterChange,
  sortKey,
  onSortKeyChange,
  onCreate,
}: ToolbarProps) {
  return (
    <div className="toolbar">
      <input
        type="search"
        placeholder="Search by client or project name…"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        className="toolbar-search"
        aria-label="Search projects"
      />

      <select
        value={statusFilter}
        onChange={(e) => onStatusFilterChange(e.target.value)}
        aria-label="Filter by status"
      >
        <option value="">All Statuses</option>
        {STATUSES.map((status) => (
          <option key={status} value={status}>
            {status}
          </option>
        ))}
      </select>

      <select
        value={priorityFilter}
        onChange={(e) => onPriorityFilterChange(e.target.value)}
        aria-label="Filter by priority"
      >
        <option value="">All Priorities</option>
        {PRIORITIES.map((priority) => (
          <option key={priority} value={priority}>
            {priority}
          </option>
        ))}
      </select>

      <select
        value={sortKey}
        onChange={(e) => onSortKeyChange(e.target.value as SortKey)}
        aria-label="Sort projects"
      >
        <option value="dueDate">Sort by Due Date</option>
        <option value="startDate">Sort by Start Date</option>
        <option value="priority">Sort by Priority</option>
        <option value="clientName">Sort by Client Name</option>
      </select>

      <button type="button" className="btn btn-primary" onClick={onCreate}>
        New Project
      </button>
    </div>
  )
}
