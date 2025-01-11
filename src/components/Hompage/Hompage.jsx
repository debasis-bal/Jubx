import React from "react";
import Testimonial from "./Testimonial";
import FAQs from "./Faq";
import CollabLogos from "./CollabLogo";
import Footer from "../Footer";
import Analytics from "./Analytics";
import NewsLetters from "./Newsletters";
import Pricing from "./Pricing";
import Steps3 from "./Steps3";
import Navbarx from "../Navbar";
import Jobslider from "./Jobslider1";
import SlickList3 from "../Hompage/SlickSlider";
import CandidateProfile from "../AllProfile/CandidateProfile";
import InterviewLogin from "../InterviewLoginPage/InterviewLogin";
import Interviewer from "../InterviewerStepper/Interviewer";
import AvailableInMobile from "./MobileFriendly";
const Hompage = () => {
  return (
    <div>
      <Navbarx />
      {/* <CandidateProfile /> */}
      <Interviewer />
      <InterviewLogin />
      <Analytics />
      <Testimonial />
      <Jobslider />
      <SlickList3 />
      <CollabLogos />
      <Steps3 />
      <Pricing />
      <NewsLetters />
      <AvailableInMobile />
      <FAQs />
      <Footer />
    </div>
  );
};

export default Hompage;
