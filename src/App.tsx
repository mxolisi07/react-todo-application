import { useState, useRef, useEffect } from 'react'
// @ts-expect-error CSS imports are handled by the bundler.
import './App.css'
import { v4 as uuidv4 } from 'uuid'
import { Search, Add, Moon, Sun, Trash, Pen } from "reicon-react"
import '@fontsource/kanit'
import type { userTasks } from './types/types'
import { useNavigate } from 'react-router'

function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const savedTheme = window.localStorage.getItem('theme')
    return savedTheme === 'dark' ? 'dark' : 'light'
  })
  const [showAddModel, setShowAddModel] = useState(false)
  const [tasks, setTasks] = useState<userTasks[]>([])
  const [newDescription, setNewDescription] = useState("")
  const [newTitle, setNewTitle] = useState("")
  const [newDueDate, setNewDueDate] = useState("")
  const titleRef = useRef<HTMLInputElement>(null)
  const descriptionRef = useRef<HTMLInputElement>(null)
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null)
  const dueDateRef = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    window.localStorage.setItem('theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme((currentTheme) => currentTheme === 'light' ? 'dark' : 'light')
  }

  const handleTitle = () => {
    setNewTitle(titleRef.current?.value ?? "")
  }

  const handleDescription = () => {
    setNewDescription(descriptionRef.current?.value ?? "")
  }

  const handleDueDate = () => {
    setNewDueDate(dueDateRef.current?.value ?? "")
  }

  const addTask = () => {
    const taskId = uuidv4()
    console.log("Generated id:", taskId);
    
    setTasks((currentTasks) => [
      ...currentTasks,
      {
        taskId1: taskId,
        title: newTitle,
        description: newDescription,
        dueDate: newDueDate,
        completed: false
      }
    ])
  } 

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if(editingTaskId) {
      setTasks((currentTasks) =>
        currentTasks.map((task) =>
          task.taskId1 === editingTaskId ? { ...task, title: newTitle, 
            description: newDescription, dueDate: newDueDate } : task
        )
      )
    } else {
      addTask()
    }
    setNewTitle("")
    setNewDescription("")
    setNewDueDate("")
    setEditingTaskId(null)
    setShowAddModel(false)
  }

  function navigateToDetials(taskId: string) {
    navigate(`/itemDetails/${taskId}`);

  }
  function toggleCompleted(taskId: string) {
    setTasks(tasks.map(task => task.taskId1 === taskId ? {...task, completed: !task.completed} : task))
  }

  const handleDeleteTask = (taskId: string) => {
    setTasks((prevTasks) => 
      prevTasks.filter((task) => task.taskId1 !== taskId))
  }

  const handleEditTask = (taskId: string) => {
  const task = tasks.find((item) => item.taskId1 === taskId);
  if (!task) return;

  setEditingTaskId(taskId);
  setNewTitle(task.title);
  setNewDescription(task.description);
  setNewDueDate(task.dueDate);
  setShowAddModel(true);

};

  return (
      <section className='main-container'>

        <div className='main-model'>
          {showAddModel && (
            <div className='modal'>
                <form className='modal-content' 
                onSubmit={handleSubmit} onClick={(e) => e.stopPropagation()} >
                  <h3>{editingTaskId ? "EDIT TASK" : "NEW TASK"}</h3>
                  <label>TITLE</label>
                  <input onChange={handleTitle} type='text' placeholder='Title' 
                    ref={titleRef} value={newTitle} required  />
                  <label>DESCRIPTION</label>
                  <input className='description' onChange={handleDescription} type='text' 
                  placeholder='Description' ref={descriptionRef} value={newDescription} required />
                  <label>DATE</label>
                  <input onChange={handleDueDate} type='date' ref={dueDateRef} 
                  value={newDueDate} required />

                  <div className='modal-actions'>
                    <button type='button' onClick={() => setShowAddModel(false)}>CANCEL</button>
                    <button type='submit'>{editingTaskId ? "EDIT" : "APPLY"}</button>
                  </div>
                </form>
            </div>
          )}
        </div>
            
        <h2>TODO LIST</h2>

        <div className='home-container'>
        
          <div className='hero-header'>
            <div className='sub-header'>
              <input type="text" placeholder="Search note..."/>
              <Search id='search-icon'></Search>
            </div>
            
            <div className='status'>
              <select>
                <option className='text'>ALL</option>
                <option className='text'>Complete</option>
                <option className='text'>Incomplete</option>
              </select>
            </div>

            <button
              className='theme-mode'
              type='button'
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            >
              {theme === 'light' ? <Moon id='theme' /> : <Sun id='theme' />}
            </button>

          </div>

          <div className="hero-section">

            {tasks.map((task) => (
              <div className="checkbox" key={task.taskId1}>
                <div className="list-name" onClick={() => navigateToDetials(task.taskId1)}>
                  <input
                    className="main-checkbox"
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleCompleted(task.taskId1)}
                  />
                  <h3 style={{ textDecoration: task.completed ? "line-through" : "", textDecorationThickness: task.completed ? "5px" : "", textDecorationColor: task.completed ? "rgb(119, 86, 252)" : "" }}>
                    {task.title}
                  </h3>
                </div>
                <div className="icons">
                  <Pen onClick={() => handleEditTask(task.taskId1)}/>
                  <Trash onClick={() => handleDeleteTask(task.taskId1)}/>
                </div>
              </div>
            ))}

          </div>

          

        </div>

        <div className="add-icon">
          <button className='btn-add'>
              <Add className="add" onClick={() => setShowAddModel(true)}/>
          </button>
        </div>

      </section>
  )
}

export default App
