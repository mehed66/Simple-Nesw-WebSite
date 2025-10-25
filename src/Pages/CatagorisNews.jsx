import React, { useEffect, useState } from 'react';
import NewsCard from '../Conponets/NewsCard';
import { useLoaderData } from 'react-router';
import { useParams } from 'react-router';
const CatagorisNews = () => {
     const data = useLoaderData()
     console.log(data);
     const{id} = useParams()
     const [catagorNews, setCatagorNews] = useState([])
     useEffect(()=>{
          if(id == '0'){
               setCatagorNews(data)
              
          }
          else if(id == '1'){
              const filterNews = data.filter(news => news.others.is_today_pick == true);
              setCatagorNews(filterNews)
             
          }
          else{

               const filterNews = data.filter(news => news.category_id == id);
               setCatagorNews(filterNews)
            
          }
     },[data,id])
     
     return (
          <div>
               <h1 className='font-bold '>Total <span className='text-secondary'>{catagorNews.length}</span> News Found</h1>
               <div className='grid grid-cols-1 space-y-5 mb-5'>
                    {
                         catagorNews.map(news => <NewsCard key={news.id} news={news}></NewsCard>)
                    }

               </div>
          </div>
     );
};

export default CatagorisNews;