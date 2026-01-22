import { useState } from "react";
import Header from "../components/Header";
import Navigator from "../components/Navigator";
import CardContainer from "../components/CardContainer";
import EmployeeForm from "../components/EmployeeForm";
import EmployeeRecord from "../components/EmployeeRecord";
import { Plus } from "lucide-react";
import { AddTaskModal } from "../modal/addTaskModal";
import { useEmployeeStore } from "../store/useEmployeeStore";

const HomePage=()=>{
    const[tab,setTab]=useState("tasks");
    const [isOpen,setIsOpen]=useState(false);
    const employee=useEmployeeStore((s)=>s.employees);
    const employeeList=Object.values(employee);

    return (
    <div>
        <Header></Header>
        <div className="container">
            <Navigator tab={tab} setTab={setTab}/>
            {isOpen&& <AddTaskModal employees={employeeList} onAddTask={()=>{console.log("added task");}} isOpen={isOpen} onClose={()=>{setIsOpen(false)}}/>}
            {tab==="tasks"?
            (
                <>
                    <div className="add-button-container">
                        <button className="add-button" onClick={()=>{setIsOpen(true)}}>
                            <Plus className="tag-icon"/>
                            <div>
                                <p>Add New Task</p>
                            </div>
                        </button>
                    </div>
                        
                    <div className="todo-container">
                        <CardContainer heading="To Do"/>
                        <CardContainer heading="In Progress"/>
                        <CardContainer heading="Review"/>
                        <CardContainer heading="Done"/>
                    </div> 
                </>):(
                <>
                    <div className="employee-container">
                        <div className="employee-list">
                            <p className="employee-list-title">Team Members</p>
                            <EmployeeRecord/>
                        </div>
                        <EmployeeForm/>
                    </div>
                </>
            )}
        </div>
    </div>
    );
}

export default HomePage;