import React, { useState } from "react";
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
import AssessmentPage from "../InterviewerStepper/Assessment";
import Content from "../InterviewLoginPage/InterviewLogin";
import { LaptopMinimalCheck } from "lucide-react";
import { PRIMARY_COLOR } from "../../constant";
import SearchBarWithDropdown from "./DropdownStates";
import IMG1 from "../../assets/images/img1.jpeg";
import IMG2 from "../../assets/images/img2.jpeg";
import IMG3 from "../../assets/images/img3.jpeg";
import IMG4 from "../../assets/images/img4.jpeg";
import IMG5 from "../../assets/images/img5.jpeg";
import "./CardStyle.css";
const Hompage = () => {
  const [val, setVal] = useState(0);

  const haldleChange = (val) => {
    setVal(val);
  };

  const jobs_cat = [
    {
      id: 1,
      image: IMG1,
    },
    {
      id: 2,
      image: IMG2,
    },
    {
      id: 3,
      image: IMG3,
    },
    {
      id: 4,
      image: IMG4,
    },
    {
      id: 5,
      image: IMG5,
    },
  ];
  return (
    <div>
      <Navbarx />

      {/* <CreateJob /> */}
      {/* <CandidateProfile /> */}
      {/* <Interviewer /> */}

      <div
        style={{
          position: "relative",
          // backgroundImage: `url(${Slider1})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          //backgroundColor: PRIMARY_COLOR,
          backgroundColor: "#b5c7e0",
        }}
        className="h-[70vh] mb-[90vh]  sm:mb-[80vh] lg:mb-[20vh] "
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
          className="w-full top-[12%] md:top-[18%]"
        >
          <p
            className="text-3xl sm:text-5xl"
            style={{
              fontFamily: "Playfair Display,sans-serif",
            }}
          >
            JUBS
          </p>
          <h2 style={{ marginBottom: "10px" }} className="text-lg sm:text-2xl">
            hire/get-hired
          </h2>
        </div>
        <div
          style={{
            position: "absolute",

            color: "white",
            textAlign: "center",
            // backgroundColor: "rgba(0, 0, 0, 0.5)", // for text background transparency

            borderRadius: "10px",
            // width: "80%",
          }}
          className="  top-[25%] md:top-[28%] lg:top-[34%]"
        >
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              borderTopLeftRadius: 10,
              borderTopRightRadius: 10,
              backgroundColor: "white", // Just for visibility
            }}
            className="  max-w-7xl p-4"
          >
            {["Candidates", "Interviewers", "Employers"].map((item, idx) => (
              <div
                key={idx}
                onClick={() => haldleChange(idx)}
                style={{
                  borderRadius: 5,
                  // display: "flex",
                  // flexDirection: "column",
                  alignItems: "center",
                  backgroundColor: val === idx ? PRIMARY_COLOR : "white",
                  padding: "2px 25px",

                  // backgroundColor: val === idx ? "black" : "white",
                  // minWidth: 50, // Set a minimum width for each item to prevent them from collapsing
                }}
              >
                <a
                  href={idx !== 0 ? "/book-interview" : "/book-demo"}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    backgroundColor: "transparent",
                    fontSize: 15,
                    textAlign: "center",
                    fontWeight: "450",
                    color: val === idx ? "white" : "black",

                    //  fontFamily: "sans-serif",
                  }}
                >
                  {item}
                </a>
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            width: "100%",
            background: "rgba(255, 255, 255, 0.1)" /* Semi-transparent white */,
            backdropFilter: "blur(10px)" /* Blur effect */,
            WebkitBackdropFilter: "blur(10px)" /* For Safari support */,
            border: "1px solid rgba(255, 255, 255, 0.3)" /* Optional border */,
            boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
            borderBottomLeftRadius: "10px",
            borderBottomRightRadius: "10px",
            //  padding: "20px" /* Internal padding */,
            color: "#ffffff" /* Text color */,
            // "rgba(100, 89, 101, 0.8)" /* Color #645965 with 50% opacity */,

            //  backgroundColor: "red", // Just for visibility
          }}
          className="  max-w-5xl mx-auto"
        >
          <SearchBarWithDropdown
            //onDataReceived={handleDataReceived}
            style={{ width: "100%", backgroundColor: "black" }}
          />
        </div>
        <div
          style={{
            position: "absolute",

            // "rgba(100, 89, 101, 0.8)" /* Color #645965 with 50% opacity */,

            //  backgroundColor: "red", // Just for visibility
          }}
          className=" top-[70%] lg:top-[64%]  "
        >
          <div className="relative flex-1 flex  items-center justify-center w-[50vw]    lg:flex">
            <div className="relative z-10 w-full  bg-transparent">
              <div className="space-y-3">
                <div className="flex items-center -space-x-3 overflow-hidden bg-transparent">
                  <img
                    alt=""
                    src="https://randomuser.me/api/portraits/women/79.jpg"
                    className="w-30 h-10 rounded-full border-2 border-white"
                  />
                  <img
                    alt=""
                    src="https://api.uifaces.co/our-content/donated/xZ4wg2Xj.jpg"
                    className="w-30 h-10 rounded-full border-2 border-white"
                  />
                  <img
                    alt=""
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-0.3.5&q=80&fm=jpg&crop=faces&fit=crop&h=200&w=200&s=a72ca28288878f8404a795f39642a46f"
                    className="w-30 h-10 rounded-full border-2 border-white"
                  />
                  <img
                    alt=""
                    src="https://randomuser.me/api/portraits/men/86.jpg"
                    className="w-30 h-10 rounded-full border-2 border-white"
                  />

                  <p className="text-sm text-black-400 font-medium translate-x-5 bg-transparent">
                    Trust of 5000+ users
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            top: "80%",

            //bottom: -200,
            // marginBottom: 50,
          }}
          className=" grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto gap-y-10 gap-x-20 px-10"
        >
          <div
            style={{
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
            className="flex  w-full lg:mt-10 bg-white  hover:bg-blue-50 justify-center items-center flex-col  border border-blue-300 border-1"
          >
            <LaptopMinimalCheck />
            {/* <img src={BuyHome} /> */}
            <h2
              style={{
                marginTop: "10px",
                //  fontSize: "30px",
                fontWeight: 600,
                //color:"#9379B8",

                fontFamily: "Playfair Display, sans-serif",
              }}
              className="text-xl md:text-2xl"
            >
              Candidates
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
              Find your ideal job from our extensive listings, tailored to your
              skills and preferences.
            </p>
            <a
              href="/"
              style={{
                fontSize: 14,
                fontFamily: "Poppins, sans-serif",
              }}
              className="text-sm md:text-xl flex items-center mt-10 mb-4 justify-center gap-x-1 py-2 px-4 text-black font-medium rounded-md border-black border-2 md:inline-flex"
            >
              BROWSE JUBS LISTING
            </a>
          </div>

          <div
            style={{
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
            className="flex  w-full bg-white  hover:bg-blue-50  justify-center items-center flex-col   border border-blue-300 border-1"
          >
            <LaptopMinimalCheck />
            {/* <img src={BuyHome} /> */}
            <h2
              style={{
                marginTop: "10px",
                //  fontSize: "30px",
                fontWeight: 600,
                //color:"#9379B8",
                fontFamily: "Playfair Display, sans-serif",
              }}
              className="text-xl md:text-2xl"
            >
              Interviewers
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
              Discover top talent from our extensive candidate pool, tailored to
              your hiring needs.
            </p>
            <a
              href="/"
              style={{
                fontSize: 14,
                fontFamily: "Poppins, sans-serif",
              }}
              className="text-sm md:text-xl flex items-center mt-10 mb-4 justify-center gap-x-1 py-2 px-4 text-black font-medium rounded-md border-black border-2 md:inline-flex"
            >
              OUTSOURCE INTERVIEWERS
            </a>
          </div>

          <div
            style={{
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
            className="flex w-full bg-white  hover:bg-blue-50 lg:mt-10 justify-center items-center flex-col   border border-blue-300 border-1"
          >
            <LaptopMinimalCheck />
            {/* <img src={SellHome} /> */}
            <h2
              style={{
                marginTop: "10px",
                //  fontSize: "30px",
                fontWeight: 600,
                //color:"#9379B8",
                fontFamily: "Playfair Display, sans-serif",
              }}
              className="text-xl md:text-2xl"
            >
              Employers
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
              Post your job openings effortlessly and connect with top talent to
              build your dream team.
            </p>
            <a
              href="/"
              style={{
                fontSize: 14,
                fontFamily: "Poppins, sans-serif",
              }}
              className="text-sm md:text-xl flex items-center mt-10 mb-4 justify-center gap-x-1 py-2 px-4 text-black font-medium rounded-md border-black border-2 md:inline-flex"
            >
              LIST MY JUB
            </a>
          </div>
        </div>
      </div>

      <Jobslider className="hidden lg:block" />
      {/* <SlickList3 /> */}
      <div className="p-4 mt-40 max-w-7xl mx-auto justify-center justify-items-center items-center grid grid-cols-1 md:grid-cols-2 gap-10 lg:grid-cols-3">
        <div className="card">
          <div className="card__wrapper">
            <div className="card___wrapper-acounts">
              <div className="card__score">TRENDING</div>
              <div className="card__acounts"></div>
              <div className="card__acounts"></div>
            </div>
          </div>
          <div className="card__title">Browse Trending JUBS Category</div>
          <div className="card__subtitle">
            Explore popular job categories trending on JUBS to find your perfect
            match
          </div>
          <div className="card__indicator">
            <span className="card__indicator-amount">10K+</span> JUBS
          </div>
          <div className="card__progress">
            <progress max="100" value="40"></progress>
          </div>
        </div>
        {jobs_cat.map((item, index) => (
          <div
            style={{
              borderRadius: 14,
            }}
            className="card bg-black-100"
          >
            <img
              style={{
                borderRadius: 14,
              }}
              src={item.image}
            />
          </div>
        ))}
      </div>

      <Steps3 />

      <Analytics />
      <CollabLogos />
      {/* <Testimonial /> */}
      <Pricing />
      <NewsLetters />
      <AvailableInMobile />
      <FAQs />
      <Footer />
    </div>
  );
};

export default Hompage;
