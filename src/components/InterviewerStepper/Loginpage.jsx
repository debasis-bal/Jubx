import React, { useState } from "react";
import loginImg from "../../assets/images/Securityimg.png";
import Otp from "./Otp";
import { PRIMARY_COLOR } from "../../constant";

const Loginpage = () => {
  const [isOtpVisible, setOtpVisible] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");  
  const [error, setError] = useState(""); 

  const handleSendOtp = () => {
    if (!phoneNumber.trim()) {
      setError("Please enter your phone number."); 
      return;
    }
    setError(""); 
    setOtpVisible(true);  
  };

  const handleCloseOtp = () => {
    setOtpVisible(false); 
  };

  return (
    <div className="container grid gap-6 mx-auto text-center lg:grid-cols-2 xl:grid-cols-5 items-center">
      <div className="w-full px-6 py-16 rounded-md sm:px-12 md:px-16 xl:col-span-2 dark:bg-gray-50 flex flex-col items-center justify-center">
        <div>
          <h1
            style={{
              fontSize: "26px",
              fontWeight: "bold",
              marginBottom: "10px",
            }}
          >
            Secure Your Next Opportunity with Confidence
          </h1>
          <p
            style={{
              marginBottom: "10px",
            }}
          >
            To ensure the safety and authenticity of your account, we've sent a
            One-Time Password (OTP) to your registered mobile number or email.
          </p>
        </div>
        <form noValidate="" action="" className="self-stretch space-y-3">
          <div>
            <label htmlFor="phone" className="text-sm sr-only">
              Your Phone Number
            </label>
            <input
              id="phone"
              type="text"
              placeholder="Enter your registration phone no"
              className="w-full rounded-md focus:ring focus:dark:ring-violet-600 dark:border-gray-300"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)} 
            />
            {error && (
              <p className="text-red-500 text-sm mt-1">{error}</p>  
            )}
          </div>

          <button
            style={{ backgroundColor: PRIMARY_COLOR, color: "white" }}
            type="button"
            className="w-full py-2 font-semibold rounded dark:bg-violet-600 dark:text-gray-50 border"
            onClick={handleSendOtp}
          >
            Send OTP
          </button>
        </form>
      </div>

      <img
        src={loginImg}
        alt=""
        className="object-cover w-full h-[50vh] rounded-md xl:col-span-3 dark:bg-gray-500"
      />

      {isOtpVisible && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="relative bg-white p-6 rounded-lg shadow-lg w-96">
            
            <button
              className="absolute top-4 right-4 text-gray-500 hover:text-black text-2xl"
              onClick={handleCloseOtp}
            >
              &times; 
            </button>
            <Otp />
          </div>
        </div>
      )}
    </div>
  );
};

export default Loginpage;
