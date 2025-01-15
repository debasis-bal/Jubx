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
 const Hompage = () => {
  return (
    <div>
      <Navbarx />
      

      {/* <CreateJob /> */}
      {/* <CandidateProfile /> */}
      {/* <Interviewer /> */}
      {/* <div
        style={{
          position: "relative",
          backgroundImage: `url(${Slider1})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
        className="h-[50vh] md:h-[70vh]"
      >
         <div
          style={{
            position: "absolute",
            // top: "20%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            color: "white",
            textAlign: "center",
            // backgroundColor: "rgba(0, 0, 0, 0.5)", // for text background transparency
            padding: "20px",
            borderRadius: "10px",
            // width: "80%",
          }}
          className="w-[90vw] lg:w-full top-[50%] md:top-[50%]"
        >
          <h2 style={{ marginBottom: "10px" }} className="text-lg sm:text-2xl">
            "News"
          </h2>
          <p
            className="text-3xl sm:text-5xl"
            style={{
              fontFamily: "Playfair Display,sans-serif",
            }}
          >
            RESALE HOMES
          </p>
          <h2 style={{ marginBottom: "10px" }} className="text-lg sm:text-2xl">
            Resell Redefining
          </h2>
        </div>

        <div
          style={{
            position: "absolute",
            bottom: -200,
            // marginBottom: 50,
          }}
          className="hidden md:flex   mx-auto gap-y-20 gap-x-40 px-10"
        >
          <div
            style={{
              backgroundColor: "white",
              borderRadius: "10px",
              padding: "20px",
              // width: "80%",
              // maxWidth: "40vw",
              textAlign: "center",
              zIndex: 2,
              //backdropFilter: "blur(5px)",
              ///boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
              //color: "#fff",
            }}
            className="flex  w-[35vw] lg:w-[25vw] justify-center items-center flex-col   border border-white border-1"
          >
            <img src={BuyHome} />
            <h2
              style={{
                marginTop: "10px",
                //  fontSize: "30px",
                fontWeight: 600,
                //color:"#9379B8",
                fontFamily: "Poppins, sans-serif",
              }}
              className="text-xl md:text-3xl"
            >
              Buy
            </h2>

            <p
              style={{
                margin: "10px 0px",
                // fontSize: "18px",
                fontWeight: 500,
                paddingLeft: 25,
                paddingRight: 25,
                fontFamily: "Poppins, sans-serif",
                color: "#5f6063",
              }}
              className="text-sm"
            >
              Find your dream home from our extensive listings, tailored to your
              preferences. Our advanced filters make your search easier than
              ever.
            </p>
            <a
              href="/properties"
              style={{
                fontSize: 14,
                fontFamily: "Poppins, sans-serif",
              }}
              className="text-sm md:text-xl flex items-center mt-10 mb-4 justify-center gap-x-1 py-2 px-4 text-black font-medium rounded-md border-black border-2 md:inline-flex"
            >
              BROWSE LISTING
            </a>
          </div>

          <div
            style={{
              backgroundColor: "white",
              borderRadius: "10px",
              padding: "20px",
              //marginLeft: 10,
              // width: "80%",
              // maxWidth: "40vw",
              textAlign: "center",
              zIndex: 2,
              //backdropFilter: "blur(5px)",
              ///boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
              //color: "#fff",
            }}
            className="flex w-[35vw] lg:w-[25vw] justify-center items-center flex-col   border border-white border-1"
          >
            <img src={SellHome} />
            <h2
              style={{
                marginTop: "10px",
                //  fontSize: "30px",
                fontWeight: 600,
                //color:"#9379B8",
                fontFamily: "Poppins, sans-serif",
              }}
              className="text-xl md:text-3xl"
            >
              Sell
            </h2>

            <p
              style={{
                margin: "10px 0px",
                // fontSize: "18px",
                fontWeight: 500,
                paddingLeft: 25,
                paddingRight: 25,
                fontFamily: "Poppins, sans-serif",
                color: "#5f6063",
              }}
              className="text-sm"
            >
              List your property with ease and let our experts guide you in
              attracting the right buyers at the best price.
            </p>
            <a
              href="/contact"
              style={{
                fontSize: 14,
                fontFamily: "Poppins, sans-serif",
              }}
              className="text-sm md:text-xl flex items-center mt-10 mb-4 justify-center gap-x-1 py-2 px-4 text-black font-medium rounded-md border-black border-2 md:inline-flex"
            >
              LIST MY PROPERTY
            </a>
          </div>
        </div>
      </div> */}

     
      <Jobslider />
      {/* <SlickList3 /> */}
      <Steps3 />
      
      <Analytics />
      <CollabLogos />
      <Testimonial />
      <Pricing />
      <NewsLetters />
      {/* <AvailableInMobile /> */}
      <FAQs />
      {/* <Alltable /> */}
      <Footer />
    </div>
  );
};

export default Hompage;
