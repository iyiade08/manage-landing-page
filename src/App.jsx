import React from "react";
import logo from "./assets/Images/logo.svg";
import illustration from "./assets/Images/illustration-intro.svg";
import anisha from "./assets/Images/avatar-anisha.png";
import ali from "./assets/Images/avatar-ali.png";
import shanai from "./assets/Images/avatar-shanai.png";
import richard from "./assets/Images/avatar-richard.png";
import facebook from "./assets/Images/icon-facebook.svg";
import pinterest from "./assets/Images/icon-pinterest.svg";
import twitter from "./assets/Images/icon-twitter.svg";
import youtube from "./assets/Images/icon-youtube.svg";
import instagram from "./assets/Images/icon-instagram.svg";
import { useState } from "react";
import { FaBars } from "react-icons/fa";
import { FaTimes } from "react-icons/fa";

const App = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  return (
    <section>
      {/* navbar */}
      <nav className="relative container mx-auto  p-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="pt-2">
            <img src={logo} />
          </div>
          {/* Menu Items */}
          <div className="hidden md:flex space-x-6 lg:text-2xl ">
            <a href="#" className="hover:text-darkGrayishBlue">
              Pricing
            </a>
            <a href="#" className="hover:text-darkGrayishBlue">
              Products
            </a>
            <a href="#" className="hover:text-darkGrayishBlue">
              About us
            </a>
            <a href="#" className="hover:text-darkGrayishBlue">
              Careers
            </a>
            <a href="#" className="hover:text-darkGrayishBlue">
              Community
            </a>
          </div>
          {/* button */}
          <a href="#">
            <button
              type="button"
              className="text-white hidden md:flex bg-brightRed rounded-full self-baseline p-4 pt-2 hover:bg-brightRedLight"
            >
              Get Started
            </button>
          </a>

          <button
            onClick={() => setMobileMenuOpen((prevState) => !prevState)}
            className="flex md:hidden p-2  hover:text-gray-500 text-black"
          >
            {!mobileMenuOpen ? (
              <FaBars className=" w-8 h-8" />
            ) : (
              <FaTimes className="w-8 h-8" />
            )}
          </button>
        </div>
        {/* mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden ">
            <div
              id="menu"
              className="  absolute flex flex-col items-center md:hidden py-8 mt-10 space-y-6 font-bold bg-white sm:w-auto sm:self-center left-6 right-6 drop-shadow-md z-50"
            >
              <a onClick={() => setMobileMenuOpen(false)} href="#">
                Pricing
              </a>
              <a onClick={() => setMobileMenuOpen(false)} href="#">
                products
              </a>
              <a onClick={() => setMobileMenuOpen(false)} href="#">
                Career
              </a>
              <a onClick={() => setMobileMenuOpen(false)} href="#">
                Community
              </a>
            </div>
          </div>
        )}
      </nav>
      {/* hero */}
      <div className="flex flex-col-reverse md:flex-row justify-start container mx-auto  items-center mt-[10px] gap-y-0 md:gap-y-0]">
        {/* left Item */}
        <div className="flex flex-col gap-[12px] mb-[32px] md:w-[50%]">
          <h1 className="max-w-md text-6xl font-bold text-center md:text-5xl md:text-left">
            Bring everyone together to build better products
          </h1>
          <p className="max-w-sm md:max-w-sm text-darkGrayishBlue md:text-left">
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Deleniti,
            unde.
          </p>
          <div className="flex justify-center md:justify-start">
            <a href="#">
              <button
                type="button"
                className="text-white bg-brightRed rounded-full self-baseline p-3 pt-2 hover:bg-brightRedLight"
              >
                Get Started
              </button>
            </a>
          </div>
        </div>
        {/* right item */}
        <div className=" md:w-[50%]">
          <img src={illustration} />
        </div>
      </div>
      {/* features */}
      <section className="container mx-auto flex flex-col md:flex-row p-4 mt-10 gap-y-12 md:gap-y-0 border">
        {/* What's Different */}
        <div className=" flex flex-col gap-y-[12px] md:w-[50%]">
          <h2 className="max-w-md text-4xl font-bold text-center md:text-left ">
            What's different about Manage
          </h2>
          <p className="max-w-sm  text-center text-darkGrayishBlue md:text-left">
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Iure magni
            nam, sint consectetur reiciendis odio dicta cum cupiditate totam
            quod!
          </p>
        </div>
        {/* Numbered List */}
        <div className="flex flex-col gap-y-8 md:w-1/2">
          {/* list item 1 */}
          <div className="flex flex-col gap-y-[3px] md:gap-y-0 md:gap-x-6 md:flex-row">
            {/* heading */}
            <div className="rounded-l-full bg-brightRedSupLight md:bg-transparent">
              <div className="flex items-center gap-x-2">
                <div className="px-4 py-2 text-white rounded-full md:py-1 bg-brightRed">
                  01
                </div>
                <h3 className="text-base text-white text-bold md:mb-4 md:hidden">
                  Track company wide progress
                </h3>
              </div>
            </div>
            <div className=" mb-4 text-2xl font-bold md:block">
              <h3 className="hidden">Track company-wide progress</h3>
              <p className=" text-darkGrayishBlue">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Possimus id non hic maxime sit accusantium inventore saepe
                aliquam est suscipit!
              </p>
            </div>
          </div>

          {/* List item 2 */}
          <div className="flex flex-col gap-y-[3px] md:gap-y-0 md:gap-x-6 md:flex-row">
            {/* heading */}
            <div className="rounded-l-full bg-brightRedSupLight md:bg-transparent">
              <div className="flex items-center gap-x-2">
                <div className="px-4 py-2 text-white rounded-full md:py-1 bg-brightRed">
                  02
                </div>
                <h3 className="text-base text-white text-bold md:mb-4 md:hidden">
                  Track company wide progress
                </h3>
              </div>
            </div>
            <div className=" mb-4 text-2xl font-bold md:block">
              <h3 className="hidden">Track company-wide progress</h3>
              <p className=" text-darkGrayishBlue">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Possimus id non hic maxime sit accusantium inventore saepe
                aliquam est suscipit!
              </p>
            </div>
          </div>

          {/* List item 3 */}
          <div className="flex flex-col gap-y-[3px] md:gap-y-0 md:gap-x-6 md:flex-row">
            {/* heading */}
            <div className="rounded-l-full bg-brightRedSupLight md:bg-transparent">
              <div className="flex items-center gap-x-2">
                <div className="px-4 py-2 text-white rounded-full md:py-1 bg-brightRed">
                  03
                </div>
                <h3 className="text-base text-white text-bold md:mb-4 md:hidden">
                  Track company wide progress
                </h3>
              </div>
            </div>
            <div className=" mb-4 text-2xl font-bold md:block">
              <h3 className="hidden">Track company-wide progress</h3>
              <p className=" text-darkGrayishBlue">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Possimus id non hic maxime sit accusantium inventore saepe
                aliquam est suscipit!
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* testimonials */}
      <section className=" px-5  mx-auto text-center mt-[60px] mb-[60px] ">
        <h2 className="text-4xl font-bold text-center">What they've said</h2>
        {/* testimonials */}
        <div className="flex flex-col mt-24 md:flex-row md:gap-x-6 ">
          {/* testimonial 1 */}
          <div className="flex flex-col items-center p-6 gap-y-6 rounded-lg bg-veryLightGray md:w-1/3 ">
            <img src={anisha} className="w-16 -mt-10" />
            <h5 className="text-lg font-bold">Anisha Li</h5>
            <p className="max-w-sm text-darkGrayishBlue ">
              Lorem ipsum dolor sit amet consectetur, adipisicing elit.
              Distinctio a voluptatum error maxime sunt eveniet architecto
              placeat! Laboriosam, quo explicabo?
            </p>
          </div>
          {/* testimonial 2 */}
          <div className="hidden md:flex flex-col items-center p-6 gap-y-6 rounded-lg bg-veryLightGray md:w-1/3">
            <img src={ali} className="w-16 -mt-10" />
            <h5 className="text-lg font-bold">Ali Bravo</h5>
            <p className="max-w-sm text-darkGrayishBlue ">
              Lorem ipsum dolor sit amet consectetur, adipisicing elit.
              Distinctio a voluptatum error maxime sunt eveniet architecto
              placeat! Laboriosam, quo explicabo?
            </p>
          </div>
          {/* testimonial 3 */}
          <div className="hidden  md:flex flex-col items-center p-6 gap-y-6 rounded-lg bg-veryLightGray md:w-1/3">
            <img src={richard} className="w-16 -mt-10" />
            <h5 className="text-lg font-bold">Richard Watts</h5>
            <p className="max-w-sm text-darkGrayishBlue ">
              Lorem ipsum dolor sit amet consectetur, adipisicing elit.
              Distinctio a voluptatum error maxime sunt eveniet architecto
              placeat! Laboriosam, quo explicabo?
            </p>
          </div>
        </div>
        {/* button */}
        <div className="my-16">
          <a href="#">
            <button
              type="button"
              className="text-white bg-brightRed rounded-full self-baseline p-3 pt-2 hover:bg-brightRedLight"
            >
              Get Started
            </button>
          </a>
        </div>
      </section>
      {/* CTA */}
      <section id="cta" className="bg-brightRed">
        {/* flex-container */}
        <div className="container flex flex-col items-center justify-between px-6 py-24 mx-auto gap-y-12 md:py-12 md:flex-row md:gap-y-0">
          {/* heading */}
          <h2 className="text-5xl font-bold leading-tight text-center text-white md:text-4xl md:max-w-xl md:text-left">
            Simplify how your team works today
          </h2>
          <div>
            <a href="#">
              <button
                type="button"
                className="text-brightRed bg-white rounded-full self-baseline p-3 pt-2 hover:bg-gray-300 shadow-2xl"
              >
                Get Started
              </button>
            </a>
          </div>
        </div>
      </section>
      {/* footer */}
      <footer className="bg-veryDarkBlue">
        {/* flex container */}
        <div className="container flex-col-reverse justify-between mx-auto gap-y-8 md:flex-row md:gap-y-0">
          {/* logo & sosial link */}
          <div className="flex flex-col-reverse justify-between items-center gap-y-12 md:flex-col md:gap-y-0 md:items-start">
            <div>
              <img src={logo} className=" h-8 " />
            </div>
            {/* social Link */}
            <div className="flex justify-center gap-x-4">
              <a href="#">
                <img src={facebook} />
              </a>
              <a href="#">
                <img src={twitter} />
              </a>
              <a href="#">
                <img src={pinterest} />
              </a>
              <a href="#">
                <img src={instagram} />
              </a>
              <a href="#">
                <img src={youtube} />
              </a>
            </div>
          </div>
          {/* list container  */}
          <div className="flex justify-around p-4 space-x-32">
            <div className="flex flex-col text-white gap-y-3">
              <a href="#" className="hover:text-brightRed ">
                Home
              </a>
              <a href="#" className="hover:text-brightRed ">
                Pricing
              </a>
              <a href="#" className="hover:text-brightRed ">
                Products
              </a>
              <a href="#" className="hover:text-brightRed ">
                Abouts
              </a>
            </div>
            <div className="flex flex-col text-white gap-y-3">
              <a href="#" className="hover:text-brightRed ">
                Home
              </a>
              <a href="#" className="hover:text-brightRed ">
                Pricing
              </a>
              <a href="#" className="hover:text-brightRed ">
                Products
              </a>
              <a href="#" className="hover:text-brightRed ">
                Abouts
              </a>
            </div>
            {/* input container */}
            <div className="flex flex-col justify-between">
              <form className="flex space-x-3">
                <input
                  type="text"
                  className="flex-1 px-4 rounded-full focus:outline-none"
                  placeholder="update in your inbox"
                />
                <button className="py-2 px-6 rounded-full bg-brightRed hover:bg-brightRedLight focus:outline-none">
                  Go
                </button>
              </form>
              <div className="hidden text-white md:block">
                copyright &copy; 2025, All Right Reserverd
              </div>
            </div>
          </div>
        </div>
      </footer>
    </section>
  );
};

export default App;
