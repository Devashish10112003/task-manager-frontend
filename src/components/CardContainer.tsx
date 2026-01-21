import Card from "./Card";
import { useState } from "react";

interface cardProp{
    heading:string,
}

type Status = 'To Do' | 'In Progress' | 'Review' | 'Done';
type Priority='Low' | 'Medium' | 'High' | 'Critical'

interface CardType {
  title: string;
  description: string;
  startDate: Date;
  endDate: Date;
  priority: Priority;
  status: Status;
  avatar: string;
  assignedUser: string;
  tags: string[];
}

//fetch cards from backend
const CardContainer=(prop:cardProp)=>{

    const [cards,setCards]=useState<CardType[]>([
        {
            title:"Hello",
            description:"Hello",
            startDate:new Date(),
            endDate:new Date(),
            priority:"High",
            status:"To Do",
            avatar:"Leah",
            assignedUser:"Mike Chan",
            tags:["Hello","Hi"]
        },
        {
            title:"Hello",
            description:"Hello",
            startDate:new Date(),
            endDate:new Date(),
            priority:"Critical",
            status:"In Progress",
            avatar:"Leah",
            assignedUser:"Mike Chan",
            tags:["Hello","Hi"]
        },
        {
            title:"Hello",
            description:"Hello",
            startDate:new Date(),
            endDate:new Date(),
            priority:"Low",
            status:"Review",
            avatar:"Leah",
            assignedUser:"Mike Chan",
            tags:["Hello","Hi"]
        },
        {
            title:"Hello",
            description:"Hello",
            startDate:new Date(),
            endDate:new Date(),
            priority:"Medium",
            status:"Done",
            avatar:"Leah",
            assignedUser:"Mike Chan",
            tags:["Hello","Hi"]
        },
    ]);

    const filteredCards = cards.filter(
        (card) => card.status === prop.heading
    );


    return(
        <div className="card-container">
            <p className="card-container-heading">{prop.heading} ({filteredCards.length})</p>
            <div className="scroll">
                {filteredCards.map((card,index)=>prop.heading===card.status&&<Card key={index} title={card.title} description={card.description} startDate={card.startDate} endDate={card.endDate} priority={card.priority} status={card.status} avatar={card.avatar} assignedUser={card.assignedUser} tags={card.tags}/>)}
            </div>
            
        </div>
    );
}

export default CardContainer;