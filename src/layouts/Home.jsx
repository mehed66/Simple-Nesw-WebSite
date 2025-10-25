
import { Outlet } from "react-router";
import Header from "../Conponets/Header";
import LetesNews from "../Conponets/LetesNews";
import Navber from "../Conponets/Navber";
import LeftAsie from "../HomeLayout/LeftAsie";
import RightAside from "../HomeLayout/RightAside";

const Home = () => {
  return (
    <div>
      <header>
        <Header></Header>
        <section className="w-11/12 mx-auto my-3">
          <LetesNews></LetesNews>
        </section>
        <nav className="w-11/12 mx-auto my-3">
          <Navber></Navber>
        </nav>
      </header>
      <main className="w-11/12 mx-auto grid grid-cols-12 gap-5 ">
          <section className="col-span-3 sticky top-0 h-fit"><aside className=""><LeftAsie></LeftAsie></aside></section>
       <section className="main col-span-6"><Outlet></Outlet></section>
        <section className="col-span-3 sticky top-0 h-fit"><aside><RightAside></RightAside></aside></section>
        </main>
    </div>
  );
};

export default Home;
