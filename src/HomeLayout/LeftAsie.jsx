import React, { Suspense } from 'react';
import Catagoris from './Catagoris';

const LeftAsie = () => {
     return (
          <div>
              <Suspense fallback={<h1>Loging.......</h1>}>
               <Catagoris>
                    <h1></h1>
               </Catagoris>
              </Suspense>
          </div>
     );
};

export default LeftAsie;