import React, { useState } from 'react'

const CharacterInput = ({text,setText}) => {
  const handleChange= (e) =>{
    setText(e.target.value)
  }
  return (
    <div >
      <textarea rows="6" placeholder="...Type Here"value={text} onChange={handleChange} />
    </div>
  )
}

export default CharacterInput