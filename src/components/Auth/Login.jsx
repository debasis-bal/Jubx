import React, { useContext, useState } from "react";

import { useNavigate } from "react-router-dom";
// import { useAuth } from "../../provider/AuthProvider";
import adminContext from "../../context/AdminContext/AdminContext";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Navbar from "../Navbar";
import Footer from "../Footer";

const Login1 = () => {
  // const { setToken } = useAuth();
  const navigate = useNavigate();

  const handleNavigate = (type) => {
    navigate("/user_login", {
      state: { type: type },
    });
  };

  const handleNavigateSignUp = (type) => {
    navigate("/user_signup", {
      state: { type: type },
    });
  };
  return (
    <main className="w-full h-full flex flex-col">
      <ToastContainer position="top-center" />
      <Navbar />
      <div className="w-full max-w-7xl mx-auto flex flex-col items-center text-center mt-[5vh]  px-[5vw]">
        <h1
          className="text-4xl font-semibold pb-3"
          style={{ fontFamily: "Playfair Display, sans-serif" }}
        >
          One Platform, Three Roles – Choose Yours & Sign In
        </h1>
        <p className="text-lg text-gray-500 max-w-2xl">
          A seamless login platform designed for interviewers, companies, and
          candidates. Access expert-led interviews, streamline hiring, and
          enhance career growth with JUBS.
        </p>

        <div className="w-full flex justify-center">
          <div className=" ">
            <div className="relative flex-1 flex  items-center justify-center w-[50vw]    lg:flex">
              <div className="relative z-10 w-full  bg-transparent">
                <div className="space-y-3">
                  <div className="flex items-center -space-x-3 overflow-hidden bg-transparent">
                    <img
                      alt=""
                      src="https://randomuser.me/api/portraits/women/79.jpg"
                      className="w-30 h-10 rounded-full border-2 border-white"
                    />
                    <img
                      alt=""
                      src="https://api.uifaces.co/our-content/donated/xZ4wg2Xj.jpg"
                      className="w-30 h-10 rounded-full border-2 border-white"
                    />
                    <img
                      alt=""
                      src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-0.3.5&q=80&fm=jpg&crop=faces&fit=crop&h=200&w=200&s=a72ca28288878f8404a795f39642a46f"
                      className="w-30 h-10 rounded-full border-2 border-white"
                    />
                    <img
                      alt=""
                      src="https://randomuser.me/api/portraits/men/86.jpg"
                      className="w-30 h-10 rounded-full border-2 border-white"
                    />

                    <p className="text-sm text-black-400 font-medium translate-x-5 bg-transparent">
                      Trust of 50,000+ users
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full max-w-7xl mx-auto  mt-[10vh] mb-[10vh] flex justify-center items-center ">
        <div
          style={{
            marginTop: "70px",
            //bottom: -200,
            // marginBottom: 50,
          }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl"
        >
          <div
            style={{
              borderRadius: "10px",
              padding: "20px",
              // width: "80%",
              // maxWidth: "40vw",
              textAlign: "center",
              zIndex: 2,

              //backdropFilter: "blur(5px)",
              ///boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
              //color: "#fff",
            }}
            className="flex  w-full lg:mt-10 bg-blue-50  hover:bg-white justify-center items-center flex-col  border border-blue-300 border-1"
          >
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="bg-gray-300 px-3 py-1 rounded-full inline-flex items-center text-sm font-semibold">
                <span className="mr-2">💰</span> Earn & Grow 10x
              </div>
              <h2 className="text-xl font-semibold mt-4">
                Become an <span className="font-bold">Interviewer</span>
              </h2>
              <p className="text-gray-600 mt-2">
                Become a freelance interviewer with JUBS and expand your reach.
                Share your expertise, connect with top talent, and enjoy the
                freedom to work on your terms. Join us today!
              </p>

              <button
                onClick={() => handleNavigate(2)}
                className="   px-6 py-2 mt-4 rounded-lg"
                style={{
                  border: "1px solid #2a5297",
                }}
              >
                Login
              </button>
              <button
                onClick={() => handleNavigateSignUp(2)}
                className="bg-[#2a5297] text-white px-6 py-2 mt-4 rounded-lg ml-4"
              >
                Register
              </button>
            </div>
          </div>

          <div
            style={{
              borderRadius: "10px",
              padding: "20px",
              // width: "80%",
              // maxWidth: "40vw",
              textAlign: "center",
              zIndex: 2,
              //backdropFilter: "blur(5px)",
              ///boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
              //color: "#fff",
            }}
            className="flex  w-full bg-blue-50  hover:bg-white  justify-center items-center flex-col   border border-blue-300 border-1"
          >
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="bg-green-400 px-3 py-1 rounded-full inline-flex items-center text-sm font-semibold">
                <span className="mr-2">🚀</span> Save 90% of hiring bandwidth
              </div>
              <h2 className="text-xl font-semibold mt-4">
                For <span className="font-bold">Companies</span>
              </h2>
              <p className="text-gray-600 mt-2">
                Conduct interviews seamlessly on JUB'S platform with vetted
                professionals. Get a detailed candidate performance report
                within just 5 minutes.
              </p>

              <button
                onClick={() => handleNavigate(1)}
                className="  px-6 py-2 mt-4 rounded-lg"
                style={{
                  border: "1px solid #2a5297",
                }}
              >
                Login
              </button>
              <button
                onClick={() => handleNavigateSignUp(1)}
                className="bg-[#2a5297] text-white px-6 py-2 mt-4 rounded-lg ml-4"
              >
                Register
              </button>
            </div>
          </div>
          
          <div
            style={{
              borderRadius: "10px",
              padding: "20px",
              //marginLeft: 10,
              // width: "80%",
              // maxWidth: "40vw",
              textAlign: "center",
              zIndex: 2,
              //backdropFilter: "blur(5px)",
              ///boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
              //color: "#fff",
            }}
            className="flex w-full bg-blue-50  hover:bg-white lg:mt-10 justify-center items-center flex-col   border border-blue-300 border-1"
          >
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="bg-blue-400 px-3 py-1 rounded-full inline-flex items-center text-sm font-semibold">
                <span className="mr-2">🎥</span> Mock interviews
              </div>
              <h2 className="text-xl font-semibold mt-4">
                For <span className="font-bold">Candidates</span>
              </h2>
              <p className="text-gray-600 mt-2">
                Receive expert feedback on your interview and share it with{" "}
                <span className="font-bold">400+</span> actively hiring brands
                to boost your career opportunities.
              </p>

              <button
                onClick={() => handleNavigate(0)}
                className="  px-6 py-2 mt-4 rounded-lg"
                style={{
                  border: "1px solid #2a5297",
                }}
              >
                Login
              </button>
              <button
                onClick={() => handleNavigateSignUp(0)}
                className="bg-[#2a5297] text-white px-6 py-2 mt-4 rounded-lg ml-4"
              >
                Register
              </button>
            </div>
          </div>
                  
        </div>
      </div>
      <Footer />
    </main>
  );
};
export default Login1;
