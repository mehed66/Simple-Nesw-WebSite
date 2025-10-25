import React from 'react';
import SocalLogin from '../Conponets/SocalLogin';
import FindUs from '../Conponets/FindUs';
import Qzone from '../Conponets/Qzone';

const RightAside = () => {
     return (
          <div className='space-y-8'>
              <SocalLogin></SocalLogin>
              <FindUs></FindUs>
              <Qzone></Qzone>
          </div>
     );
};

export default RightAside;