import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import { FaEdit } from "react-icons/fa";
import { AiFillDelete } from "react-icons/ai";
import { v4 as uuidv4 } from 'uuid';

function App() { 

  const [Task, setTask] = useState("")
  const [Tasks, setTasks] = useState([])
  const [showFinished, setshowFinished] = useState(true)

  useEffect(() => {
    let TaskString = localStorage.getItem("Tasks")
    if(TaskString){
      let Tasks = JSON.parse(localStorage.getItem("Tasks")) 
      setTasks(Tasks)
    }
  }, [])
  

  const saveToLS = (params) => {
    localStorage.setItem("Tasks", JSON.stringify(Tasks))
  }

  const toggleFinished = (e) => {
    setshowFinished(!showFinished)
  }
  
  

  const handleEdit = (e, id)=>{ 
    let t = Tasks.filter(i=>i.id === id) 
    setTask(t[0].Task)
    let newTasks = Tasks.filter(item=>{
      return item.id!==id
    }); 
    setTasks(newTasks) 
    saveToLS()
  }

  const handleDelete= (e, id)=>{  
    let newTasks = Tasks.filter(item=>{
      return item.id!==id
    }); 
    setTasks(newTasks) 
    saveToLS()
  }

  const handleAdd= ()=>{
    setTasks([...Tasks, {id: uuidv4(), Task, isCompleted: false}])
    setTask("") 
    saveToLS()
  }
  
  const handleChange= (e)=>{ 
    setTask(e.target.value)
  }

  const handleCheckbox = (e) => { 
    let id = e.target.name;  
    let index = Tasks.findIndex(item=>{
      return item.id === id;
    }) 
    let newTasks = [...Tasks];
    newTasks[index].isCompleted = !newTasks[index].isCompleted;
    setTasks(newTasks)
    saveToLS()
  }
  

  return (
    < >
    <Navbar/> 
       <div className="mx-3 md:container md:mx-auto my-5 rounded-xl p-5 bg-violet-100 min-h-[80vh] md:w-1/2">
        <h1 className='font-bold text-center text-xl'>Taskify - Manage your Tasks at one place</h1>
         <div className="addTask my-5 flex flex-col gap-4">
          <h2 className='text-lg font-bold'>Add a Task</h2>
          <input  onChange={handleChange} value={Task} type="text" className='w-full rounded-full px-5 py-1' />
          <button onClick={handleAdd} disabled={Task.length<=3} className='bg-violet-800 hover:bg-violet-950 disabled:bg-violet-500 p-2 py-1 text-sm font-bold text-white rounded-md'>Save</button>
         </div>
         <input className='my-4' onChange={toggleFinished} type="checkbox" checked={showFinished} /> Show Finished
         <h2 className='text-lg font-bold'>Your Tasks</h2>
         <div className="Tasks">
          {Tasks.length ===0 && <div className='m-5'>No Tasks to display</div> }
          {Tasks.map(item=>{
 
          return (showFinished || !item.isCompleted) && <div key={item.id} className={"Task flex md:w-1/2 my-3 justify-between"}>
            <div className='flex gap-5'> 
            <input name={item.id} onChange={handleCheckbox} type="checkbox" checked={item.isCompleted} id="" />
            <div className={item.isCompleted?"line-through":""}>{item.Task}</div>
            </div>
            <div className="buttons flex h-full">
              <button onClick={(e)=>handleEdit(e, item.id)} className='bg-violet-800 hover:bg-violet-950 p-2 py-1 text-sm font-bold text-white rounded-md mx-1'><FaEdit /></button>
              <button onClick={(e)=>{handleDelete(e, item.id)}} className='bg-violet-800 hover:bg-violet-950 p-2 py-1 text-sm font-bold text-white rounded-md mx-1'><AiFillDelete /></button>
            </div> 
          </div>
          })}
         </div>
        
       </div>
    </>
  )
}

export default App
