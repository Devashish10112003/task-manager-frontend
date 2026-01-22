interface Employee {
  id: number
  name: string
}

interface UpdateTaskModalProps {
  task: {
    id: number
    title: string
    description: string
    priority: 'low' | 'medium' | 'high' | 'critical'
    status: 'todo' | 'in-progress' | 'review' | 'done'
    assignedTo: string | null
    startDate: string
    dueDate: string
    tags: string[]
  }
  employees: Employee[]
  isOpen: boolean
  onClose: () => void
  onUpdateTask: (
    taskId: number,
    updatedTask: {
      title: string
      description: string
      priority: 'low' | 'medium' | 'high' | 'critical'
      assignedTo: string | null
      startDate: string
      dueDate: string
      tags: string[]
    }
  ) => void
}

import { useEffect, useState } from 'react'
import { Plus, X } from 'lucide-react'

export function UpdateTaskModal({
  task,
  employees,
  isOpen,
  onClose,
  onUpdateTask,
}: UpdateTaskModalProps) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] =
    useState<'low' | 'medium' | 'high' | 'critical'>('medium')
  const [assignedTo, setAssignedTo] = useState('')
  const [startDate, setStartDate] = useState('')
  const [dueDate, setDueDate] = useState('')
  const [tags, setTags] = useState<string[]>([])
  const [tagInput, setTagInput] = useState('')

  // 🔑 Prefill form when modal opens
  useEffect(() => {
    if (!isOpen) return

    setTitle(task.title)
    setDescription(task.description)
    setPriority(task.priority)
    setAssignedTo(task.assignedTo ?? '')
    setStartDate(task.startDate)
    setDueDate(task.dueDate)
    setTags(task.tags)
    setTagInput('')
  }, [task, isOpen])

  const handleAddTag = () => {
    const tag = tagInput.trim().toLowerCase()
    if (tag && !tags.includes(tag)) {
      setTags([...tags, tag])
      setTagInput('')
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim() || !dueDate) return

    onUpdateTask(task.id, {
      title: title.trim(),
      description: description.trim(),
      priority,
      assignedTo: assignedTo || null,
      startDate,
      dueDate,
      tags,
    })

    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal-header">
          <h2>Update Task</h2>
          <button className="icon-btn" onClick={onClose}>
            <X />
          </button>
        </div>

        <form className="modal-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Task Title *</label>
            <input value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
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
              />
              <button type="button" onClick={handleAddTag}>
                <Plus size={16} />
              </button>
            </div>

            <div className="tag-list">
              {tags.map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                  <button onClick={() => setTags(tags.filter((t) => t !== tag))}>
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
              onChange={(e) => setPriority(e.target.value as any)}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="critical">Critical</option>
            </select>
          </div>

          <div className="form-group">
            <label>Assign to</label>
            <select
              value={assignedTo}
              onChange={(e) => setAssignedTo(e.target.value)}
            >
              <option value="">Unassigned</option>
              {employees.map((emp) => (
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
            />
          </div>

          <div className="form-group">
            <label>Due Date *</label>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />
          </div>

          <div className="modal-actions">
            <button
              type="button"
              className="btn-secondary"
              onClick={onClose}
            >
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
