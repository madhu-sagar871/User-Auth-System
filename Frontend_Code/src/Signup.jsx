import React from 'react'

const Signup = () => {
  return (
    <>
    <div className='signupContainer'>
      <input type = "text" placeholder='enter username'/>
        <input type = "email" placeholder='enter your email'/>
        <input type = "password" placeholder='create password'/>
        <input type = "password" placeholder= 'retype password'/>
    </div>
    <button className='signupButton'>sign up</button>
      </>
  )
}

export default Signup