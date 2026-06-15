import React, { useEffect, useState } from 'react'
const CharacterStats = ({text}) => {
  const [count,setCount] =useState(0)
  useEffect(()=>{
setCount(text.length)
  },[text])
  return (
    <div>

      <h3>Count:{count}</h3>
      {count>100 && (
        <div className="warning">
          Warning ! Character Limit Exceeded
        </div>
      )
        
      }
    </div>
  )
}

export default CharacterStats