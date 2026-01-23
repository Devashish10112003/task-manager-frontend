import { Users, ListTodo } from 'lucide-react';

interface NavigatorProp{
    tab:string,
    setTab: React.Dispatch<React.SetStateAction<string>>
}

const Navigator=(prop:NavigatorProp)=>{

    return (
        <div className="tabs">
                <button
                    onClick={() => prop.setTab('tasks')}
                    className={`tab-button ${
                    prop.tab === 'tasks' ? 'tab-active' : ''
                    }`}
                >
                    <ListTodo className="tab-icon" />
                    Tasks
                </button>

                <button
                    onClick={() => prop.setTab('employees')}
                    className={`tab-button ${
                    prop.tab === 'employees' ? 'tab-active' : ''
                    }`}
                >
                    <Users className="tab-icon" />
                    Employees
                </button>
            </div>

    );
}

export default Navigator;
