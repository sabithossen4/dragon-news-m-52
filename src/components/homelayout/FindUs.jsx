import React from 'react';
import { CiInstagram } from 'react-icons/ci';
import { FaFacebook, FaTwitter } from 'react-icons/fa';

const FindUs = () => {
  return (
    <div>
      <h1>Find Us On</h1>
      <div>
      <FaFacebook />
      <FaTwitter />
      <CiInstagram />
      </div>
      <div>
        <h1>Q Zone</h1>
        <div>
        <img src={'/swimming.png'} alt="" />        
        </div>
        <div>
        <img src={'/class.png'} alt="" />       
        </div>
        <div>
        <img src={'/playground.png'} alt="" />         
        </div>
        <div>
          <img src={"/bg.png"} alt="" />
        </div>
      </div>
    </div>
  );
};

export default FindUs;