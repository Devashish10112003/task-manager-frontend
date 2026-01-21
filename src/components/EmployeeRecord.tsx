import { Trash2,Mail } from "lucide-react";

const EmployeeRecord=()=>{
    return(
        <div className="employee-tupple">
                        <div className="employee-detail">
                            <img className="avatar"
                            src="https://api.dicebear.com/9.x/avataaars/svg?seed=Leah"
                            alt="avatar" />

                            <div>
                                <p>Sarah Jhonsan</p>
                                <div className="employee-email-container">
                                    <Mail className="email-icon"/>
                                    <p className="employee-email">Sarah@example.com</p>
                                </div>
                                
                            </div>
                        </div>
                        
                        <div>
                            <div className="card-div-1-2">
                                <Trash2 className="card-icon" />
                            </div>
                        </div>
                    </div>
    );
}

export default EmployeeRecord;