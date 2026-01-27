import { Trash2, Calendar, Pencil, Tag } from 'lucide-react'
import { useState } from 'react'
import { useTaskStore } from '../store/useTaskStore'
import { useEmployeeStore } from '../store/useEmployeeStore'
import { UpdateTaskModal } from '../modal/updateTaskModal'
import { TASK_STATUS, statusToDisplay, displayToStatus } from '../config/api'
import type { Task, TaskStatus } from '../types/tasks'

interface CardProps {
  title: string
  description: string
  startDate: Date
  endDate: Date
  tags?: string[]
  priority: string
  status: string
  avatar?: string
  assignedUser?: string
  taskId?: number
}

const Card = ({
  title,
  description,
  startDate,
  endDate,
  tags,
  priority,
  status,
  avatar,
  assignedUser,
  taskId,
}: CardProps) => {
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false)
  const deleteTask = useTaskStore((s) => s.deleteTask)
  const updateTask = useTaskStore((s) => s.updateTask)
  const unassignTask = useTaskStore((s)=> s.unassignTask)
  const tasks = useTaskStore((s) => s.tasks)
  const employees = useEmployeeStore((s) => s.employees)
  const employeeList = Object.values(employees)

  const task = taskId ? tasks.find((t) => t.id === taskId) : null

  const handleDelete = async () => {
    if (!taskId || !confirm('Are you sure you want to delete this task?')) {
      return
    }
    try {
      await deleteTask(taskId)
    } catch (error) {
      alert(error instanceof Error ? error.message : 'Failed to delete task')
    }
  }

  const handleStatusChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
    if (!task) return

    const newStatus = displayToStatus(e.target.value) as TaskStatus
    try {
      await updateTask({
        ...task,
        status: newStatus,
      })
    } catch (error) {
      alert(error instanceof Error ? error.message : 'Failed to update status')
    }
  }

  const handleAssignmentChange = async (
    e: React.ChangeEvent<HTMLSelectElement>
  ) => {
    if (!task) return
    const value=e.target.value;
    try {
      if (value === '' && task.assignedEmployeeId !== null) {
      // 🔥 Explicit unassign endpoint
      await unassignTask(task.id)
      return
    }

      await updateTask({
        ...task,
        assignedEmployeeId: parseInt(value),
      })
    } catch (error) {
      alert(error instanceof Error ? error.message : 'Failed to update assignment')
    }
  }

  return (
    <>
      <div className="card">
        <div className="card-div-1">
          <div className="card-div-1-1">
            <p>{title}</p>
            <p className="task-description">{description}</p>
          </div>
          <div className="card-div-1-2">
            <Trash2 className="card-icon" onClick={handleDelete} style={{ cursor: 'pointer' }} />
            <Pencil
              onClick={() => setIsUpdateModalOpen(true)}
              className="card-icon"
              style={{ cursor: 'pointer' }}
            />
          </div>
        </div>
        <div className="card-div-5">
          {tags?.map((tag, index) => (
            <span
              key={tag}
              className={`tag tag-color-${(index % 6) + 1}`}
            >
              <Tag className="card-tag-icon" />
              {tag}
            </span>
          ))}
        </div>
        <div className="card-div-2">
          <p className={`priority ${priority.toLowerCase()}`}>{priority}</p>
          <div className="date">
            <Calendar className="date-icon" />
            <p>
              {startDate.toLocaleDateString()} - {endDate.toLocaleDateString()}
            </p>
          </div>
        </div>
        <div className="card-div-3">
          <div>
            <p>Assigned to</p>
            <select
              value={task?.assignedEmployeeId?.toString() || ''}
              onChange={handleAssignmentChange}
            >
              <option value="">Unassigned</option>
              {employeeList.map((employee) => (
                <option key={employee.id} value={employee.id}>
                  {employee.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <p>Status</p>
            <select value={statusToDisplay(status)} onChange={handleStatusChange}>
              <option value="To Do">To Do</option>
              <option value="In Progress">In Progress</option>
              <option value="Review">Review</option>
              <option value="Done">Done</option>
            </select>
          </div>
        </div>
        {assignedUser !== 'Unassigned' && assignedUser && (
          <div className="employee">
            <img
              className="avatar-task-card"
              src={`https://api.dicebear.com/9.x/avataaars/svg?seed=${avatar || assignedUser}`}
              alt="avatar"
            />
            <p>{assignedUser}</p>
          </div>
        )}
      </div>
      {task && (
        <UpdateTaskModal
          task={task}
          isOpen={isUpdateModalOpen}
          onClose={() => setIsUpdateModalOpen(false)}
        />
      )}
    </>
  )
}

export default Card