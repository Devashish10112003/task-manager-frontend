import Card from "./Card";
import { useEmployeeStore } from "../store/useEmployeeStore";
import { useTaskStore } from "../store/useTaskStore";
import { mapTaskToCard } from "./task.selector";
import { useEffect } from "react";

interface cardProp{
    heading:string,
}

//fetch cards from backend
const CardContainer=(prop:cardProp)=>{

    const getEmployees = useEmployeeStore((s) => s.fetchEmployees)
    const getTasks = useTaskStore((s) => s.fetchTasks)

    useEffect(()=>{
        getEmployees()
        getTasks()
    },[])
    
    const employee=useEmployeeStore((s)=>s.employees);
    const tasks=useTaskStore((s)=>s.tasks);
    const cards = tasks.map((task) =>
      mapTaskToCard(task, employee)
    )

    const filteredCards = cards.filter(
        (card) => card.status === prop.heading
    );
    


    return(
        <div className="card-container">
            <p className="card-container-heading">{prop.heading} ({filteredCards.length})</p>
            <div className="scroll">
                {filteredCards.length===0?(<div className="no-task-found">No tasks found</div>):filteredCards.map((card,index)=>prop.heading===card.status&&<Card key={index} title={card.title} description={card.description} startDate={card.startDate} endDate={card.endDate} priority={card.priority} status={card.status} avatar={card.avatar} assignedUser={card.assignedUser} tags={card.tags}/>)}
            </div>
            
        </div>
    );
}

export default CardContainer;