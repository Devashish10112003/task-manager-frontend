import { Trash2,Calendar,Pencil,Tag} from "lucide-react";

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

//fetch all the employee from backend 
//make the buttons work

const Card=(prop:CardProp)=>{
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
                    <Pencil className="card-icon"/>
                </div>
            </div>
            <div className="card-div-5">
                {prop.tags?.map((tags)=><span className={`tag tag-color-${Math.floor(Math.random()*6)+1}`}><Tag className="tag-icon"></Tag>{tags}</span>)}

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
                    <select name="" id="">
                        <option value="">here</option>
                        <option value="" selected>{prop.assignedUser}</option>
                    </select>
                </div>
                <div>
                    <p>Status</p>
                    <select name="" id="">
                        <option value="">here</option>
                        <option value="" selected>{prop.status}</option>
                    </select>
                </div>
            </div>
            {prop.assignedUser && <div className="employee">
                <img className="avatar-task-card"
                            src={`https://api.dicebear.com/9.x/avataaars/svg?seed=${prop.avatar}`}
                            alt="avatar" />
                <p>
                    {prop.assignedUser}
                </p>
            </div>
            }
        </div>
    );
}

export default Card;