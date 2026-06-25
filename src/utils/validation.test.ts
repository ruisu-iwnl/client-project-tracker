import { describe, expect, it } from 'vitest'
import { validateProject } from './validation'
import type { ProjectInput } from '../types'

const validInput: ProjectInput = {
  clientName: 'Acme Corp',
  projectName: 'Website Redesign',
  description: 'Redesign the site',
  status: 'Planning',
  priority: 'Medium',
  startDate: '2026-01-01',
  dueDate: '2026-02-01',
}

describe('validateProject', () => {
  it('returns no errors for valid input', () => {
    expect(validateProject(validInput)).toEqual({})
  })

  it('requires clientName and projectName', () => {
    const errors = validateProject({ ...validInput, clientName: '', projectName: '  ' })
    expect(errors.clientName).toBeDefined()
    expect(errors.projectName).toBeDefined()
  })

  it('rejects an invalid status or priority', () => {
    const errors = validateProject({
      ...validInput,
      status: 'Bogus' as ProjectInput['status'],
      priority: 'Bogus' as ProjectInput['priority'],
    })
    expect(errors.status).toBeDefined()
    expect(errors.priority).toBeDefined()
  })

  it('rejects a due date earlier than the start date', () => {
    const errors = validateProject({
      ...validInput,
      startDate: '2026-02-01',
      dueDate: '2026-01-01',
    })
    expect(errors.dueDate).toBe('Due date cannot be earlier than start date.')
  })

  it('allows the due date to equal the start date', () => {
    const errors = validateProject({ ...validInput, startDate: '2026-01-01', dueDate: '2026-01-01' })
    expect(errors.dueDate).toBeUndefined()
  })
})
