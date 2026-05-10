
import { useState } from 'react'
import './App.css'
import Header from './commponent/Header'
import SideBar from './commponent/SideBar'
import KanBoard from './KanBoard'
import AddTask from './commponent/AddTask'

function App() {
    const [showTask,setShowTask]=useState(false)
 const [tasks,setTasks]=useState([])
   const handleAddTask=()=>{
      setShowTask(true)
   }
 

  return (
    <>
  <div className='bg-gray-50'>

    {showTask ? (<AddTask tasks={tasks} setTasks={setTasks} onClose={()=>setShowTask(false)}></AddTask>):( <div className="min-h-screen flex flex-col lg:flex-row">

      <SideBar></SideBar>
      <main className='flex-1 flex flex-col min-h-0'>
      <Header handleAddTask={ handleAddTask}></Header>
      <KanBoard tasks={tasks} setTasks={setTasks}  ></KanBoard>

    </main>
    </div>) }
     
    

  </div>
    </>
  )
}

export default App
