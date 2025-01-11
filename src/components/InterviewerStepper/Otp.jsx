import React, { useState } from "react";
import Stepper from "./StepperPage"
const OtpVerification = () => {
  const [otp, setOtp] = useState(new Array(4).fill(""));
  const [isVerified, setIsVerified] = useState(false);

  const correctOtp = "1234"; 

  const handleChange = (value, index) => {
    if (!isNaN(value)) {
      const updatedOtp = [...otp];
      updatedOtp[index] = value;
      setOtp(updatedOtp);

     
      if (value && index < 5) {
        document.getElementById(`otp-input-${index + 1}`).focus();
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const enteredOtp = otp.join("");
    if (enteredOtp === correctOtp) {
      setIsVerified(true);
    } else {
      alert("Invalid OTP. Please try again.");
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      document.getElementById(`otp-input-${index - 1}`).focus();
    }
  };

  const containerStyle = {
    Width: "600px",
    margin: "0 auto",
    textAlign: "center",
    padding: "20px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
  };

  const inputStyle = {
    width: "40px",
    height: "40px",
    margin: "5px",
    fontSize: "16px",
    textAlign: "center",
    border: "1px solid #ddd",
    borderRadius: "50%",
    outline: "none",
    boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
  };

  const buttonStyle = {
    width: "100%",
    padding: "10px",
    fontSize: "16px",
    color: "#fff",
    backgroundColor: "#007bff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    marginTop: "15px",
  };

  const successMessageStyle = {
    color: "green",
  };

  return (
    <div style={containerStyle}>
      <h2>OTP Verification</h2>
      <p>Please enter the OTP sent to your registered mobile number or email.</p>
      {isVerified ? (
        <div style={successMessageStyle}>
          <h3>Verification Successful!</h3>
         
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <div>
            {otp.map((value, index) => (
              <input
                key={index}
                id={`otp-input-${index}`}
                type="text"
                value={value}
                onChange={(e) => handleChange(e.target.value, index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                maxLength="1"
                style={inputStyle}
              />
            ))}
          </div>
          <button type="submit" style={buttonStyle}>
            Verify OTP
          </button>
        </form>
      )}
    </div>
  );
};

export default OtpVerification;
