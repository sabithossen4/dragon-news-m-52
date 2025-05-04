import React from "react";
import { Outlet } from "react-router";
import Header from "../components/Header";
import LatesNews from "../components/LatesNews";
import Navbar from "../components/Navbar";
import LeftAside from "./../components/homelayout/LeftAside";
import RightAside from "../components/homelayout/RightAside";

const HomeLayout = () => {
  return (
    <div>
      <section>
        <Header></Header>
        <section className="w-11-12 mx-auto text-center py-3 ">
          <LatesNews></LatesNews>
          <nav className="w-11-12 mx-auto text-center py-3 ">
            <Navbar></Navbar>
          </nav>
        </section>
      </section>

      <main className="w-11/12 mx-auto grid grid-cols-12 ">
        <aside className="col-span-3 sticky top-0 h-fit">
          <LeftAside></LeftAside>
        </aside>

        <section className="col-span-6">
          <Outlet></Outlet>
        </section>

        <aside className="col-span-3 sticky top-0 h-fit">
          <RightAside></RightAside>
        </aside>
      </main>
    </div>
  );
};

export default HomeLayout;
