import {Button} from "./Button.tsx";
import {Filter} from "./App.tsx";
import {useState} from "react";


type Props = {
    title: string
    tasks: Array<Task>
    deleteTask: (taskId: Task['id']) => void
    changeFilter: (nextFilter: Filter) => void
    filter: Filter
    createNewTask: (taskTitle: Task['title']) => void
    changeTaskStatus: (taskId: Task['id'], nextTaskStatus: Task['isDone']) => void
}

export type Task = {
    id: string
    isDone: boolean
    title: string
}

export const Todolist = ({
                             title,
                             tasks,
                             deleteTask,
                             changeFilter,
                             filter,
                             createNewTask,
                             changeTaskStatus
                         }: Props) => {

    const list = tasks.length === 0
        ? <span>todolist is empty</span>
        : <ul>
            {tasks.map(t => {
                return <li key={t.id}>
                    <input
                        type="checkbox"
                        checked={t.isDone}
                        onChange={e => changeTaskStatus(t.id, e.target.checked)}
                    />
                    <span>{t.title}</span>
                    <Button
                        title={'x'}
                        onClick={() => deleteTask(t.id)}
                    />
                </li>
            })}
        </ul>

    const [taskTitle, setTaskTitle] = useState('')

    const [error, setError] = useState<boolean>(false)

    const addPossibleCreateTask = taskTitle.length && taskTitle.length <= 15

    const onClickHandler = () => {
        const trimmedTaskTitle = taskTitle.trim()
        if (trimmedTaskTitle) {
            createNewTask(taskTitle)
        } else {
            setError(true)
        }
        setTaskTitle('')
    }


    return (
        <div className={'todolist'}>
            <h2>{title}</h2>
            <div>
                <input
                    value={taskTitle}
                    placeholder={'max 15 characters'}
                    className={error ? 'error' : ''}
                    onChange={e => {
                        error && setError(false)
                        setTaskTitle(e.target.value)
                    }}
                    onKeyDown={e => {
                        if (e.key === 'Enter' && addPossibleCreateTask) {
                            onClickHandler()
                        }
                    }}
                />
                <Button
                    title={'+'}
                    onClick={onClickHandler}
                    disabled={!addPossibleCreateTask}
                />
                {taskTitle && taskTitle.length < 15 && <div>rest {15 - taskTitle.length}</div>}
                {taskTitle.length === 15 && <div>enter new task</div>}
                {taskTitle.length > 15 && <div style={{color: 'red'}}>task title is too long</div>}
                {error && <div style={{color: 'red'}}>please enter valid task title</div>}
            </div>
            {list}
            <div>
                <Button
                    title={'All'}
                    onClick={() => changeFilter("all")}
                    classes={filter === 'all' ? 'btn-active-filter' : ''}
                />
                <Button
                    title={'Active'}
                    onClick={() => changeFilter('active')}
                    classes={filter === 'active' ? 'btn-active-filter' : ''}
                />
                <Button
                    title={'Completed'}
                    onClick={() => changeFilter('completed')}
                    classes={filter === 'completed' ? 'btn-active-filter' : ''}
                />
            </div>


        </div>
    );
};
