import { Trash2,Mail,CircleMinus } from "lucide-react";
import { useEffect } from "react";
import { useEmployeeStore } from "../store/useEmployeeStore";

const EmployeeRecord=()=>{

    const getEmployees = useEmployeeStore((s) => s.fetchEmployees)

    useEffect(()=>{
        getEmployees();
    },[])

    const employee=useEmployeeStore((s)=>s.employees);
    const employeeList = Object.values(employee)
    return(
        <div>
        {employeeList.map((employee)=><div className="employee-tupple">
            <div className="employee-detail">
                <img className="avatar" src="https://api.dicebear.com/9.x/avataaars/svg?seed=Leah" alt="avatar" />
                    <div>
                        <p>{employee.name}</p>
                        <div className="employee-email-container">
                            <Mail className="email-icon"/>
                            <p className="employee-email">{employee.email}</p>
                        </div>
                                
                    </div>
            </div>                    
            <div>
                <div className="card-div-1-2">
                    <CircleMinus className="card-icon"></CircleMinus>
                    <Trash2 className="card-icon" />
                </div>
            </div>
        </div>)}
        </div>
    );
}

export default EmployeeRecord;