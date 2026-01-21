import { useState } from "react";
import Header from "../components/Header";
import Navigator from "../components/Navigator";
import CardContainer from "../components/CardContainer";
import EmployeeForm from "../components/EmployeeForm";
import EmployeeRecord from "../components/EmployeeRecord";
import { Plus } from "lucide-react";

const HomePage=()=>{
    const[tab,setTab]=useState("tasks");

    return (
    <div>
        <Header></Header>
        <div className="container">
            <Navigator tab={tab} setTab={setTab}/>
            {tab==="tasks"?
            (
                <>
                    <div className="add-button-container">
                        <button className="add-button">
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