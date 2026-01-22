import { Trash2,Calendar,Pencil,Tag} from "lucide-react";
import { useEffect,useState } from "react";
import { useEmployeeStore } from "../store/useEmployeeStore";
import type { Task } from "../types/tasks";

interface CardProp{
    title:string,
    description:string,
    startDate:Date,
    endDate:Date,
    tags?:string[],
    priority:string,//enum
    status:string,//enum
    avatar?:string,
    assignedUser?:string
}


const Card=(prop:CardProp)=>{

    const getEmployees = useEmployeeStore((s) => s.fetchEmployees)
    useEffect(()=>{
        getEmployees()
   },[])
        
    const employee=useEmployeeStore((s)=>s.employees);
    const employeeList=Object.values(employee);
    return(
        <div className="card">
            <div className="card-div-1">
                <div className="card-div-1-1">
                    <p>
                        {prop.title}
                    </p>
                    <p className="task-description">
                        {prop.description}
                    </p>
                </div>
                <div className="card-div-1-2">
                    <Trash2 className="card-icon" />
                    <Pencil onClick={()=>{}} className="card-icon"/>
                </div>
            </div>
            <div className="card-div-5">
                {prop.tags?.map((tags)=><span className={`tag tag-color-${Math.floor(Math.random()*6)+1}`}><Tag className="card-tag-icon"></Tag>{tags}</span>)}

            </div>
            <div className="card-div-2">
                <p className={`priority ${prop.priority}`}>{prop.priority}</p>
                <div className="date">
                    <Calendar className="date-icon"/>

                    <p>{prop.startDate.toLocaleDateString()}{" "}-{" "}{prop.endDate.toLocaleDateString()}</p>
                </div>
            </div>
            <div className="card-div-3">
                <div>
                    <p>Assigned to</p>
                    <select value={prop.assignedUser}>
                        {employeeList.map((employee)=><option>{employee.name}</option>)}
                        <option value="Unassigned">Unassigned</option>
                    </select>
                </div>
                <div>
                    <p>Status</p>
                    <select value={prop.status}>
                        <option key="To Do" value="To Do">To Do</option>
                        <option key="In Progress" value="In Progress">In Progress</option>
                        <option key="Review" value="Review">Review</option>
                        <option key="Done" value="Done">Done</option>
                    </select>
                </div>
            </div>
            {prop.assignedUser==="Unassigned" ? (null):( <div className="employee">
                <img className="avatar-task-card"
                            src={`https://api.dicebear.com/9.x/avataaars/svg?seed=${prop.avatar}`}
                            alt="avatar" />
                <p>
                    {prop.assignedUser}
                </p>
            </div>
            )}
        </div>
    );
}

export default Card;