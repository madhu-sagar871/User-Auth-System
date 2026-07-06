import React from 'react'
import Navbar from './Navbar'
import  Hero_section from './Hero_section'
import Feature from './Feature'


const Home = () => {
  return (
    <div className="home_container">
      <Navbar/>
      <Hero_section/>
      <Feature/>
    </div>
  )
}
export default Home