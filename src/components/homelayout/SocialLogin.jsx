import React from 'react';
import { FaGithub } from 'react-icons/fa';
import { FcGoogle } from "react-icons/fc";

const SocialLogin = () => {
  return (
    <div>
      <h1 className='font-bold text-2xl'>Login With</h1>
      <button className='btn-outline btn w-full hover:btn-secondary my-2'><FcGoogle /> Login with Google</button>
      <button className='btn-outline btn w-full hovor:btn-primary my-2'><FaGithub /> Login with Github</button>
    </div>
  );
};

export default SocialLogin;