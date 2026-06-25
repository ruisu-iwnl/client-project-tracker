import { PRIORITIES, STATUSES, type ProjectInput } from '../types'

export type FormErrors = Partial<Record<keyof ProjectInput, string>>

export function validateProject(input: ProjectInput): FormErrors {
  const errors: FormErrors = {}

  if (!input.clientName.trim()) errors.clientName = 'Client name is required.'
  if (!input.projectName.trim()) errors.projectName = 'Project name is required.'

  if (!input.status) errors.status = 'Status is required.'
  else if (!STATUSES.includes(input.status)) errors.status = 'Status is not valid.'

  if (!input.priority) errors.priority = 'Priority is required.'
  else if (!PRIORITIES.includes(input.priority)) errors.priority = 'Priority is not valid.'

  if (!input.startDate) errors.startDate = 'Start date is required.'
  if (!input.dueDate) errors.dueDate = 'Due date is required.'

  if (input.startDate && input.dueDate && input.dueDate < input.startDate) {
    errors.dueDate = 'Due date cannot be earlier than start date.'
  }

  return errors
}
