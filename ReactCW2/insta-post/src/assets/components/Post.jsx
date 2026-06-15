import React from 'react'
import { useState } from 'react'
const Post = (props) => {
  const [count,setCount] = useState(0)
  function likes(){
    setCount(count+1)
  }
  return (
    <div>
        <img src={props.image} alt='fail'></img>
        <h2>{props.name}</h2>
        <h2>Likes:{count}</h2>
<button onClick={likes}>❤️Like</button>
    </div>
  )
}

export default Post