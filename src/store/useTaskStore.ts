import { create } from 'zustand'
import type { Task } from '../types/tasks'
import { taskApi, ApiError } from '../services/api'

interface TaskStore {
  tasks: Task[]
  loading: boolean
  error: string | null
  fetchTasks: () => Promise<void>
  createTask: (task: Omit<Task, 'id'>) => Promise<void>
  updateTask: (task: Task) => Promise<void>
  deleteTask: (id: number) => Promise<void>
  unassignTask: (id: number) => Promise<void>
  clearError: () => void
}

export const useTaskStore = create<TaskStore>((set, get) => ({
  tasks: [],
  loading: false,
  error: null,

  fetchTasks: async () => {
    set({ loading: true, error: null })
    try {
      const tasks = await taskApi.getAll()
      set({ tasks, loading: false, error: null })
    } catch (error) {
      const message =
        error instanceof ApiError
          ? error.message
          : 'Failed to fetch tasks'
      set({ loading: false, error: message })
    }
  },

  createTask: async (task: Omit<Task, 'id'>) => {
    set({ loading: true, error: null })
    try {
      await taskApi.create(task)
      // Refresh tasks after creation
      await get().fetchTasks()
    } catch (error) {
      const message =
        error instanceof ApiError
          ? error.message
          : 'Failed to create task'
      set({ loading: false, error: message })
      throw error
    }
  },

  updateTask: async (task: Task) => {
    set({ loading: true, error: null })
    try {
      await taskApi.update(task)
      // Refresh tasks after update
      await get().fetchTasks()
    } catch (error) {
      const message =
        error instanceof ApiError
          ? error.message
          : 'Failed to update task'
      set({ loading: false, error: message })
      throw error
    }
  },

  deleteTask: async (id: number) => {
    set({ loading: true, error: null })
    try {
      await taskApi.delete(id)
      // Refresh tasks after deletion
      await get().fetchTasks()
    } catch (error) {
      const message =
        error instanceof ApiError
          ? error.message
          : 'Failed to delete task'
      set({ loading: false, error: message })
      throw error
    }
  },

  unassignTask: async (id: number) => {
    set({ loading: true, error: null })
    try {
      await taskApi.unassign(id)
      // Refresh tasks after unassignment
      await get().fetchTasks()
    } catch (error) {
      const message =
        error instanceof ApiError
          ? error.message
          : 'Failed to unassign task'
      set({ loading: false, error: message })
      throw error
    }
  },

  clearError: () => set({ error: null }),
}))
