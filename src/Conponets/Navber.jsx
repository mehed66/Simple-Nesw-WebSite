import React from 'react';
import { NavLink } from 'react-router';
import user from '../assets/user.png'
const Navber = () => {
     return (
          <div className='flex justify-between items-center'>
               <div></div>
               <div className='nav flex gap-5 text-accent'>
                    <NavLink to='/'>Home</NavLink>
                    <NavLink to='/about'>About</NavLink>
                    <NavLink to= '/carear'>Carear</NavLink>
                    
               </div>
               <div className='navlogo flex items-center gap-3'>
                    <img src={user} alt="" />
                    <button className='btn bg-primary py-2 text-white'>Login</button>
               </div>
          </div>
     );
};

export default Navber;