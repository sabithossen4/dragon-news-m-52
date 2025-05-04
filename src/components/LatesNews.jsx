import React from 'react';
import Marquee from 'react-fast-marquee';

const LatesNews = () => {
  return (
    <div className='flex items-center justify-center gap-5 w-11/12 mx-auto'>
      <h1 className='bg-secondary text-white p-3 rounded-xl '>LatesNews</h1>
      <Marquee pauseOnHover={true}>
      <p className='font-bold bg-amber-100'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Odio, a Lorem ipsum dolor sit amet consectetur adipisicing elit. Corporis eius sapiente labore praesentium eligendi animi alias incidunt dignissimos sint beatae..</p>
      </Marquee>
    </div>
  );
};

export default LatesNews;