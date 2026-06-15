import { useState } from "react"
import React from 'react'
import "../style/form.css"
const Form = () => {
    const [formData,setFormData] =useState({
        name:"",
        feedback:"",
    })
    const handleChange=(e)=>{
       const {name,value}=e.target
        setFormData({...formData,
            [name]:value,
        })
    }
    const [arr,setArr] = useState([])
  const  handleSubmit =(e)=>{
   e.preventDefault()
    setArr([...arr,formData])
    setFormData({
        name:"",
        feedback:"",
    })
  }
  return (
    <div className="container">
        <h1>Feedback Collector</h1>
        <form onSubmit={handleSubmit}>
            
<input type="text" placeholder="Enter Your Name" name="name" value={formData.name}onChange={handleChange} />
<textarea name="feedback" placeholder="Enter Feedback" value={formData.feedback} onChange={handleChange}></textarea>
<button type="submit">Submit</button>
        </form>
<div className="feedback-list">
    {arr.map((item,index)=>{
      <div className="card">
          <h3>{item.name}</h3>
        <p>{item.feedback}</p>
      </div>
    })}
</div>
        
    </div>
  )
}

export default Form