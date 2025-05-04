import React from 'react';
import Navbar from '../components/Navbar';
import { Outlet } from 'react-router';

const AuthLayouts = () => {
  return (
    <div className='w-11/12 mx-auto py-4 bg-base-200 min-h-screen'>
      <div className=' py-4'>
      <Navbar></Navbar>
      </div>
      <div className=' py-4'>
        <Outlet></Outlet>
      </div>
    </div>
  );
};

export default AuthLayouts;