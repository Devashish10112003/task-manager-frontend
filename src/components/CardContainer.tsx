import Card from './Card'
import { useEmployeeStore } from '../store/useEmployeeStore'
import { useTaskStore } from '../store/useTaskStore'
import { mapTaskToCard } from './task.selector'

interface CardContainerProps {
  heading: string
}

const CardContainer = ({ heading }: CardContainerProps) => {
  const employees = useEmployeeStore((s) => s.employees)
  const tasks = useTaskStore((s) => s.tasks)

  const cards = tasks.map((task) => mapTaskToCard(task, employees))

  const filteredCards = cards.filter((card) => card.status === heading)

  return (
    <div className="card-container">
      <p className="card-container-heading">
        {heading} ({filteredCards.length})
      </p>
      <div className="scroll">
        {filteredCards.length === 0 ? (
          <div className="no-task-found">No tasks found</div>
        ) : (
          filteredCards.map((card, index) => (
            <Card
              key={`${card.title}-${index}`}
              title={card.title}
              description={card.description}
              startDate={card.startDate}
              endDate={card.endDate}
              priority={card.priority}
              status={card.status}
              avatar={card.avatar}
              assignedUser={card.assignedUser}
              tags={card.tags}
              taskId={tasks.find((t) => t.title === card.title)?.id}
            />
          ))
        )}
      </div>
    </div>
  )
}

export default CardContainer