import { useCallback, useEffect, useState } from 'react'
import seedProjects from '../data/projects.json'
import type { Project, ProjectInput } from '../types'

const STORAGE_KEY = 'project-tracker:projects'
const SIMULATED_DELAY_MS = 400

type LoadState = 'loading' | 'ready' | 'error'

function readFromStorage(): Project[] | null {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return null
  return JSON.parse(raw) as Project[]
}

function writeToStorage(projects: Project[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(projects))
}

export function useProjects() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loadState, setLoadState] = useState<LoadState>('loading')
  const [error, setError] = useState<string | null>(null)

  const load = useCallback(() => {
    setLoadState('loading')
    setError(null)

    window.setTimeout(() => {
      try {
        const stored = readFromStorage()
        const data = stored ?? (seedProjects as Project[])
        setProjects(data)
        if (!stored) writeToStorage(data)
        setLoadState('ready')
      } catch {
        setError('Could not load saved projects. Your stored data may be corrupted.')
        setLoadState('error')
      }
    }, SIMULATED_DELAY_MS)
  }, [])

  useEffect(() => {
    load()
  }, [load])

  const persist = (next: Project[]) => {
    setProjects(next)
    try {
      writeToStorage(next)
    } catch {
      setError('Changes could not be saved to local storage.')
    }
  }

  const createProject = (input: ProjectInput) => {
    const nextId = projects.reduce((max, p) => Math.max(max, p.id), 0) + 1
    const created: Project = { id: nextId, ...input }
    persist([created, ...projects])
    return created
  }

  const updateProject = (id: number, input: ProjectInput) => {
    persist(projects.map((p) => (p.id === id ? { id, ...input } : p)))
  }

  const deleteProject = (id: number) => {
    persist(projects.filter((p) => p.id !== id))
  }

  const resetToSeed = () => {
    localStorage.removeItem(STORAGE_KEY)
    load()
  }

  return {
    projects,
    loadState,
    error,
    createProject,
    updateProject,
    deleteProject,
    reload: load,
    resetToSeed,
  }
}
