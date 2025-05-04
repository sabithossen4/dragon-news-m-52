import { FaEye, FaStar } from "react-icons/fa";
import { CiBookmark } from "react-icons/ci";
import { Link } from "react-router";

const NewsCard = ({ news }) => {
  const {
    id,
    title,
    author,
    rating,
    total_view,
    thumbnail_url,
    details,
  } = news;

  return (
    <div className="card bg-base-100 shadow-xl">
      <div className="flex items-center justify-between bg-base-200 p-4 rounded-t-xl">
        <div className="flex items-center gap-4">
          <img
            src={author.img}
            alt={author.name}
            className="w-10 h-10 rounded-full"
          />
          <div>
            <h2 className="font-semibold text-sm">{author.name}</h2>
            
            <p className="text-xs text-gray-500">
              {new Date(author.published_date).toLocaleDateString()}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-orange-500 text-sm">
        <CiBookmark />
          <FaStar />
          
          <span>{rating.number}</span>
        </div>
      </div>

      <figure>
        <img src={thumbnail_url} alt={title} className="w-full h-64 object-cover" />
      </figure>

      <div className="card-body">
        <h2 className="card-title">{title}</h2>
        <p>
          {details.length > 200 ? (<> 
            {details.slice(0, 200)}...<Link to={`/news-details/${id}`}  className="text-secondary font-bold cursor-pointer hover:underline">Read More</Link>
          </>) : (details)} 
        </p>
        <div className="flex justify-between items-center mt-4 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <FaEye />
            <span>{total_view}</span>
          </div>
          <div className="badge badge-secondary uppercase">{rating.badge}</div>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
