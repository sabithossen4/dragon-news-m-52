import { format } from 'date-fns';
import React from 'react';

const Header = () => {
  return (
    <div className='mx-auto w-11/12 flex flex-col justify-center items-center my-5'>
      <img className='w-sm'  src='https://i.ibb.co.com/s9JxVGw3/logo.png' alt="" />
      <h1>Journalism Without Fear or Favour</h1>        
      <p>{format(new Date, 'EEEE, MMM MM, YYY')}</p>
    </div>
  );
};

export default Header;