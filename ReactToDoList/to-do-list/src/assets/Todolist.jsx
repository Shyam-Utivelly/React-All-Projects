import React from 'react'

const Todolist = ({todos,deleteHandler}) => {
  return (
    <div>
        {todos.map((todo,index)=>
        <div className='task' key={index}>
            <h4>{todo}<span><button onClick={()=>deleteHandler(index)}>Delete</button></span></h4>
        </div>

    )}

        
    </div>
  )
}

export default Todolist