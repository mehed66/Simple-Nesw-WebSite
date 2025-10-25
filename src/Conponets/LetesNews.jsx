import React from "react";
import Marquee from "react-fast-marquee";

const LetesNews = () => {
  return (
    <div className="flex items-center bg-base-200 py-3 px-2 gap-5 rounded-2xl">
      <p className="bg-secondary py-3 text-white px-2">Latest</p>
      <Marquee className="flex gap-5" pauseOnHover= {true} speed={70}>
      <p className="text-green-500">
        Match Highlights: Germany vs Spain — as it happened ! Match Highlights:
        Germany vs Spain as...
      </p>
      <p>
        Match Highlights: Germany vs Spain — as it happened ! Match Highlights:
        Germany vs Spain as...
      </p>
      <p>
        Match Highlights: Germany vs Spain — as it happened ! Match Highlights:
        Germany vs Spain as...
      </p>
      </Marquee>
    </div>
  );
};

export default LetesNews;
