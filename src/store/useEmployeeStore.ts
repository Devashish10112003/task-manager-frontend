import { create } from 'zustand'
import type { Employee } from '../types/employee'
import { employeeApi, ApiError } from '../services/api'

interface EmployeeStore {
  employees: Record<number, Employee>
  loading: boolean
  error: string | null
  fetchEmployees: () => Promise<void>
  createEmployee: (employee: { name: string; email: string }) => Promise<void>
  updateEmployee: (employee: {
    id: number
    name: string
    email: string
  }) => Promise<void>
  deleteEmployee: (id: number) => Promise<void>
  deactivateEmployee: (id: number) => Promise<void>
  activateEmployee: (id: number) => Promise<void>
  clearError: () => void
}

export const useEmployeeStore = create<EmployeeStore>((set, get) => ({
  employees: {},
  loading: false,
  error: null,

  fetchEmployees: async () => {
    set({ loading: true, error: null })
    try {
      const employees = await employeeApi.getAll()
      set({ employees, loading: false, error: null })
    } catch (error) {
      const message =
        error instanceof ApiError
          ? error.message
          : 'Failed to fetch employees'
      set({ loading: false, error: message })
    }
  },

  createEmployee: async (employee: { name: string; email: string }) => {
    set({ loading: true, error: null })
    try {
      await employeeApi.create(employee)
      // Refresh employees after creation
      await get().fetchEmployees()
    } catch (error) {
      const message =
        error instanceof ApiError
          ? error.message
          : 'Failed to create employee'
      set({ loading: false, error: message })
      throw error
    }
  },

  updateEmployee: async (employee: {
    id: number
    name: string
    email: string
  }) => {
    set({ loading: true, error: null })
    try {
      await employeeApi.update(employee)
      // Refresh employees after update
      await get().fetchEmployees()
    } catch (error) {
      const message =
        error instanceof ApiError
          ? error.message
          : 'Failed to update employee'
      set({ loading: false, error: message })
      throw error
    }
  },

  deleteEmployee: async (id: number) => {
    set({ loading: true, error: null })
    try {
      await employeeApi.delete(id)
      // Refresh employees after deletion
      await get().fetchEmployees()
    } catch (error) {
      const message =
        error instanceof ApiError
          ? error.message
          : 'Failed to delete employee'
      set({ loading: false, error: message })
      throw error
    }
  },

  deactivateEmployee: async (id: number) => {
    set({ loading: true, error: null })
    try {
      await employeeApi.deactivate(id)
      // Refresh employees after deactivation
      await get().fetchEmployees()
    } catch (error) {
      const message =
        error instanceof ApiError
          ? error.message
          : 'Failed to deactivate employee'
      set({ loading: false, error: message })
      throw error
    }
  },

  activateEmployee: async (id: number) => {
    set({ loading: true, error: null })
    try {
      await employeeApi.activate(id)
      // Refresh employees after activation
      await get().fetchEmployees()
    } catch (error) {
      const message =
        error instanceof ApiError
          ? error.message
          : 'Failed to activate employee'
      set({ loading: false, error: message })
      throw error
    }
  },

  clearError: () => set({ error: null }),
}))
