import React, { use } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../provider/AuthProvider';

const Login = () => {
  const {signIn} = use(AuthContext);
  const location =useLocation();
  const navigate =useNavigate();
   console.log(location)
  const handelLogin =(e)=>{
    e.preventDefault();
    const form = e.target;    
    const email =form.email.value;
    const password =form.password.value;
    console.log({email,password});

    signIn(email,password)
    .then((result)=> {
      const user= result.user;  
      console.log(user);    
      navigate(`${location.state?location.state : "/"}`);
    })
    .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        alert(errorMessage,errorCode);
      })
  }
  return (
    <div className='flex justify-center items-center min-h-screen'>
      <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl ">
        <h1 className='font-bold text-2xl text-center pt-6'>Login Your Account</h1>

      <form onSubmit={handelLogin} className="card-body">
        <fieldset className="fieldset">
          <label className="label">Email</label>
          <input type="email" name='email' className="input" placeholder="Email" required />
          <label className="label">Password</label>
          <input type="password" className="input" name='password' placeholder="Password" required />
          <div><a className="link link-hover">Forgot password?</a></div>
          <button type='submit' className="btn btn-neutral mt-4">Login</button>
          <p className='text-center font-semibold'>Don't Have An Account ?  <Link className='text-secondary' to={'/auth/register'}>Register</Link></p>
        </fieldset>
      </form>
    </div>
    </div>
  );
};

export default Login;