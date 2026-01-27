import { useEffect, useState } from 'react'
import { Plus, X } from 'lucide-react'
import { useTaskStore } from '../store/useTaskStore'
import { useEmployeeStore } from '../store/useEmployeeStore'
import { TASK_PRIORITY, displayToPriority } from '../config/api'
import type { Task, TaskStatus, TaskPriority } from '../types/tasks'

interface UpdateTaskModalProps {
  task: Task
  isOpen: boolean
  onClose: () => void
}

export function UpdateTaskModal({
  task,
  isOpen,
  onClose,
}: UpdateTaskModalProps) {
  const updateTask = useTaskStore((s) => s.updateTask)
  const unassignTask = useTaskStore((s) => s.unassignTask);
  const employees = useEmployeeStore((s) => s.employees)
  const employeeList = Object.values(employees)
  const activeEmployeeList= employeeList.filter(
  employee => !employee.isDeactivated
);

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState<TaskPriority>(TASK_PRIORITY.MEDIUM as TaskPriority)
  const [status, setStatus] = useState<TaskStatus>(task.status)
  const [assignedTo, setAssignedTo] = useState('')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [tags, setTags] = useState<string[]>([])
  const [tagInput, setTagInput] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!isOpen) return

    setTitle(task.title)
    setDescription(task.description)
    setPriority(task.priority)
    setStatus(task.status)
    setAssignedTo(task.assignedEmployeeId?.toString() ?? '')
    setStartDate(task.startDate)
    setEndDate(task.endDate)
    setTags(task.tags)
    setTagInput('')
    setError(null)
  }, [task, isOpen])

  const handleAddTag = () => {
    const tag = tagInput.trim()
    if (tag && !tags.includes(tag)) {
      setTags([...tags, tag])
      setTagInput('')
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    if (!title.trim() || !startDate || !endDate) {
      setError('Please fill in all required fields')
      return
    }

    setIsSubmitting(true)

    try {
      if (assignedTo === '' && task.assignedEmployeeId !== null) {
        await unassignTask(task.id)
      }

      await updateTask({
        ...task,
        title: title.trim(),
        description: description.trim(),
        priority,
        status,
        assignedEmployeeId: assignedTo === '' ? null : parseInt(assignedTo),
        startDate,
        endDate,
        tags,
      })

      onClose()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update task')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleClose = () => {
    if (!isSubmitting) {
      setError(null)
      onClose()
    }
  }

  if (!isOpen) return null

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Update Task</h2>
          <button
            className="icon-btn"
            onClick={handleClose}
            disabled={isSubmitting}
          >
            <X />
          </button>
        </div>

        <form className="modal-form" onSubmit={handleSubmit}>
          {error && (
            <div className="error-message" style={{ color: 'red', marginBottom: '1rem' }}>
              {error}
            </div>
          )}

          <div className="form-group">
            <label>Task Title *</label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              disabled={isSubmitting}
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              disabled={isSubmitting}
            />
          </div>

          <div className="form-group">
            <label>Tags</label>
            <div className="tag-input-row">
              <input
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={(e) =>
                  e.key === 'Enter' && (e.preventDefault(), handleAddTag())
                }
                placeholder="Press Enter"
                disabled={isSubmitting}
              />
              <button
                type="button"
                onClick={handleAddTag}
                disabled={isSubmitting}
              >
                <Plus size={16} />
              </button>
            </div>

            <div className="tag-list">
              {tags.map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                  <button
                    onClick={() => setTags(tags.filter((t) => t !== tag))}
                    disabled={isSubmitting}
                  >
                    <X size={12} />
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label>Priority</label>
            <select
              value={priority}
              onChange={(e) =>
                setPriority(displayToPriority(e.target.value) as TaskPriority)
              }
              disabled={isSubmitting}
            >
              <option value={TASK_PRIORITY.LOW}>Low</option>
              <option value={TASK_PRIORITY.MEDIUM}>Medium</option>
              <option value={TASK_PRIORITY.HIGH}>High</option>
              <option value={TASK_PRIORITY.CRITICAL}>Critical</option>
            </select>
          </div>

          <div className="form-group">
            <label>Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as TaskStatus)}
              disabled={isSubmitting}
            >
              <option value="TODO">To Do</option>
              <option value="IN_PROGRESS">In Progress</option>
              <option value="REVIEW">Review</option>
              <option value="DONE">Done</option>
            </select>
          </div>

          <div className="form-group">
            <label>Assign to</label>
            <select
              value={assignedTo}
              onChange={(e) => setAssignedTo(e.target.value)}
              disabled={isSubmitting}
            >
              <option value="">Unassigned</option>
              {activeEmployeeList.map((emp) => (
                <option key={emp.id} value={emp.id}>
                  {emp.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Start Date *</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              required
              disabled={isSubmitting}
            />
          </div>

          <div className="form-group">
            <label>End Date *</label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              required
              disabled={isSubmitting}
            />
          </div>

          <div className="modal-actions">
            <button
              type="button"
              className="btn-secondary"
              onClick={handleClose}
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button type="submit" className="btn-primary" disabled={isSubmitting}>
              {isSubmitting ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
