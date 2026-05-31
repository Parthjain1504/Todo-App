import React, { useState } from 'react'

export default function TodoInput(props) {
     const{handleaddtask,todo_value,setodo_value}=props

    //  const [todo_value, setodo_value]=useState("")
  return (

    <div className='search'>
       <input  value={todo_value} onChange={(e)=>{setodo_value(e.target.value)}} placeholder="Enter Your Task" />
       <button onClick={()=>
       {
        handleaddtask(todo_value), setodo_value("")
        }}>Add Task</button>
    </div>
  )
}
