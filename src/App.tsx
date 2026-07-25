import './App.css'
import {useCallback, useRef, useState} from "react";
import Task from "./components/Task.tsx";

interface TaskType {
    id: number;
    text: string;
}

function App() {
    const [tasks, setTasks] = useState<TaskType[]>([]);
    const nextId = useRef(1);

    console.log(`App rendered`);

    const deleteTask = useCallback((id: number) => {
        setTasks(prevState => prevState.filter((task) => task.id !== id))
    }, [])

    const addTask = () => {
        setTasks(prevState => [...prevState, {id: nextId.current++, text: 'New task'}]);
    }

    const editTask = useCallback((id: number, text: string) => {
        setTasks(prevState => prevState.map(task => task.id === id ? {...task, text} : task));
    }, [])

    return (
        <div className={'field'}>
            <button onClick={addTask} className={'btn new'}>Add Task</button>
            {tasks.map((task) => <Task
                id={task.id}
                remove={deleteTask}
                edit={editTask}
                key={task.id}
            >{task.text}
            </Task>)}
        </div>
    )
}

export default App
