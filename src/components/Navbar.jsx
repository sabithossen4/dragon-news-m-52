import React, {use} from 'react';
import { Link, NavLink } from 'react-router';
import { AuthContext } from './../provider/AuthProvider';

const Navbar = () => {
  const {user,logOut} = use(AuthContext);
  const handelLogout = () =>{
    
    logOut().then(() => {
      alert('You logOut sussfully')
    }).catch((error) => {
      console.log(error)
    });
  }
  return (
    <div className='flex justify-between w-11/12 mx-auto items-center'>
      <div>{user && user.email}</div>
      <div className='flex gap-6'>
        <NavLink to={'/'}> Home</NavLink>
        <NavLink to={'/about'}> About</NavLink>
        <NavLink to={'/carrer'}> Carrer</NavLink>
      </div>
      <div className='flex gap-2 '>
        <img src={'/user.png'} alt="" />
        {
          user ? <button onClick={handelLogout} className='btn '>LogOut</button> : <Link to={'/auth/login'} className='btn btn-primary px-8'>Login</Link>  
        }
        
      </div>
    </div>
  );
};

export default Navbar;