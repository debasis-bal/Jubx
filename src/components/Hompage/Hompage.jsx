<<<<<<< HEAD
import Testimonial from "./Testimonial";
import FAQs from "./Faq";
import CollabLogos from "./CollabLogo";
import Footer from "./Footer";
import Analytics from "./Analytics";
import NewsLetters from "./Newsletters";
import Pricing from "./Pricing";
import Steps3 from "./Steps3";
import CandidateProfile from "../AllProfile/CandidateProfile";
import SlickList from "./SlickSlider"
import Jobslider from "./Jobslider";
const Hompage = () => {
  return (
    <div>
      <Testimonial />
      <Analytics />
      <SlickList />
      <Jobslider />
      <CollabLogos />
      <Steps3 />
      <Pricing />
      <FAQs />
      <NewsLetters />
      <CandidateProfile />
      <Footer />
=======
import React from 'react'
 import Testimonial from './Testimonial'
import FAQs from './Faq'
import CollabLogos from './CollabLogo'
import Footer from './Footer'
import Analytics from './Analytics'
import NewsLetters from './Newsletters'
import Pricing from './Pricing'
import Steps3 from './Steps3'
import Navbarx from '../Navbar'
  const Hompage = () => {
  return (
    <div>
      <Navbarx/>
         <Analytics/>
       <CollabLogos/>
       <Steps3/>
       <Pricing/>
       <FAQs/>
       <NewsLetters/>
        <Footer />
>>>>>>> 9edc384be2af0f82bbe92c6380086f78d0c737ad
    </div>
  );
};

export default Hompage;
