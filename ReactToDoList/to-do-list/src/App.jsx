import React ,{useState}from 'react'
import Todolist from './assets/Todolist'
import "./App.css"

const App = () => {
  const [task,setTask] = useState("")
  const [todos,setTodos] = useState([])
  const changeHandler =(e) =>{
   setTask( e.target.value)
  }
  const submitHandler=(e)=>{
    e.preventDefault()
    const newTodos=[...todos,task]
    setTodos(newTodos)
setTask("")
  }
  const deleteHandler=(indexvalue)=>{
    const newTodos=todos.filter((todo,index) => index != indexvalue)
    setTodos(newTodos)
  }
  return (
<div className="card">
  <div className="card-body">
    <h1 className="cardTitle">TO-DO_LIST</h1>

<form onSubmit={submitHandler}>
<input type="text" name="task" value={task} onChange={changeHandler}/>
<input type="submit" name="Add" value="Add" />

  </form> 
  <Todolist todos={todos}  deleteHandler={deleteHandler}/>

 </div>
</div>
  )
}

export default App