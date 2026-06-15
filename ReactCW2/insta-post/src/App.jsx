import React from 'react'
import Post from './assets/components/Post'
import image1 from "./assets/images/img1.jpg"
import image2 from"./assets/images/img2.jpg"

import "./App.css"
const App = () => {

  return (
    <div className="posts">
   <h1>Mini Insta posts</h1>
   <Post name="Shyam"  image={image1}/>
   <Post name="Ram" image={image2} />

    </div>


  )
}

export default App