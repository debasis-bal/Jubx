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
import CreateJob from "../CreateJobProfile/CreateJob";
import Alltable from "../AllCandidateTable/Alltable";
import AssessmentPage from "../InterviewerStepper/Assessment";
import Content from "../InterviewLoginPage/InterviewLogin";
import Reviews from "./Reviews";
import CandidateCard from "../JobDetailsCard/CandidateCard";
const Hompage = () => {
  return (
    <div>
      <Navbarx />
       {/* <CreateJob /> */}
      {/* <CandidateProfile /> */}
      {/* <Interviewer /> */}
      
     
      <Jobslider />
      <SlickList3 />
      <Steps3 />
      
      <Analytics />
      <CollabLogos />
      <Testimonial />
      <Pricing />
      <NewsLetters />
      <AvailableInMobile />
      <FAQs />
      {/* <Alltable /> */}
      <Footer />
    </div>
  );
};

export default Hompage;
