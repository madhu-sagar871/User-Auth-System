import React from 'react'
import './App.css';
import { Link } from 'react-router-dom'

const ForgetPassword = () => {
  return (
    <>
      <div className='container2'>
        <h2>Forgot Password</h2>
        <p className='emailsuggestion'>Enter your email address and we will send you a code in your email to reset your password</p>

        <div className='input'>
          <input type='email' placeholder='enter your email' />
          <Link to="/VerificationCode"> <button className='Continue'>Continue</button></Link>
          <Link to='/'>Back to log in</Link>
        </div>

      </div>
    </>
  )
}

export default ForgetPassword