import { useState, type FormEvent } from 'react'
import { PRIORITIES, STATUSES, type Project, type ProjectInput } from '../types'
import { validateProject, type FormErrors } from '../utils/validation'

interface ProjectFormProps {
  initialValue: Project | null
  onSubmit: (input: ProjectInput) => void
  onCancel: () => void
}

const emptyForm: ProjectInput = {
  clientName: '',
  projectName: '',
  description: '',
  status: 'Planning',
  priority: 'Medium',
  startDate: '',
  dueDate: '',
}

export function ProjectForm({ initialValue, onSubmit, onCancel }: ProjectFormProps) {
  const [form, setForm] = useState<ProjectInput>(
    initialValue ? { ...initialValue } : { ...emptyForm },
  )
  const [errors, setErrors] = useState<FormErrors>({})

  const update = <K extends keyof ProjectInput>(key: K, value: ProjectInput[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    const validationErrors = validateProject(form)
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length === 0) {
      onSubmit(form)
    }
  }

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="form-title">
      <div className="modal">
        <h2 id="form-title">{initialValue ? 'Edit Project' : 'New Project'}</h2>
        <form onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label htmlFor="clientName">Client Name</label>
            <input
              id="clientName"
              value={form.clientName}
              onChange={(e) => update('clientName', e.target.value)}
            />
            {errors.clientName && <span className="field-error">{errors.clientName}</span>}
          </div>

          <div className="field">
            <label htmlFor="projectName">Project Name</label>
            <input
              id="projectName"
              value={form.projectName}
              onChange={(e) => update('projectName', e.target.value)}
            />
            {errors.projectName && <span className="field-error">{errors.projectName}</span>}
          </div>

          <div className="field">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              value={form.description}
              onChange={(e) => update('description', e.target.value)}
              rows={3}
            />
          </div>

          <div className="field-row">
            <div className="field">
              <label htmlFor="status">Status</label>
              <select
                id="status"
                value={form.status}
                onChange={(e) => update('status', e.target.value as ProjectInput['status'])}
              >
                {STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
              {errors.status && <span className="field-error">{errors.status}</span>}
            </div>

            <div className="field">
              <label htmlFor="priority">Priority</label>
              <select
                id="priority"
                value={form.priority}
                onChange={(e) => update('priority', e.target.value as ProjectInput['priority'])}
              >
                {PRIORITIES.map((priority) => (
                  <option key={priority} value={priority}>
                    {priority}
                  </option>
                ))}
              </select>
              {errors.priority && <span className="field-error">{errors.priority}</span>}
            </div>
          </div>

          <div className="field-row">
            <div className="field">
              <label htmlFor="startDate">Start Date</label>
              <input
                id="startDate"
                type="date"
                value={form.startDate}
                onChange={(e) => update('startDate', e.target.value)}
              />
              {errors.startDate && <span className="field-error">{errors.startDate}</span>}
            </div>

            <div className="field">
              <label htmlFor="dueDate">Due Date</label>
              <input
                id="dueDate"
                type="date"
                value={form.dueDate}
                onChange={(e) => update('dueDate', e.target.value)}
              />
              {errors.dueDate && <span className="field-error">{errors.dueDate}</span>}
            </div>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn btn-secondary" onClick={onCancel}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {initialValue ? 'Save Changes' : 'Create Project'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
