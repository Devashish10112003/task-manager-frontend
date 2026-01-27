import { Trash2, Mail, CircleMinus, CirclePlus } from 'lucide-react'
import { useEmployeeStore } from '../store/useEmployeeStore'

const EmployeeRecord = () => {
  const employees = useEmployeeStore((s) => s.employees)
  const deactivateEmployee = useEmployeeStore((s) => s.deactivateEmployee)
  const activateEmployee = useEmployeeStore((s) => s.activateEmployee)
  const deleteEmployee = useEmployeeStore((s) => s.deleteEmployee)
  const employeeList = Object.values(employees)

  const handleDeactivate = async (id: number) => {
    if (!confirm('Are you sure you want to deactivate this employee?')) {
      return
    }
    try {
      await deactivateEmployee(id)
    } catch (error) {
      alert(
        error instanceof Error ? error.message : 'Failed to deactivate employee'
      )
    }
  }

  const handleActivate = async (id: number) => {
    if (!confirm('Are you sure you want to activate this employee?')) {
      return
    }
    try {
      await activateEmployee(id)
    } catch (error) {
      alert(
        error instanceof Error ? error.message : 'Failed to deactivate employee'
      )
    }
  }

  const handleDelete = async (id: number) => {
    if (
      !confirm(
        'Are you sure you want to delete this employee? This action cannot be undone.'
      )
    ) {
      return
    }
    try {
      await deleteEmployee(id)
    } catch (error) {
      alert(error instanceof Error ? error.message : 'Failed to delete employee')
    }
  }

  return (
    <div>
      {employeeList.length === 0 ? (
        <div style={{ padding: '1rem', textAlign: 'center' }}>
          No employees found
        </div>
      ) : (
        employeeList.map((employee) => (
          <div key={employee.id} className="employee-tupple">
            <div className="employee-detail">
              <img
                className="avatar"
                src={`https://api.dicebear.com/9.x/avataaars/svg?seed=${employee.name}`}
                alt="avatar"
              />
              <div>
                <p>{employee.name}</p>
                <div className="employee-email-container">
                  <Mail className="email-icon" />
                  <p className="employee-email">{employee.email}</p>
                </div>
                {employee.isDeactivated && (
                  <p style={{ color: 'orange', fontSize: '0.875rem' }}>
                    (Deactivated)
                  </p>
                )}
              </div>
            </div>
            <div>
              <div className="card-div-1-2">
                {!employee.isDeactivated && (
                  <CircleMinus
                    className="card-icon"
                    onClick={() => handleDeactivate(employee.id)}
                    style={{ cursor: 'pointer' }}
                    title="Deactivate employee"
                  />
                )}
                {employee.isDeactivated && (
                  <CirclePlus
                    className="card-icon"
                    onClick={() => handleActivate(employee.id)}
                    style={{ cursor: 'pointer' }}
                    title="Deactivate employee"
                  />
                )}
                <Trash2
                  className="card-icon"
                  onClick={() => handleDelete(employee.id)}
                  style={{ cursor: 'pointer' }}
                  title="Delete employee"
                />
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  )
}

export default EmployeeRecord