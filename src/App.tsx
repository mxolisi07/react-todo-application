import { useState } from 'react'
// @ts-expect-error CSS imports are handled by the bundler.
import './App.css'
import { Search, Add, Moon, Trash, Pen, Tornado } from "reicon-react"
import '@fontsource/kanit'
import type { userTasks } from './types/types'


function App() {
  const [showAddModel, setShowAddModel] = useState(false)

  
  const [tasks, setTasks] = useState<userTasks[]>([])
  const [newDescription, setNewDescription] = useState("")
  const [newTitle, setNewTitle] = useState("")
  // const [newCompleted, setNewCompleted] = useState(false)
  const [newId, setNewId] = useState("")
  const [newDueDate, setNewDueDate] = useState("")
  const [edit, setEdit] = useState(false)
  const [filter, setFilter] = useState({includeComplete: false})


  const handleTitle = (event: any) => {
    setNewTitle(event.target.value)
  }

  const handleDescription = (event: any) => {
    setNewDescription(event.target.value)
  }

  const handleId = (event: any) => {
    setNewId(event.target.value)
  }

  const handleDueDate = (event: any) => {
    setNewDueDate(event.target.value)
  }

  const addTask = () => {                         
    setTasks([...tasks, { title: newTitle, description: newDescription, id: newId, completed: false, dueDate: newDueDate }])
  } 

  const handleSubmit = () => {
    setShowAddModel(false)
  }

  // function completeItem(id: string) {
  //   const updatedItems = updateItem.map(tasks => 
  //   (tasks.id === id ? {...tasks, completed: true } : tasks))
  //   setUpdateItem(updatedItems)
  // }

  function toggleCompleted(id: string) {
    // const index = tasks.findIndex((task) => task.id === id);

    // if(index > -1) {
    //   const updated = tasks[index];
    //   updated.completed =  updated.completed ? false : true; 

    //   tasks[index] = updated
    // }

    setTasks(tasks.map(task => task.id === id ? {...task, completed: !task.completed} : task))

  }

  function deleteButton(id: string) {
    setTasks(tasks => tasks.filter(task => task.id !== id))
  }

  function clearCompleted() {
    setTasks(tasks => tasks.filter(task => task.completed === false))
  }

  return (
      <section className='main-container'>

        <div className='main-model'>
          {showAddModel && (
            <div className='modal'>
              {/* Give heading for the task & you do the input fields  for what the items */}
                <form className='modal-content' onSubmit={handleSubmit}>
                  <h3>NEW TASK</h3>
                  <label>TITLE</label>
                  <input onChange={handleTitle} type='text' placeholder='Title' id='title'></input>
                  <label>DESCRIPTION</label>
                  <textarea onChange={handleDescription}></textarea>
                  <label>DATE</label>
                  <input onChange={handleDueDate} type='date'></input>


                  <div className='modal-actions'>
                    <button onClick={() => setShowAddModel(false)}>CANCEL</button>
                    <button onClick={addTask}>APPLY</button>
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

            <div className='theme-mode'>
              <Moon id='theme'/>
            </div>

          </div>

          <div className="hero-section">

            {tasks.map((task) => (
              <div className="checkbox" key={task.id}>
                <div className="list-name">
                  <input
                    className="main-checkbox"
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleCompleted(task.id)}
                  />
                  <h3 className={task.completed ? "strikethrough" : ""}>{task.title}</h3>
                </div>
                <div className="icons">
                  <Pen onClick={() => setEdit(true)}/>
                  <Trash onClick={() => deleteButton(task.id)}/>
                </div>
              </div>
            ))}
           
            {/* <div className="checkbox">
                <div className='list-name'>
                  <input className='main-checkbox' type="checkbox"></input>
                  
                </div>
                
                <div className='icons'>
                    <Pen />
                    <Trash />
                </div>
            </div>

              <hr></hr>
            <div className="checkbox">
                <div className='list-name'>
                  <input className='main-checkbox' type="checkbox"></input>
                  <h3>NOTE #2</h3>
                </div>
                
                <div className='icons'>
                    <Pen />
                    <Trash />
                </div>
            </div>

              <hr></hr>

            <div className="checkbox">
                <div className='list-name'>
                  <input className='main-checkbox' type="checkbox"></input>
                  <h3>NOTE #3</h3>
                </div>
                
                <div className='icons'>
                    <Pen />
                    <Trash />
                </div>
            </div> */}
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
