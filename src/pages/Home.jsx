import React from 'react'
import {useNavigate} from "react-router-dom"
import hstyle from "../CSS/Home.module.css"



function Home() {
  const navigate = useNavigate()
  
  return (
    <>
    <div id={hstyle.main}>
        <div id={hstyle.card}>
          <h1>Welcome to Chit Chat</h1>
          <button onClick={()=> navigate("/login")}>Continue</button>
            
        </div>
    </div>
    </>
  )
}

export default Home
