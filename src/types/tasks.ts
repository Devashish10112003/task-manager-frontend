export type TaskStatus = 'TODO' | 'IN_PROGRESS' | 'REVIEW' | 'DONE'
export type TaskPriority = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'

export interface Task {
  id: number
  title: string
  description: string
  assignedEmployeeId: number | null
  startDate: string
  endDate: string
  tags: string[]
  status: TaskStatus
  priority: TaskPriority
}
