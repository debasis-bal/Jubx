import React from 'react'
import StepperPage from "./StepperPage"
import Loginpage from "./Loginpage"
import OtpVerification from './Otp'
const Interviewer = () => {
  return (
    <div style={{
      height:"100%",
      // marginBottom:"50px",
      backgroundColor:"#e7f9f9",
      // marginTop:"50px",
      padding:"50px"
    }}>
        {/* <Loginpage /> */}
       < StepperPage /> 
       {/* <OtpVerification /> */}
    </div>
  )
}

export default Interviewer
