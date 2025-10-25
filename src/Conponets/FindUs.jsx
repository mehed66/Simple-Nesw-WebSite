import React from "react";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";

const FindUs = () => {
  return (
    <div>
      <h1>Find Us</h1>
      <div className="join join-vertical  w-full">
        <button className="btn bg-base-100 join-item justify-start"> <FaFacebook></FaFacebook> Facebook</button>
        <button className="btn bg-base-100 join-item justify-start"><FaTwitter></FaTwitter> Twiter</button>
        <button className="btn bg-base-100 join-item justify-start"><FaInstagram></FaInstagram> Instragram</button>
      </div>
    </div>
  );
};

export default FindUs;
