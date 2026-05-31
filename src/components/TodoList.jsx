import React from 'react'
import TodoCard from './TodoCard'

export default function TodoList(props) {
const{todos}=props
  return (
    <ul className='main'>
      {todos.map((todos, todoindex)=>{
        return( 
         <TodoCard{...props} key={todoindex} index={todoindex}>
            <p>{todos}</p>
         </TodoCard>
        )
      })}
    </ul>
  )
}
