import React from 'react';
import swimmingimg from '../assets/swimming.png'
import schoolimg from '../assets/class.png'
import playground from '../assets/playground.png'
const Qzone = () => {
     return (
          <div className='bg-base-200 p-2'>
               <h1 className='font-bold'>Qzone</h1>
               <div>
                    <img src={swimmingimg} alt="frist ime" />
                    <img src={schoolimg}alt="second img" />
                    <img src={playground} alt="third img" />
               </div>
          </div>
     );
};

export default Qzone;