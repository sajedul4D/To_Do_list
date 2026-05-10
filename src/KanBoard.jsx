
import ToDoList from './commponent/ToDoList';
import DoneList from './commponent/DoneList';
import Progress from './commponent/Progress';
import { useState } from 'react';

const KanBoard = ({tasks,setTasks}) => {

   const [shortDate,setShortDate]=useState("asc")
   const DateByShort=(list)=>{
      return [...list].sort((a,b)=>{
         const newDate=new Date(a.date);
         const OldDate=new Date(b.date)

         return shortDate=== 'asc'?
         newDate - OldDate :OldDate - newDate
      })
   }

   const TaskToDoList=DateByShort(tasks.filter(task=>task.status === 'todo'))
   const TaskProgress=DateByShort(tasks.filter(task=>task.status === 'in-progress'))
   const TaskDone=DateByShort(tasks.filter(task=>task.status === 'done'))
const moveTask = (id, newStatus) => {
  const updated = tasks.map(task =>
    task.id === id ? { ...task, status: newStatus } : task
  );

  setTasks(updated);
};
 
   return (
    <div class="flex-1 p-4 sm:p-6 lg:p-8 min-h-0">
                    <div class="flex flex-col gap-6 xl:flex-row h-full">


                     <ToDoList TaskToDoList={TaskToDoList} shortDate={shortDate} setShortDate={setShortDate} moveTask={moveTask}></ToDoList>
                     <Progress TaskProgress={TaskProgress} shortDate={shortDate} setShortDate={setShortDate}></Progress>
                     <DoneList TaskDone={TaskDone} shortDate={shortDate} setShortDate={setShortDate}></DoneList>
                    </div>
                    </div>
   );
};

export default KanBoard;