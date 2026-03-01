import React from 'react'
import './App.css';
import {useState} from 'react'
import { Link } from 'react-router-dom'; 



const Login = () => {
    const [login,setLogin] = useState(false);
    const[password,setPassword] = useState(false);
    const [userName,setUserName] = useState();
    const [getPassword,setGetPassword] = useState();
    
  return (
    <>
    
    <div className='input'>
        <input type = "text" placeholder= 'enter your name' onChange = {(e) => setUserName(e.target.value)} />
        <input type = "password" placeholder= 'enter your password' onChange = {(e) =>  setGetPassword(e.target.value)}/>  
     </div>
     <div className='forgetpassword'>
      <input onClick = {()=>setPassword(!password)} className='checkbox' type = "checkbox" />
      {password?
      <Link to="/ForgetPassword" className='forgetpasswordeffect'>forgot password?</Link>  : <span>forgot password?</span>}
     </div>
     <button  onClick = {()=>setLogin(!login)} className='loginButton'>Login</button>
    <h1> {userName}</h1>
    <h1>{getPassword}</h1>

     
     </>
  )
}

export default Login