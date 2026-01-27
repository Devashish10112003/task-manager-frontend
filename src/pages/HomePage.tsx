import { useState, useEffect } from 'react'
import Header from '../components/Header'
import Navigator from '../components/Navigator'
import CardContainer from '../components/CardContainer'
import EmployeeForm from '../components/EmployeeForm'
import EmployeeRecord from '../components/EmployeeRecord'
import { Plus } from 'lucide-react'
import { AddTaskModal } from '../modal/addTaskModal'
import { useEmployeeStore } from '../store/useEmployeeStore'
import { useTaskStore } from '../store/useTaskStore'
import { toast } from 'react-toastify'

const HomePage = () => {
  const [tab, setTab] = useState<'tasks' | 'employees'>('tasks')
  const [isAddTaskModalOpen, setIsAddTaskModalOpen] = useState(false)

  const fetchEmployees = useEmployeeStore((s) => s.fetchEmployees)
  const fetchTasks = useTaskStore((s) => s.fetchTasks)
  const employeesLoading = useEmployeeStore((s) => s.loading)
  const tasksLoading = useTaskStore((s) => s.loading)
  const employeesError = useEmployeeStore((s) => s.error)
  const tasksError = useTaskStore((s) => s.error)

  // Fetch data on component mount
  useEffect(() => {
    fetchEmployees()
    fetchTasks()
  }, [fetchEmployees, fetchTasks])

  useEffect(() => {
    if (employeesError) {
      toast.error(`Employee Error: ${employeesError}`)
    }
  }, [employeesError])

  useEffect(() => {
    if (tasksError) {
      toast.error(`Task Error: ${tasksError}`)
    }
  }, [tasksError])


  return (
    <div>
      <Header />
      <div className="container">
        <Navigator tab={tab} setTab={setTab} />
        
        {/* Error messages
        {employeesError && (
          <div style={{ color: 'red', padding: '1rem', marginBottom: '1rem' }}>
            Employee Error: {employeesError}
          </div>
        )}
        {tasksError && (
          <div style={{ color: 'red', padding: '1rem', marginBottom: '1rem' }}>
            Task Error: {tasksError}
          </div>
        )} */}

        {tab === 'tasks' ? (
          <>
            <div className="add-button-container">
              <button
                className="add-button"
                onClick={() => setIsAddTaskModalOpen(true)}
                disabled={tasksLoading}
              >
                <Plus className="tag-icon" />
                <div>
                  <p>Add New Task</p>
                </div>
              </button>
            </div>

            {tasksLoading ? (
              <div style={{ padding: '2rem', textAlign: 'center' }}>
                Loading tasks...
              </div>
            ) : (
              <div className="todo-container">
                <CardContainer heading="To Do" />
                <CardContainer heading="In Progress" />
                <CardContainer heading="Review" />
                <CardContainer heading="Done" />
              </div>
            )}

            <AddTaskModal
              isOpen={isAddTaskModalOpen}
              onClose={() => setIsAddTaskModalOpen(false)}
            />
          </>
        ) : (
          <div className="employee-container">
            <div className="employee-list">
              <p className="employee-list-title">Team Members</p>
              {employeesLoading ? (
                <div style={{ padding: '1rem', textAlign: 'center' }}>
                  Loading employees...
                </div>
              ) : (
                <EmployeeRecord />
              )}
            </div>
            <EmployeeForm />
          </div>
        )}
      </div>
    </div>
  )
}

export default HomePage