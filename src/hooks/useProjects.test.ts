import { act, renderHook, waitFor } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import { useProjects } from './useProjects'
import type { ProjectInput } from '../types'

const STORAGE_KEY = 'project-tracker:projects'

const newProject: ProjectInput = {
  clientName: 'Test Co',
  projectName: 'New Project',
  description: '',
  status: 'Planning',
  priority: 'Low',
  startDate: '2026-01-01',
  dueDate: '2026-02-01',
}

beforeEach(() => {
  localStorage.clear()
})

describe('useProjects', () => {
  it('loads seed data into a ready state when storage is empty', async () => {
    const { result } = renderHook(() => useProjects())
    expect(result.current.loadState).toBe('loading')

    await waitFor(() => expect(result.current.loadState).toBe('ready'))
    expect(result.current.projects.length).toBeGreaterThan(0)
  })

  it('creates, updates, and deletes a project, persisting to localStorage', async () => {
    const { result } = renderHook(() => useProjects())
    await waitFor(() => expect(result.current.loadState).toBe('ready'))
    const initialCount = result.current.projects.length

    let createdId = -1
    act(() => {
      createdId = result.current.createProject(newProject).id
    })
    expect(result.current.projects).toHaveLength(initialCount + 1)
    expect(result.current.projects[0].projectName).toBe('New Project')

    act(() => {
      result.current.updateProject(createdId, { ...newProject, projectName: 'Renamed Project' })
    })
    expect(result.current.projects.find((p) => p.id === createdId)?.projectName).toBe(
      'Renamed Project',
    )

    act(() => {
      result.current.deleteProject(createdId)
    })
    expect(result.current.projects).toHaveLength(initialCount)
    expect(result.current.projects.find((p) => p.id === createdId)).toBeUndefined()

    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
    expect(stored).toHaveLength(initialCount)
  })

  it('recovers from corrupted storage via resetToSeed', async () => {
    localStorage.setItem(STORAGE_KEY, '{not valid json')
    const { result } = renderHook(() => useProjects())

    await waitFor(() => expect(result.current.loadState).toBe('error'))
    expect(result.current.error).toBeTruthy()

    act(() => {
      result.current.resetToSeed()
    })
    await waitFor(() => expect(result.current.loadState).toBe('ready'))
    expect(result.current.projects.length).toBeGreaterThan(0)
  })
})
