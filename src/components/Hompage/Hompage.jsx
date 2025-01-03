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
    </div>
  );
};

export default Hompage;
