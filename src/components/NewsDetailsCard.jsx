import React from 'react';
import { Link } from 'react-router';

const NewsDetailsCard = ({news}) => {
  const {title,details,image_url} =news;
  return (
    <div >
      <img src={image_url} alt="" />
      <h1>News Details Card {title} </h1>
      <p>{details}</p>
      <Link to={'/'} className='btn btn-secondary'>All News in this Categories</Link>
    </div>
  );
};

export default NewsDetailsCard;