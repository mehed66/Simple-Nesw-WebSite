import React, { use } from "react";
import { NavLink } from "react-router";
const catagorisProminss = fetch("/categories.json").then((res) => res.json());
const Catagoris = () => {
  const catagoris = use(catagorisProminss);
  return (
    <div>
      <h1 className=" font-bold">All Catagoris {catagoris.length}</h1>
      <div className="grid grid-cols-1 mt-5 gap-3">
        {catagoris.map((catagory) => (
          <NavLink
            key={catagory.id}
            className={"btn bg-base-100 border-0 hover:bg-base-200"}
           to={`/catagoris/${catagory.id}`}
          >
            {catagory.name}
          </NavLink>
        ))}
      </div>
    </div>
  );
};

export default Catagoris;
