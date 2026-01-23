import type { Task, TaskStatus, TaskPriority } from '../types/tasks'
import type { Employee } from '../types/employee'

export interface TaskCardView {
  title: string
  description: string
  startDate: Date
  endDate: Date
  priority: string
  status: string
  avatar: string
  assignedUser: string
  tags: string[]
}

export function mapTaskToCard(
  task: Task,
  employees: Record<number, Employee>
): TaskCardView {
  const employee = task.assignedEmployeeId
    ? employees[task.assignedEmployeeId]
    : null

  return {
    title: task.title,
    description: task.description,
    startDate: new Date(task.startDate),
    endDate: new Date(task.endDate),
    priority: mapPriority(task.priority),
    status: mapStatus(task.status),
    avatar: employee?.name?.[0] ?? '?',
    assignedUser: employee?.name ?? 'Unassigned',
    tags: task.tags,
  }
}

import { statusToDisplay, priorityToDisplay } from '../config/api'

function mapStatus(status: TaskStatus): string {
  return statusToDisplay(status)
}

function mapPriority(priority: TaskPriority): string {
  return priorityToDisplay(priority)
}
