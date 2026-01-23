import { useState } from 'react'
import { Plus } from 'lucide-react'
import { useEmployeeStore } from '../store/useEmployeeStore'

const EmployeeForm = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const createEmployee = useEmployeeStore((s) => s.createEmployee)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    if (!name.trim() || !email.trim()) {
      setError('Please fill in all required fields')
      return
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address')
      return
    }

    setIsSubmitting(true)

    try {
      await createEmployee({
        name: name.trim(),
        email: email.trim(),
      })
      // Reset form on success
      setName('')
      setEmail('')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create employee')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="add-employee-form">
      <p className="add-employee-title">Add New Employee</p>
      <form onSubmit={handleSubmit}>
        {error && (
          <div style={{ color: 'red', marginBottom: '1rem' }}>{error}</div>
        )}
        <p>Full Name*</p>
        <input
          className="employee-input"
          type="text"
          placeholder="Enter full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          disabled={isSubmitting}
        />
        <p>Email Address*</p>
        <input
          className="employee-input"
          type="email"
          placeholder="email@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          disabled={isSubmitting}
        />
        <button
          type="submit"
          className="add-employee-button"
          disabled={isSubmitting}
        >
          <Plus className="tag-icon" />
          <div>
            <p>{isSubmitting ? 'Adding...' : 'Add Employee'}</p>
          </div>
        </button>
      </form>
    </div>
  )
}

export default EmployeeForm