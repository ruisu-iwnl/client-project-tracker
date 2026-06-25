import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { ProjectForm } from './ProjectForm'

describe('ProjectForm', () => {
  it('shows validation errors instead of submitting when required fields are empty', async () => {
    const onSubmit = vi.fn()
    render(<ProjectForm initialValue={null} onSubmit={onSubmit} onCancel={vi.fn()} />)

    await userEvent.click(screen.getByRole('button', { name: 'Create Project' }))

    expect(await screen.findByText('Client name is required.')).toBeInTheDocument()
    expect(screen.getByText('Project name is required.')).toBeInTheDocument()
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('submits the entered values once the form is valid', async () => {
    const onSubmit = vi.fn()
    render(<ProjectForm initialValue={null} onSubmit={onSubmit} onCancel={vi.fn()} />)

    await userEvent.type(screen.getByLabelText('Client Name'), 'Acme Corp')
    await userEvent.type(screen.getByLabelText('Project Name'), 'Website Redesign')
    await userEvent.type(screen.getByLabelText('Start Date'), '2026-01-01')
    await userEvent.type(screen.getByLabelText('Due Date'), '2026-02-01')
    await userEvent.click(screen.getByRole('button', { name: 'Create Project' }))

    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({
        clientName: 'Acme Corp',
        projectName: 'Website Redesign',
        startDate: '2026-01-01',
        dueDate: '2026-02-01',
      }),
    )
  })

  it('rejects a due date earlier than the start date', async () => {
    const onSubmit = vi.fn()
    render(<ProjectForm initialValue={null} onSubmit={onSubmit} onCancel={vi.fn()} />)

    await userEvent.type(screen.getByLabelText('Client Name'), 'Acme Corp')
    await userEvent.type(screen.getByLabelText('Project Name'), 'Website Redesign')
    await userEvent.type(screen.getByLabelText('Start Date'), '2026-02-01')
    await userEvent.type(screen.getByLabelText('Due Date'), '2026-01-01')
    await userEvent.click(screen.getByRole('button', { name: 'Create Project' }))

    expect(
      await screen.findByText('Due date cannot be earlier than start date.'),
    ).toBeInTheDocument()
    expect(onSubmit).not.toHaveBeenCalled()
  })
})
