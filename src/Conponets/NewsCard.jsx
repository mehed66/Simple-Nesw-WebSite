

const NewsCard = ({ news }) => {
  const { title, author, thumbnail_url, details, rating, total_view } = news;
    const formateData = new Date(news.author.published_date).toLocaleDateString()
  return (
    <div className="card bg-base-100 shadow-xl  rounded-2xl overflow-hidden">
      <div className="flex items-center justify-between p-4 border-b">
        <div className="flex items-center gap-3">
          <div className="avatar">
            <div className="w-10 rounded-full">
              <img src={author.img} alt={author.name} />
            </div>
          </div>
          <div>
            <p className="font-semibold text-sm">{author.name}</p>
            <p className="text-xs text-gray-500">
              {formateData}
            </p>
          </div>
        </div>
        <button className="btn btn-ghost btn-xs">
          
        </button>
      </div>

      <figure>
        <img
          src={thumbnail_url}
          alt={title}
          className="w-full h-48 object-cover"
        />
      </figure>
      <div className="card-body">
        <h2 className="card-title text-base font-bold leading-snug">{title}</h2>

        <p className="text-sm text-gray-600 line-clamp-3">{details}</p>

        <button className="text-primary font-semibold text-sm mt-1 hover:underline">
          Read More
        </button>
      </div>
      <div className="flex justify-between items-center px-4 pb-4 border-t text-sm text-gray-600">
        <div className="flex items-center gap-1 text-orange-500">
         
          <span>{rating.number}</span>
        </div>

        <div className="flex items-center gap-1 text-gray-500">
        
          <span>{total_view}</span>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
