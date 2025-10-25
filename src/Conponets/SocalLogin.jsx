import React from 'react';
import { FaGithub } from 'react-icons/fa';
import { FcGoogle } from 'react-icons/fc';

const SocalLogin = () => {
     return (
          <div>
               <h1 className='font-bold mb-5'> Login With</h1>
               <div className='space-y-3'>
                    <button className='btn btn-outline w-full'><FcGoogle></FcGoogle> Sing with Google</button>
                    <button className='btn btn-outline w-full'><FaGithub></FaGithub> Sing with github</button>
               </div>
          </div>
     );
};

export default SocalLogin;