export const STATUSES = ['Planning', 'In Progress', 'On Hold', 'Completed'] as const
export const PRIORITIES = ['Low', 'Medium', 'High'] as const

export type Status = (typeof STATUSES)[number]
export type Priority = (typeof PRIORITIES)[number]

export interface Project {
  id: number
  clientName: string
  projectName: string
  description: string
  status: Status
  priority: Priority
  startDate: string
  dueDate: string
}

export type ProjectInput = Omit<Project, 'id'>

export type SortKey = 'dueDate' | 'startDate' | 'priority' | 'clientName'
