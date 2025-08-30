import React, { useContext, useState, useEffect } from "react";
import Logo from "../../../src/assets/images/Logo.png"; // Path to your image file
import Navbar from "../Navbar";
import { FiUser } from "react-icons/fi"; // Importing User Icon
import { FiPhone } from "react-icons/fi"; // Importing Phone Icon
import { FiMail } from "react-icons/fi"; // Importing Email Icon
import { FiLock, FiEye, FiEyeOff } from "react-icons/fi"; // Import Icons

import { useNavigate, useLocation } from "react-router-dom";
// import { useAuth } from "../../provider/AuthProvider";
import adminContext from "../../context/AdminContext/AdminContext";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { toast } from "react-toastify";
import { PRIMARY_COLOR } from "../../constant";
const Signup = () => {
  
  const [emailError, setEmailError] = useState("");
  const location = useLocation();

  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };
  const { type } = location.state || 100;
  // const { setToken } = useAuth();
  const navigate = useNavigate();
  const context = useContext(adminContext);
  const { CreateUser } = context;
  const [user, setUser] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    is_manager: type ,
  });
  const handleNavigateSignUp = (type) => {
    navigate("/user_signup", {
      state: { type: type },
    });
  };
  const handleData = (key, value) => {
    if (key === "phone") {
      if (value.length === 10) {
        setUser((prevItem) => ({
          ...prevItem,
          [key]: value,
        }));
      } else {
      }
    }
    if (key === "email") {
      if (validateEmail(value)) {
        setUser((prevItem) => ({
          ...prevItem,
          [key]: value,
        }));
      } else {
        setEmailError("Invalid email address");
      }
    } else {
      setUser((prevItem) => ({
        ...prevItem,
        [key]: value,
      }));
    }
  };
  const validateEmail = (email) => {
    // Regular expression for basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  // const handleLogin = () => {
  //   setToken(
  //     "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyZXN1bHQiOnsiaWQiOjEwMDAwLCJuYW1lIjoiU0lESEFSVEhBIiwiZW1haWwiOiJzaWRoYXJ0aGE3NTgwMTNAZ21haWwuY29tIiwicGhvbmUiOiIxMjM0NTY3ODkwIiwiaW1hZ2UiOiJwcm9maWxlL3Byb2ZpbGVfMTcwNTA1Nzk2ODgwMC5qcGciLCJpc19tYW5hZ2VyIjoxLCJnZW5kZXIiOiIiLCJhZGRyZXNzIjoiQWdyaWdvbGQgRm9ydHVuZSBmbGF0IHBlbnRob3VzZSA0MDEsIEFyZWtlcmVnYXRlIDU2ODc1NSIsImFnZSI6MCwic3RhdHVzIjoxLCJzdWJzY3JpcHRpb24iOjEsImt5Y192ZXJpZmllZCI6MSwiY3JlYXRlZF9hdCI6IjIwMjQtMDMtMDZUMDk6NTU6MDEuMDAwWiIsInVwZGF0ZWRfYXQiOiIyMDI0LTAzLTEzVDA2OjA4OjU1LjAwMFoifSwiaWF0IjoxNzExNDMxNjUxLCJleHAiOjE3MTI3Mjc2NTF9.76q7e0r0dkcKtdoNDaT0u9av1fClUcSBdPBJcpq_onM"
  //   );
  //   navigate("/", { replace: true });
  // };
  const handleSignUp = async (event) => {
    try {
      if (user.phone.length === 10) {
        if (type!==100) {
          const result = await CreateUser(user);
          // Promise resolved

          // Set a timeout to delay navigation by 1 second (1000 ms)
          setTimeout(() => {
            navigate("/login", { replace: true });
          }, 2000);
        } else {
          toast.error("Can't process your request now, Try again later");
        }
        
      } else {
        toast.error("Enter a valid phone");
      }
    } catch (error) {
      // Promise rejected
    
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
  };
 

  return (
    <main className="w-full flex  flex-col px-4">
      <ToastContainer position="top-center" />
      <Navbar />
      <div className="w-full flex flex-row">
        <div className="relative flex-1 hidden items-center justify-center h-screen bg-gray-900 lg:flex">
          <div className="relative z-10 w-full max-w-md bg-transparent">
            <div className=" mt-16 space-y-3 bg-transparent">
              <h3 className="text-white text-3xl   my-8   font-bold sm:text-4xl bg-transparent">
                Welcome to JUBS
              </h3>
              <h3 className="text-white text-1xl bg-transparent">
                "Embark on your job hunt journey with us - Register today for
                personalized career recommendations!"
              </h3>
              <p className="text-gray-300 italic bg-transparent">
                Create an account and get access to all features for lifetime,
                No credit card required.
              </p>
              <div className="flex items-center -space-x-2 overflow-hidden bg-transparent">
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
                <img
                  alt=""
                  src="https://images.unsplash.com/photo-1510227272981-87123e259b17?ixlib=rb-0.3.5&q=80&fm=jpg&crop=faces&fit=crop&h=200&w=200&s=3759e09a5b9fbe53088b23c615b6312e"
                  className="w-30 h-10 rounded-full border-2 border-white"
                />
                <p className="text-sm text-gray-400 font-medium translate-x-5 bg-transparent">
                  Enrolled 50,000+ users in 3 months
                </p>
              </div>
            </div>
          </div>
          <div
            className="absolute inset-0 my-auto h-[500px]"
            style={{
              background:
                "linear-gradient(152.92deg, rgba(192, 132, 252, 0.2) 4.54%, rgba(232, 121, 249, 0.26) 34.2%, rgba(192, 132, 252, 0.1) 77.55%)",
              filter: "blur(118px)",
            }}
          ></div>
        </div>

        <div className="flex-1 flex items-center justify-center h-screen">
          <div className="w-full max-w-md space-y-8 px-4   text-gray-600 sm:px-0">
            <div className="bg-transparent">
              <div className="mt-5 space-y-2">
                <img
                  src={Logo}
                  alt=""
                  style={{
                    color: "white",
                    display: "block",

                    backgroundColor: "transparent",
                    transformOrigin: "center center",
                  }}
                  // className="bg-transparent"
                  width={80}
                />

                {/* {type === 0
                  ? "Candidate"
                  : type === 1
                  ? "Recruiter"
                  : type === 2
                  ? "Interviewer"
                  : ""} */}

                <h3 className="text-gray-800">
                  "Unlock your real estate job hunt journey with a seamless
                  sign-up experience!"
                </h3>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div>
                <label className="font-medium my-2">Enter Name</label>
                <div className="relative flex items-center">
                  <FiUser className="absolute left-3 text-gray-400" size={20} />
                  <input
                    type="text"
                    required
                    placeholder="Your name"
                    value={user.name}
                    onChange={(e) => handleData("name", e.target.value)}
                    className="w-full   pl-10 pr-3   text-gray-500 bg-transparent outline-none border focus:border-indigo-600 shadow-sm rounded-lg"
                  />
                </div>
              </div>

              <div>
                <label className="font-medium">Enter Phone</label>
                <div className="relative flex items-center">
                  <FiPhone
                    className="absolute left-3 text-gray-400"
                    size={20}
                  />
                  <input
                    type="number" // Changed to 'tel' for better mobile input handling
                    required
                    maxLength={10} // Restricting input length to 10
                    placeholder="10 digits phone"
                    value={user.phone}
                    onChange={(e) => handleData("phone", e.target.value)}
                    className="w-full   pl-10   text-gray-500 bg-transparent outline-none border focus:border-indigo-600 shadow-sm rounded-lg"
                  />
                </div>
              </div>

              <div>
                <label className="font-medium">Enter Email</label>
                <div className="relative flex items-center">
                  <FiMail className="absolute left-3 text-gray-400" size={20} />
                  <input
                    type="email"
                    required
                    placeholder="Your email"
                    // value={user.email}
                    onChange={(e) => handleData("email", e.target.value)}
                    className="w-full   pl-10 pr-3  text-gray-500 bg-transparent outline-none border focus:border-indigo-600 shadow-sm rounded-lg"
                  />
                </div>
              </div>

              <div>
                <label className="font-medium">Enter Password</label>
                <div className="relative flex items-center">
                  {/* Lock Icon */}
                  <FiLock className="absolute left-3 text-gray-400" size={20} />

                  {/* Password Input */}
                  <input
                    type={showPassword ? "text" : "password"} // Toggle between text & password
                    required
                    placeholder="Your password"
                    value={user.password}
                    onChange={(e) => handleData("password", e.target.value)}
                    className="w-full   pl-10 pr-10   text-gray-500 bg-transparent outline-none border focus:border-indigo-600 shadow-sm rounded-lg"
                  />

                  {/* Eye Icon for Show/Hide Toggle */}
                  {/* Eye Icon for Show/Hide Toggle */}
                  <button
                    type="button"
                    onClick={togglePasswordVisibility}
                    className="absolute right-3 text-gray-400 focus:outline-none"
                  >
                    {showPassword ? (
                      <FiEyeOff size={20} />
                    ) : (
                      <FiEye size={20} />
                    )}
                  </button>
                </div>
              </div>
              <button
                style={{
                  backgroundColor: PRIMARY_COLOR,
                }}
                onClick={() => handleSignUp()}
                className="w-full px-4 py-4 text-white font-medium bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-600 rounded-lg duration-150"
              >
                Create account
              </button>
            </form>
            <p className="">
              Already have an account?{" "}
              <a
                style={{
                  color: PRIMARY_COLOR,
                }}
                href="/login"
                className="font-medium  "
              >
                Log in
              </a>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Signup;
