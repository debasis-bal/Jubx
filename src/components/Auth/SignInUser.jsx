import React, { useContext, useState, useEffect } from "react";
import Logo from "../../assets/images/Logo.png"; // Path to your image file
import { FiMail } from "react-icons/fi"; // Importing Email Icon

import { useLocation, useNavigate } from "react-router-dom";
// import { useAuth } from "../../provider/AuthProvider";
import adminContext from "../../context/AdminContext/AdminContext";
import "react-toastify/dist/ReactToastify.css";
import { toast } from "react-toastify";
import { PRIMARY_COLOR } from "../../constant";
import { FiLock, FiEye, FiEyeOff } from "react-icons/fi"; // Import Icons

import { ToastContainer } from "react-toastify";

const SigniN = () => {
  const location = useLocation();

  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };
  const { type } = location.state || 100;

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

  const handleSubmit = async (event) => {
    try {
      if (type !== 100) {
        const result = await LoginUsers({
          email: user.email,
          password: user.password,
          is_manager: type,
        });
        // Promise resolved

        navigate("/", { replace: true });
      } else {
        toast.error("Can't process your request now, Try again later");
      }
    } catch (error) {
      // Promise rejected

      console.error("Promise rejected:", error);
      // Perform operations based on rejected error
    }

    // onSearch(query);
  };

  const handleNavigateSignUp = (type) => {
    navigate("/user_signup", {
      state: { type: type },
    });
  };

 

  return (
    <div>
      <ToastContainer />
      <div className=" w-full h-screen text-gray-600 flex flex-col  items-center justify-center">
        <div className="text-center flex flex-col justify-start items-start">
          <img
            src={Logo}
            alt=""
            width={80}
            // style={{backgroundColor:"black"}}
          />
          <div className="mt-5 space-y-2 flex flex-col justify-start items-start">
            <h3 className="text-gray-800 text-2xl font-bold sm:text-3xl">
              Log Into Your
              {type === 0
                ? " Candidate"
                : type === 1
                ? " Recruiter"
                : type === 2
                ? " Interviewer"
                : ""}{" "}
              Account
            </h3>
            <div className="flex flex-row gap-2">
              <p className="">Don't have an account? </p>
              <div
                style={{
                  color: PRIMARY_COLOR,
                }}
                className="font-medium "
                onClick={() => handleNavigateSignUp(type)}
              >
                Sign up
              </div>
            </div>
          </div>
        </div>

        <form onSubmit={(e) => e.preventDefault()} className="mt-8  space-y-5">
          <div className="w-[400px] md:w-[500px]">
            <label className="font-medium">Enter Email</label>
            <div className="relative flex items-center">
              <FiMail className="absolute left-3 text-gray-400" size={20} />
              <input
                type="email"
                required
                placeholder="Your email"
                // value={user.email}
                value={user.email}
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
                {showPassword ? <FiEyeOff size={20} /> : <FiEye size={20} />}
              </button>
            </div>
          </div>

          <button
            style={{
              backgroundColor: PRIMARY_COLOR,
            }}
            onClick={() => handleSubmit()}
            className="w-full px-4 py-4 text-white font-medium rounded-lg duration-150"
          >
            Sign in
          </button>
          <div className="text-center flex flex-col justify-start items-start">
            <a href="1" className="hover:text-indigo-600">
              Forgot password?
            </a>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SigniN;
