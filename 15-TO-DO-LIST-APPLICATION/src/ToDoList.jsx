import React, {useState} from 'react'

function ToDoList(){

const [tasks, setTask] = useState(["Run","hide","camp"]);
const [newTask, setNewTask] = useState("");

function handleInputChange(event){
    setNewTask(event.target.value)

}
 
function addTask(){
    if(newTask.trim() !== ""){
    setTask(t => [...t, newTask])
    setNewTask("");
}
}

function deleteTask(index){
    const updatedTasks = tasks.filter((_,i) => i !== index )
    setTask(updatedTasks)
}


function moveTaskUp(index){
    if(index>0){
        const updatedTasks = [...tasks];

        [updatedTasks[index] ,updatedTasks[index -1] ] =
         [ updatedTasks[index -1] , updatedTasks[index] ] 
        setTask(updatedTasks);
    }
} 
function moveTaskDown(index){
        if(index !== tasks.length -1 ){
        const updatedTasks = [...tasks];

        [updatedTasks[index] ,updatedTasks[index +1] ] =
         [ updatedTasks[index +1] , updatedTasks[index] ] 
        setTask(updatedTasks);
    }
}

return (<>
    <h1>To-Do-<span className='list'>List</span></h1>
    <div className='myDiv'>
    <input className='myInput' placeholder='Enter your task...' type='text' onChange={handleInputChange} value={newTask} /> 
    <button onClick={addTask} className='addButton' >Add</button><br/>
    <ol>
         { tasks.map((task, index) => <li  key={index} > 
            
            <span className='task' >{task}</span>
            <button onClick={() => deleteTask(index)} className='editButton' >Delete</button> 
            <button onClick={() => moveTaskUp(index)}  className='editButton' >👆</button>
            <button onClick={() => moveTaskDown(index)}  className='editButton' >👇</button>
         </li> )}
    </ol>
    </div>
</>)
}


export default ToDoList