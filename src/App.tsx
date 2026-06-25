import { useMemo, useState } from 'react'
import './App.css'
import { ConfirmDialog } from './components/ConfirmDialog'
import { EmptyState } from './components/EmptyState'
import { ErrorState } from './components/ErrorState'
import { LoadingState } from './components/LoadingState'
import { ProjectForm } from './components/ProjectForm'
import { ProjectList } from './components/ProjectList'
import { SummaryDashboard } from './components/SummaryDashboard'
import { Toolbar } from './components/Toolbar'
import { useProjects } from './hooks/useProjects'
import type { Project, ProjectInput, SortKey } from './types'

const PRIORITY_ORDER: Record<Project['priority'], number> = { High: 0, Medium: 1, Low: 2 }

export default function App() {
  const { projects, loadState, error, createProject, updateProject, deleteProject, resetToSeed } =
    useProjects()

  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [priorityFilter, setPriorityFilter] = useState('')
  const [sortKey, setSortKey] = useState<SortKey>('dueDate')

  const [formMode, setFormMode] = useState<'create' | 'edit' | null>(null)
  const [editingProject, setEditingProject] = useState<Project | null>(null)
  const [deletingProject, setDeletingProject] = useState<Project | null>(null)

  const hasActiveFilters = Boolean(search || statusFilter || priorityFilter)

  const visibleProjects = useMemo(() => {
    const term = search.trim().toLowerCase()

    const filtered = projects.filter((project) => {
      const matchesSearch =
        !term ||
        project.clientName.toLowerCase().includes(term) ||
        project.projectName.toLowerCase().includes(term)
      const matchesStatus = !statusFilter || project.status === statusFilter
      const matchesPriority = !priorityFilter || project.priority === priorityFilter
      return matchesSearch && matchesStatus && matchesPriority
    })

    return [...filtered].sort((a, b) => {
      if (sortKey === 'priority') return PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority]
      if (sortKey === 'clientName') return a.clientName.localeCompare(b.clientName)
      return a[sortKey].localeCompare(b[sortKey])
    })
  }, [projects, search, statusFilter, priorityFilter, sortKey])

  const openCreateForm = () => {
    setEditingProject(null)
    setFormMode('create')
  }

  const openEditForm = (project: Project) => {
    setEditingProject(project)
    setFormMode('edit')
  }

  const closeForm = () => {
    setFormMode(null)
    setEditingProject(null)
  }

  const handleFormSubmit = (input: ProjectInput) => {
    if (formMode === 'edit' && editingProject) {
      updateProject(editingProject.id, input)
    } else {
      createProject(input)
    }
    closeForm()
  }

  const clearFilters = () => {
    setSearch('')
    setStatusFilter('')
    setPriorityFilter('')
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Client Project Tracker</h1>
        <p className="app-subtitle">Manage client projects for the agency in one place.</p>
      </header>

      {loadState === 'loading' && <LoadingState />}

      {loadState === 'error' && (
        <ErrorState message={error ?? 'Something went wrong.'} onRetry={resetToSeed} />
      )}

      {loadState === 'ready' && (
        <>
          <SummaryDashboard projects={projects} />

          <Toolbar
            search={search}
            onSearchChange={setSearch}
            statusFilter={statusFilter}
            onStatusFilterChange={setStatusFilter}
            priorityFilter={priorityFilter}
            onPriorityFilterChange={setPriorityFilter}
            sortKey={sortKey}
            onSortKeyChange={setSortKey}
            onCreate={openCreateForm}
          />

          {visibleProjects.length === 0 ? (
            <EmptyState
              hasFilters={hasActiveFilters}
              onCreate={openCreateForm}
              onClearFilters={clearFilters}
            />
          ) : (
            <ProjectList
              projects={visibleProjects}
              onEdit={openEditForm}
              onDelete={setDeletingProject}
            />
          )}
        </>
      )}

      {formMode && (
        <ProjectForm initialValue={editingProject} onSubmit={handleFormSubmit} onCancel={closeForm} />
      )}

      {deletingProject && (
        <ConfirmDialog
          title="Delete Project"
          message={`Are you sure you want to delete "${deletingProject.projectName}"? This cannot be undone.`}
          onCancel={() => setDeletingProject(null)}
          onConfirm={() => {
            deleteProject(deletingProject.id)
            setDeletingProject(null)
          }}
        />
      )}
    </div>
  )
}
