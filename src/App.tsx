import './App.css'
import {Task, Todolist} from "./Todolist.tsx";
import {useState} from "react";
import {v1} from "uuid";

export type Filter = 'all' | 'active' | 'completed';

export function App() {

    const todoListTitle = 'What to Learn'

    const [tasks, setTasks] = useState<Array<Task>>([
        {id: v1(), isDone: true, title: 'HTML'},
        {id: v1(), isDone: true, title: 'CSS'},
        {id: v1(), isDone: false, title: 'Javascript'},
    ])

    const [filter, setNextFilter] = useState<Filter>('all');

    const deleteTask = (taskId: Task['id']) => {
        setTasks(tasks.filter(t => t.id !== taskId))
    }

    const changeFilter = (nextFilter: Filter) => {
        setNextFilter(nextFilter)
    }

    let filteredTasks = tasks

    if (filter === 'active') {
        filteredTasks = tasks.filter(task => task.isDone === false)
    }

    if (filter === 'completed') {
        filteredTasks = tasks.filter(task => task.isDone === true)
    }

    const createNewTask = (taskTitle: Task['title']) => {
        const newTask: Task = {
            id: v1(),
            title: taskTitle,
            isDone: false,
        }
        setTasks([...tasks, newTask])
    }

    const changeTaskStatus = (taskId: Task['id'], nextTaskStatus: Task['isDone']) => {
        const newState = tasks.map(t => t.id === taskId ? {...t, isDone: nextTaskStatus}: t)
        setTasks(newState)
    }

    return (
        <div className="app">

            <Todolist
                title={todoListTitle}
                tasks={filteredTasks}
                deleteTask={deleteTask}
                changeFilter={changeFilter}
                filter={filter}
                createNewTask={createNewTask}
                changeTaskStatus={changeTaskStatus}
            />

        </div>
    )
}

