import React from 'react'

export default function TodoCard(props) {
    const{children,handledeletetask,handleedittask,index}=props
  return (
     <li className='todos_items'>
        {children}
        <div className='action-items'>
            <button onClick={()=>{handleedittask(index)}}>
                    <i className="fa-solid fa-pen-to-square"></i>

            </button>
            

           <button onClick={()=>{handledeletetask(index)}}>
            <i className="fa-solid fa-trash"></i>
           </button> 
        </div>
              
               
          </li>
  )
}
