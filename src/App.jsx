import { useState, useEffect } from "react";
import TodoCard from "./components/TodoCard";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";

function App() {
 
 const[todovalue, settodovalue]=useState([ ])
 const [todo_value, setodo_value]=useState("")

   function persistData(newList) {
    localStorage.setItem('todos', JSON.stringify({ todos: newList }))
  }
 
 function handleaddtask(newtodo){
  const newtodolist =[...todovalue, newtodo]
  persistData(newtodolist)
  settodovalue(newtodolist)
 }

 function handledeletetask(index){
  const newtodo=todovalue.filter((todo,todoindex)=>{
    return (
      todoindex!==index
    )
  })
  persistData(newtodo)
  settodovalue(newtodo)
  

 }

 function handleedittask(index){
 const valuetobeedited = todovalue[index]
 setodo_value(valuetobeedited)
 handledeletetask(index)
 }

   useEffect(() => {
    if (!localStorage) {
      return
    }

    let localTodos = localStorage.getItem('todos')
    if (!localTodos) {
      return
    }

    console.log(localTodos)
    localTodos = JSON.parse(localTodos).todos
    settodovalue(localTodos)

  }, [])
  
  return (
    <div>
     <TodoInput handleaddtask={handleaddtask}  todo_value={todo_value} setodo_value={setodo_value}  />
     <TodoList todos={todovalue} handledeletetask={handledeletetask}  handleedittask={handleedittask}/>
    </div>
  )
}

export default App;
