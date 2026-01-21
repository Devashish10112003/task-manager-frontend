import { Plus } from "lucide-react";

const EmployeeForm=()=>{
    return(
        <div className="add-employee-form">
                    <p className="add-employee-title">Add New Employee</p>
                    <p>Full Name*</p>
                    <input type="text" placeholder="Enter full name" />
                    <p>Email Address*</p>
                    <input type="email" placeholder="email@example.com"/>
                    <button className="add-employee-button">
                        <Plus className="tag-icon"/>
                        <div>
                            <p>Add Employee</p>
                        </div>
                    </button>
                </div>
    );
}

export default EmployeeForm;