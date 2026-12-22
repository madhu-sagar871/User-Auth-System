import React ,{ useState,useEffect } from 'react'
import Navbar from './Navbar'
import  Hero_section from './Hero_section'
import Feature from './Feature'
import Loginsignuppage from "../Login-signup-page";


const Home = () => {
   const [showLogin, setShowLogin] = useState(false);

   useEffect(() => {
  document.body.style.overflow = showLogin ? "hidden" : "auto";

  return () => {
    document.body.style.overflow = "auto";
  };
}, [showLogin]);
  return (
    <div className="home_container">
      <Navbar setShowLogin={setShowLogin}/>
      <Hero_section  setShowLogin={setShowLogin} />
      <Feature/>

      {showLogin && (
        <Loginsignuppage  setShowLogin={setShowLogin} />
      )}

    </div>
  )
}
export default Home