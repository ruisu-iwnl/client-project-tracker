import type { Project } from '../types'

interface ProjectListProps {
  projects: Project[]
  onEdit: (project: Project) => void
  onDelete: (project: Project) => void
}

function formatDate(value: string) {
  if (!value) return '—'
  return new Date(value + 'T00:00:00').toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

export function ProjectList({ projects, onEdit, onDelete }: ProjectListProps) {
  return (
    <table className="project-table">
      <thead>
        <tr>
          <th>Client</th>
          <th>Project</th>
          <th>Status</th>
          <th>Priority</th>
          <th>Due Date</th>
          <th aria-label="Actions" />
        </tr>
      </thead>
      <tbody>
        {projects.map((project) => (
          <tr key={project.id}>
            <td data-label="Client">{project.clientName}</td>
            <td data-label="Project">
              <div className="project-name">{project.projectName}</div>
              {project.description && (
                <div className="project-description">{project.description}</div>
              )}
            </td>
            <td data-label="Status">
              <span className={`badge badge-status-${slug(project.status)}`}>{project.status}</span>
            </td>
            <td data-label="Priority">
              <span className={`badge badge-priority-${slug(project.priority)}`}>
                {project.priority}
              </span>
            </td>
            <td data-label="Due Date">{formatDate(project.dueDate)}</td>
            <td data-label="Actions">
              <div className="actions-cell">
                <button type="button" className="btn btn-secondary btn-small" onClick={() => onEdit(project)}>
                  Edit
                </button>
                <button type="button" className="btn btn-danger btn-small" onClick={() => onDelete(project)}>
                  Delete
                </button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

function slug(value: string) {
  return value.toLowerCase().replace(/\s+/g, '-')
}
