import React from "react";
import loginImg from "../../assets/images/loginImg.png";
import { PRIMARY_COLOR } from "../../constant";
import Steps3 from "../InterviewLoginPage/Steps3";
import Playstore from "./playstore";
import Slickslider from "./SlickSlider";
import ContentDetails from "./ContentDetails";
import FAQs from "./Faq";
const Content = () => {
  return (
    <section className="p-6 dark:bg-gray-100 dark:text-gray-800">
      <div className="container grid gap-6 mx-auto text-center lg:grid-cols-2 xl:grid-cols-5">
        <div className="w-full px-6 py-16 rounded-md sm:px-12 md:px-16 xl:col-span-2 dark:bg-gray-50">
       <div>
        <h1 style={{
          fontSize:"26px",
          fontWeight:"bold",
          marginBottom:"10px"
        }}>Become an Interview Specialist</h1>
        <p style={{
          marginBottom:"10px"
        }}>Get instantly paid for every interview that you take & offer more services to candidates</p>
       </div>
          <form noValidate="" action="" className="self-stretch space-y-3">
            {/* <div>
              <label htmlFor="name" className="text-sm sr-only">
                Your Email
              </label>
              <input
                id="name"
                type="text"
                placeholder="Your Email"
                className="w-full rounded-md focus:ring focus:dark:ring-violet-600 dark:border-gray-300"
              />
            </div>
            <div>
              <label htmlFor="lastname" className="text-sm sr-only">
                Your Password
              </label>
              <input
                id="lastname"
                type="text"
                placeholder="Your Password"
                className="w-full rounded-md focus:ring focus:dark:ring-violet-600 dark:border-gray-300"
              />
            </div> */}
            <button
              style={{ backgroundColor: PRIMARY_COLOR, color: "white" }}
              type="button"
              className="w-full py-2 font-semibold rounded dark:bg-violet-600 dark:text-gray-50 border"
            >
             <a href="/login">Get Started</a>
            </button>
          </form>
        </div>

        <img
          src={loginImg}
          alt=""
          className="object-cover w-full h-[50vh] rounded-md xl:col-span-3 dark:bg-gray-500"
        />
      </div>
      <Steps3 />
     <Playstore />
     <Slickslider />
     <ContentDetails />
     <FAQs />
    </section>
  );
};

export default Content;
