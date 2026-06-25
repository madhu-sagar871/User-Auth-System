import React, { useState } from 'react'

import "./Login-signup-page.css";
import Login from './Login';
import Signup from './Signup';


const Loginsignuppage = () => {
  const [pagechange, setPagechange] = useState(true);
  return (
    <>

      <div className='container'>
        <div className='button'>
          <button className='button1' onClick={() => setPagechange(true)}>login</button>
          <button className="button2" onClick={() => setPagechange(false)}>Signup</button>
        </div>
        <div className="page">

          {pagechange ? <Login /> : <Signup />}
        </div>
      </div>
      <div>

      </div>
    </>
  )
}

export default Loginsignuppage

