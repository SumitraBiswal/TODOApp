import { useState } from 'react';
import '../style/addtask.css';
import { useNavigate } from 'react-router-dom';
export default function AddTask(){
     const[taskData,setTaskData]=useState({});
     const navigate=useNavigate();
     const handleAddTask=async ()=>{
         console.log(taskData);
         let result= await fetch('http://localhost:3200/add-task',{
            credentials:'include',
            method:'POST',
            body:JSON.stringify(taskData),
            headers:{
                'Content-Type':'Application/Json'
            }
         })
         result= await result.json()
         if (result.success){
            navigate("/")
            console.log("new task store");
         }else{
            alert("try after sometime")
         }
     }
    return(
       
  <div className="container">
        <h1>add new task</h1>
        
             <label htmlFor="">title</label>
             <input onChange={(event)=>setTaskData({...taskData,title:event.target.value})} type="text" name="title" placeholder="Enter task" id=""/>
             <label htmlFor="">Description</label>
             <textarea onChange={(event)=>setTaskData({...taskData,description:event.target.value})} rows={4} name="description" placeholder="Enter Your Task Description" id=""></textarea>
             <button onClick={handleAddTask} className="submit">Add New Task</button>
        
    </div>
    )
  
}
