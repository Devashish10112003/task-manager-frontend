import { API_BASE_URL, API_ENDPOINTS } from '../config/api'
import type { Task } from '../types/tasks'
import type { Employee } from '../types/employee'

export interface ApiResponse<T> {
  status: number
  success: boolean
  data: T | null
  message: string | null
}

export class ApiError extends Error {
  status: number
  data: any

  constructor(status: number, message: string, data: any = null) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.data = data
  }
}

async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  const url = `${API_BASE_URL}${endpoint}`
  
  const defaultHeaders: HeadersInit = {
    'Content-Type': 'application/json',
  }

  const config: RequestInit = {
    ...options,
    headers: {
      ...defaultHeaders,
      ...options.headers,
    },
  }

  try {
    const response = await fetch(url, config)
    const json = await response.json()

    if (!response.ok) {
      throw new ApiError(
        response.status,
        json.message || `HTTP error! status: ${response.status}`,
        json.data
      )
    }

    return {
      status: json.status || response.status,
      success: json.success ?? true,
      data: json.data,
      message: json.message || null,
    }
  } catch (error) {
    if (error instanceof ApiError) {
      throw error
    }
    throw new ApiError(
      500,
      error instanceof Error ? error.message : 'Network error occurred',
      null
    )
  }
}

export const taskApi = {
  getAll: async (): Promise<Task[]> => {
    const response = await apiRequest<Task[]>(API_ENDPOINTS.TASKS.BASE)
    return response.data || []
  },

  // Get task by ID
  getById: async (id: number): Promise<Task> => {
    const response = await apiRequest<Task>(API_ENDPOINTS.TASKS.GET_BY_ID(id))
    if (!response.data) {
      throw new ApiError(404, 'Task not found')
    }
    return response.data
  },

  create: async (task: Omit<Task, 'id'>): Promise<number> => {
    const response = await apiRequest<{ id: number }>(
      API_ENDPOINTS.TASKS.CREATE,
      {
        method: 'POST',
        body: JSON.stringify({
          title: task.title,
          description: task.description,
          startDate: task.startDate,
          endDate: task.endDate,
          tags: task.tags,
          status: task.status,
          priority: task.priority,
          assignedEmployeeId: task.assignedEmployeeId,
        }),
      }
    )
    return response.data?.id || 0
  },

  update: async (task: Task): Promise<Task> => {
    const response = await apiRequest<Task>(API_ENDPOINTS.TASKS.UPDATE, {
      method: 'PATCH',
      body: JSON.stringify({
        id: task.id,
        title: task.title,
        description: task.description,
        startDate: task.startDate,
        endDate: task.endDate,
        tags: task.tags,
        status: task.status,
        priority: task.priority,
        assignedEmployeeId: task.assignedEmployeeId,
      }),
    })
    if (!response.data) {
      throw new ApiError(404, 'Task not found')
    }
    return response.data
  },

  delete: async (id: number): Promise<void> => {
    await apiRequest(API_ENDPOINTS.TASKS.DELETE(id), {
      method: 'DELETE',
    })
  },

  unassign: async (id: number): Promise<Task> => {
    const response = await apiRequest<Task>(API_ENDPOINTS.TASKS.UNASSIGN(id), {
      method: 'PATCH',
    })
    if (!response.data) {
      throw new ApiError(404, 'Task not found')
    }
    return response.data
  },
}

export const employeeApi = {
  // Get all employees
  getAll: async (): Promise<Record<number, Employee>> => {
    const response = await apiRequest<Record<number, Employee>>(
      API_ENDPOINTS.EMPLOYEES.BASE
    )
    return response.data || {}
  },

  getById: async (id: number): Promise<Employee> => {
    const response = await apiRequest<Employee>(
      API_ENDPOINTS.EMPLOYEES.GET_BY_ID(id)
    )
    if (!response.data) {
      throw new ApiError(404, 'Employee not found')
    }
    return response.data
  },

  create: async (employee: { name: string; email: string }): Promise<number> => {
    const response = await apiRequest<{ id: number }>(
      API_ENDPOINTS.EMPLOYEES.CREATE,
      {
        method: 'POST',
        body: JSON.stringify(employee),
      }
    )
    return response.data?.id || 0
  },

  update: async (employee: {
    id: number
    name: string
    email: string
  }): Promise<Employee> => {
    const response = await apiRequest<Employee>(API_ENDPOINTS.EMPLOYEES.UPDATE, {
      method: 'PATCH',
      body: JSON.stringify(employee),
    })
    if (!response.data) {
      throw new ApiError(404, 'Employee not found')
    }
    return response.data
  },

  delete: async (id: number): Promise<void> => {
    await apiRequest(API_ENDPOINTS.EMPLOYEES.DELETE(id), {
      method: 'DELETE',
    })
  },

  deactivate: async (id: number): Promise<Employee> => {
    const response = await apiRequest<Employee>(
      API_ENDPOINTS.EMPLOYEES.DEACTIVATE(id),
      {
        method: 'PATCH',
      }
    )
    if (!response.data) {
      throw new ApiError(404, 'Employee not found')
    }
    return response.data
  },

  activate: async (id: number): Promise<Employee> => {
    const response = await apiRequest<Employee>(
      API_ENDPOINTS.EMPLOYEES.ACTIVATE(id),
      {
        method: 'PATCH',
      }
    )
    if (!response.data) {
      throw new ApiError(404, 'Employee not found')
    }
    return response.data
  },
}
