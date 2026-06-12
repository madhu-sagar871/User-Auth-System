import React from 'react';
import './Signup.css';
import { useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import { FaEye,FaEyeSlash } from "react-icons/fa";


const Signup = () => {
  const initialValues={
    username: "",
    email: "",
    password: "",
    confirmpassword: ""};

  const [data, setData] = useState( initialValues );
 const [showPassword , setShowPassword] = useState(false)
 const [showConformPassword , setShowConformPassword] = useState(false)

  
 
  const handleChange = (e) => {
   
    setData({
      ...data,
      [e.target.name]: e.target.value,
      
      
    });

   
  };
  const notify = () => toast("you have signup succesfully");
const signUp = (e) => {
    e.preventDefault();
     if(data.username && data.email && data.password && data.confirmpassword){
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(data.email)) {
      alert("Please enter a valid email");
      return; 
    }
      if(data.password ==data.confirmpassword){
         notify();
      }
      else{
        alert("password and confirmpassword must be same")
      }  
    }
    else{
      alert("All Fields are Mandatory")
    }
    console.log(data);
  };

  return (
    <>
    <form onSubmit={Signup}>
    <div className='signupContainer'>
      
      <div className='username'>
         <input type = "text" name = "username" placeholder='enter username' onChange={handleChange} value = {data.username} required/>
         <p >{data.username ? "" :"*username is required"}</p>   {/*this is form validation   */}
          </div>    
          <div>
      <input type = "email" name = "email" placeholder='enter your email' onChange={handleChange}value = {data.email} required/>
      
       <p>{data.email ? "" : "*email is required"}</p>
       </div>

       
       <div>
      <input type = {showPassword ? "text" : "password" } name = "password" placeholder='create password' onChange={handleChange} value = {data.password} required/>
        <p>{data.password ? "" : "*password is required"}</p>
        <span onClick={() => setShowPassword(!showPassword)}> {showPassword ? <FaEye/> : <FaEyeSlash />} </span>
       
       </div>

       
       <div>
      <input type = {showConformPassword ? "text" : "password"} name = "confirmpassword" placeholder= 'retype password' onChange={handleChange} value = {data.confirmpassword} required/>
        <p>{data.confirmpassword ? "" : "*confirm password is required"}</p>
        <span onClick={() => setShowConformPassword(!showConformPassword)}> {showConformPassword ? <FaEye/> :<FaEyeSlash />} </span> 
       </div>
       
      
    </div>
    <button className='signupButton'   
    onClick={(e)=>{
  signUp(e);
  
}} >sign up</button>

     <ToastContainer />
       </form> 
      </>
  )
}

export default Signup;

