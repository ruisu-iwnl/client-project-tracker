interface EmptyStateProps {
  hasFilters: boolean
  onCreate: () => void
  onClearFilters: () => void
}

export function EmptyState({ hasFilters, onCreate, onClearFilters }: EmptyStateProps) {
  if (hasFilters) {
    return (
      <div className="state-panel">
        <p>No projects match your search or filters.</p>
        <button type="button" className="btn btn-secondary" onClick={onClearFilters}>
          Clear filters
        </button>
      </div>
    )
  }

  return (
    <div className="state-panel">
      <p>No projects yet. Create your first project to get started.</p>
      <button type="button" className="btn btn-primary" onClick={onCreate}>
        New Project
      </button>
    </div>
  )
}
