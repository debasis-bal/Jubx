import React, { useContext, useState,useEffect } from "react";
import Logo from "../../assets/images/Logo.png"; // Path to your image file
 
import { useNavigate } from "react-router-dom";
// import { useAuth } from "../../provider/AuthProvider";
import adminContext from "../../context/AdminContext/AdminContext";
 import "react-toastify/dist/ReactToastify.css";
import { PRIMARY_COLOR } from "../../constant";
import { useParams } from "react-router-dom";


 const InterviewerLogin = () => {

    const navigate = useNavigate();
    const context = useContext(adminContext);
    const { LoginUsers ,Details} = context;
    const [user, setUser] = useState({
      email: "",
      password: "",
      is_manager:1
    });

   

    const handleData = (key, value) => {
      setUser((prevItem) => ({
        ...prevItem,
        [key]: value,
      }));
    };

    const handleLogin = async (event) => {
      // const filtersx = user.filters;

      // const queryParams = new URLSearchParams({
      //   page: 1,
      //   email: filtersx?.email || "",  // Ensure it's not an array
      //   password: filtersx?.password || "",
      // }).toString();

        try {
          const result = await LoginUsers(user);
          // Promise resolved
          console.log("Promise resolved:", result);
    
          // Set a timeout to delay the action by 1 second (1000 ms)
          navigate("/", { replace: true });
          // navigate(`/?${queryParams}`);

    
          // Cleanup the timer when the component unmounts
    
          // Perform operations based on resolved result
        } catch (error) {
          // Promise rejected
          console.error("Promise rejected:", error);
          // Perform operations based on rejected error
        }
    
        // onSearch(query);
        // const queryParams = new URLSearchParams({
        //   page: 1,
        //   email: filtersx !== null ? filtersx.email : [],
        //   password: filtersx !== null ? filtersx.password : [],
        
        // }).toString();
      };

      const handleSubmit = (event) => {
        event.preventDefault();
      };
    
  return (
    <div>
        <div className=" w-full h-screen text-gray-600 flex flex-col  items-center justify-center">
          <div className="text-center flex flex-col justify-start items-start">
            <img
              src={Logo}
              alt=""
              width={100}
              // style={{backgroundColor:"black"}}
            />
            <div className="mt-5 space-y-2 flex flex-col justify-start items-start">
              <h3 className="text-gray-800 text-2xl font-bold sm:text-3xl">
              Log Into Your Interviewer Account
              </h3>
              <p className="">
                Don't have an account?{" "}
                <a
                  style={{
                    color: PRIMARY_COLOR,
                  }}
                  href="/interviewer-signup"
                  className="font-medium  "
                >
                  Sign up
                </a>
              </p>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="mt-8 max-w-md space-y-5"
          >
            <div className="w-[400px]">
              <label className="font-medium">Email</label>
              <input
                type="email"
                required
                placeholder="Enter email"
                value={user.email}
                onChange={(e) => handleData("email", e.target.value)}
                className="w-full mt-2 px-3 py-2 text-gray-500 bg-transparent outline-none border focus:border-indigo-600 shadow-sm rounded-lg"
              />
            </div>
            <div>
              <label className="font-medium">Password</label>
              <input
                type="password"
                required
                placeholder="Enter password"
                value={user.password}
                onChange={(e) => handleData("password", e.target.value)}
                className="w-full mt-2 px-3 py-2 text-gray-500 bg-transparent outline-none border focus:border-indigo-600 shadow-sm rounded-lg"
              />
            </div>
            <button
              style={{
                backgroundColor: PRIMARY_COLOR,
              }}
              onClick={() => handleLogin()}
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
  )
}

export default InterviewerLogin
