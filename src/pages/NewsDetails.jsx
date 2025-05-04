import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import RightAside from "../components/homelayout/RightAside";
import NewsDetailsCard from "../components/NewsDetailsCard";
import { useLoaderData, useParams } from "react-router";


const NewsDetails = () => {
  const data = useLoaderData();
  const {id} = useParams();
  // console.log(data,id);
  const [news,setNews] = useState({});

  useEffect(() =>{
   const newsDetails = data.find((singleNews) => singleNews.id == id);
  //  console.log(newsDetails)
   setNews(newsDetails);
  },[data,id]);
  
  return (
    <div className="w-11/12 mx-auto">
      <Header></Header>
      <main className="grid grid-cols-12 gap-4">
        <section className="grid col-span-9">
       <div>
         <h2 className="bg-amber-200 ">NewsDetails</h2>
       <NewsDetailsCard news={news}></NewsDetailsCard>
       </div>
        </section>
        <div className="grid col-span-3">
          <RightAside></RightAside>
        </div>
      </main>
    </div>
  );
};

export default NewsDetails;
