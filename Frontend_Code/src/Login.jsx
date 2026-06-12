import React from 'react'
import './App.css';
import {useState} from 'react'
import { FaEye,FaEyeSlash } from "react-icons/fa";
import { Link } from 'react-router-dom'; 




const Login = () => {
    
    const[password,setPassword] = useState(false);
    const [loginEmail,setLoginEmail] = useState();
    const [getPassword,setGetPassword] = useState();
    const [showPassword , setShowPassword] = useState(false)

   
    
  return (
    <>
    
    <div className='input'>
        <input type = "email" placeholder= 'enter your email' value= {loginEmail} onChange = {(e) => setLoginEmail(e.target.value)} required/>
        <input type = {showPassword ? "type" : "password"} placeholder= 'enter your password' value = {getPassword} onChange = {(e) =>  setGetPassword(e.target.value)} required/>
           <span onClick={() => setShowPassword(!showPassword)}> {showPassword ? <FaEye/> : <FaEyeSlash />} </span>
          
     </div>
     <div className='forgetpassword'>
      <input onClick = {()=>setPassword(!password)} className='checkbox' type = "checkbox" required/>
      {password?
      <Link to="/ForgetPassword" className='forgetpasswordeffect'>forgot password?</Link>  : <span>forgot password?</span>}
     </div>
     <button  className='loginButton'>Login</button>
   
     </>
  )
}

export default Login