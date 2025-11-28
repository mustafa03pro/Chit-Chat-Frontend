import React from 'react'
import { useState } from "react";

import { Link,useNavigate } from "react-router-dom";
import lgnstyle from "../CSS/Login.module.css"
import axios from "axios";


function Login() {
  const navigate = useNavigate();
  const [uemail, setUEmail] = useState("");
  const [upassword, setUPassword] = useState("");
  function verifyUser() {
    if (uemail.trim() != "" && upassword.trim() != "") {
      axios.post(`http://localhost:8080/login?email=${uemail}&password=${upassword}`)
        .then((res) => {
          if(res.data){
          navigate("/chat",{
            state: {
                  user: res.data.name,
                  email: res.data.email
                }
          })
        }
        else{
          alert("Invalid Credentials")
        }
        })
    }
    else{
      alert("please fill the details")
    }
  }
  return (
    <>
    <div id={lgnstyle.main}>
      <div id={lgnstyle.card}>
        <h1>Login</h1>
        <input type="email" 
        placeholder="entwr the email"
        value={uemail}
        onChange={(event)=>setUEmail(event.target.value)}
        />
        <input type="password" 
        placeholder="enter the password"
        value={upassword}
        onChange={(event)=>setUPassword(event.target.value)}
        />
        <button onClick={verifyUser}>Login</button>
         
        <Link to="/signup" >Not a user ? Signup</Link>

      </div>
      </div>
    </>

  )
}

export default Login;
