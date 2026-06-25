import { STATUSES, type Project } from '../types'

interface SummaryDashboardProps {
  projects: Project[]
}

export function SummaryDashboard({ projects }: SummaryDashboardProps) {
  return (
    <div className="summary">
      <div className="summary-card summary-card--total">
        <span className="summary-count">{projects.length}</span>
        <span className="summary-label">Total Projects</span>
      </div>
      {STATUSES.map((status) => {
        const count = projects.filter((p) => p.status === status).length
        return (
          <div key={status} className="summary-card">
            <span className="summary-count">{count}</span>
            <span className="summary-label">{status}</span>
          </div>
        )
      })}
    </div>
  )
}
