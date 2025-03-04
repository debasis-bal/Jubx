import Logo from "../../assets/images/Logo.png"; // Path to your image file
import React, { useContext, useState } from "react";

import { useNavigate } from "react-router-dom";
// import { useAuth } from "../../provider/AuthProvider";
import adminContext from "../../context/AdminContext/AdminContext";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { PRIMARY_COLOR } from "../../constant";
import Navbar from "../Navbar";
import Footer from "../Footer";
const Login1 = () => {
  // const { setToken } = useAuth();
  const navigate = useNavigate();
  const context = useContext(adminContext);
  const { LoginUsers } = context;
  const [user, setUser] = useState({
    email: "",
    password: "",
  });

  const handleData = (key, value) => {
    setUser((prevItem) => ({
      ...prevItem,
      [key]: value,
    }));
  };
  // const handleLogin = () => {
  //   setToken(
  //     "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyZXN1bHQiOnsiaWQiOjEwMDAwLCJuYW1lIjoiU0lESEFSVEhBIiwiZW1haWwiOiJzaWRoYXJ0aGE3NTgwMTNAZ21haWwuY29tIiwicGhvbmUiOiIxMjM0NTY3ODkwIiwiaW1hZ2UiOiJwcm9maWxlL3Byb2ZpbGVfMTcwNTA1Nzk2ODgwMC5qcGciLCJpc19tYW5hZ2VyIjoxLCJnZW5kZXIiOiIiLCJhZGRyZXNzIjoiQWdyaWdvbGQgRm9ydHVuZSBmbGF0IHBlbnRob3VzZSA0MDEsIEFyZWtlcmVnYXRlIDU2ODc1NSIsImFnZSI6MCwic3RhdHVzIjoxLCJzdWJzY3JpcHRpb24iOjEsImt5Y192ZXJpZmllZCI6MSwiY3JlYXRlZF9hdCI6IjIwMjQtMDMtMDZUMDk6NTU6MDEuMDAwWiIsInVwZGF0ZWRfYXQiOiIyMDI0LTAzLTEzVDA2OjA4OjU1LjAwMFoifSwiaWF0IjoxNzExNDMxNjUxLCJleHAiOjE3MTI3Mjc2NTF9.76q7e0r0dkcKtdoNDaT0u9av1fClUcSBdPBJcpq_onM"
  //   );
  //   navigate("/", { replace: true });
  // };

  const handleSubmit = async (event) => {
    try {
      const result = await LoginUsers(user);
      // Promise resolved
      console.log("Promise resolved:", result);

      // Set a timeout to delay the action by 1 second (1000 ms)
      navigate("/", { replace: true });

      // Cleanup the timer when the component unmounts

      // Perform operations based on resolved result
    } catch (error) {
      // Promise rejected
      console.error("Promise rejected:", error);
      // Perform operations based on rejected error
    }

    // onSearch(query);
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
                    Trust of 5000+ users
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
              <a href="/interviewer-login">
                <button className="bg-[#2a5297] text-white px-6 py-2 mt-4 rounded-lg">
                  Login
                </button>
              </a>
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
              <a href="company-login">
                <button className="bg-[#2a5297] text-white px-6 py-2 mt-4 rounded-lg">
                  Login
                </button>
              </a>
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

              <a href="/candidate-login">
                <button className="bg-[#2a5297] text-white px-6 py-2 mt-4 rounded-lg">
                  Login
                </button>
              </a>
            </div>
          </div>
                  
        </div>
      </div>
      <Footer />
    </main>
  );
};
export default Login1;
