import React from 'react';
import bgImg from '../assets/img/bg-banner.webp'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
      <div
        className="relative bg-cover bg-center min-h-[400px] flex items-center justify-center"
        style={{ backgroundImage: `url(${bgImg})` }}
      >
        <div className="absolute inset-0 bg-black/50"></div>

        {/* Text Content */}
        <div className="relative  max-w-3xl p-4 ">
            <h1 className="text-3xl font-bold text-white text-center "> Let's Connect With People And Make Friends</h1>
            <div className="flex items-center justify-center gap-4 mt-5">
               
               <Link to="/login"><button className="btn btn-primary">Login</button></Link>
               <Link to="/signup"><button className="btn btn-accent">SignUp</button></Link>
               
            </div>
          <div>
            
          </div>
        </div>
        
      </div>
  )
}

export default Home