export const API_BASE_URL = 'http://localhost:8080/api/v1'

export const API_ENDPOINTS = {
  TASKS: {
    BASE: '/tasks',
    CREATE: '/tasks/create',
    UPDATE: '/tasks/update',
    DELETE: (id: number) => `/tasks/${id}`,
    GET_BY_ID: (id: number) => `/tasks/${id}`,
    UNASSIGN: (id: number) => `/tasks/${id}/unassign`,
    GET_ASSIGNED_USER: (id: number) => `/tasks/user/${id}`,
  },
  EMPLOYEES: {
    BASE: '/employee',
    CREATE: '/employee/create',
    UPDATE: '/employee/update',
    DELETE: (id: number) => `/employee/${id}`,
    GET_BY_ID: (id: number) => `/employee/${id}`,
    DEACTIVATE: (id: number) => `/employee/${id}/deactivate`,
    ACTIVATE: (id: number) => `/employee/${id}/activate`,
    GET_TASKS: (id: number) => `/employee/${id}/tasks`,
    GET_BY_IDS: '/employee/by-ids',
  },
} as const

export const TASK_STATUS = {
  TODO: 'TODO',
  IN_PROGRESS: 'IN_PROGRESS',
  REVIEW: 'REVIEW',
  DONE: 'DONE',
} as const

export const TASK_STATUS_DISPLAY = {
  TODO: 'To Do',
  IN_PROGRESS: 'In Progress',
  REVIEW: 'Review',
  DONE: 'Done',
} as const

export const TASK_PRIORITY = {
  LOW: 'LOW',
  MEDIUM: 'MEDIUM',
  HIGH: 'HIGH',
  CRITICAL: 'CRITICAL',
} as const

export const TASK_PRIORITY_DISPLAY = {
  LOW: 'Low',
  MEDIUM: 'Medium',
  HIGH: 'High',
  CRITICAL: 'Critical',
} as const

export function statusToDisplay(status: string): string {
  return TASK_STATUS_DISPLAY[status as keyof typeof TASK_STATUS_DISPLAY] || status
}

export function displayToStatus(display: string): string {
  const entry = Object.entries(TASK_STATUS_DISPLAY).find(([_, value]) => value === display)
  return entry ? entry[0] : display
}

export function priorityToDisplay(priority: string): string {
  return TASK_PRIORITY_DISPLAY[priority as keyof typeof TASK_PRIORITY_DISPLAY] || priority
}

export function displayToPriority(display: string): string {
  const entry = Object.entries(TASK_PRIORITY_DISPLAY).find(([_, value]) => value === display)
  return entry ? entry[0] : display
}
