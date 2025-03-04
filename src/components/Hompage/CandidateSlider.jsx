import React, { useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import kiran from "../../assets/images/kiran.png";
import { PRIMARY_COLOR, SECONDARY_COLOR } from "../../constant";
import MeetImg from "../../assets/images/eventsSwiperLeft-ot.png";
const CandidateSlider = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const ImageList = [
    {
      cover_image: kiran,
      name: "Debasis Das",
      company: "TCS",
      role: "Sales Manager",
      YOE: "2Year",
    },
    {
      cover_image: kiran,
      name: "Kiran Nayak",
      company: "TCS",
      role: "Sales Executive",
      YOE: "2.5Year",
    },
    {
      cover_image: kiran,
      name: "Rajesh Lenka",
      company: "TCS",
      role: "Team Leader Sales",
      YOE: "3Year",
    },
    {
      cover_image: kiran,
      name: "Kishor Parida",
      company: "TCS",
      role: "Sr Sales manager",
      YOE: "2Year",
    },
    {
      cover_image: kiran,
      name: "Sidhartha",
      company: "TCS",
      role: "Team leader",
      YOE: "1Year",
    },
    {
      cover_image: kiran,
      name: "Viswajeet Rout",
      company: "TCS",
      role: "Executive CRM",
      YOE: "3Year",
    },
    {
      cover_image: kiran,
      name: "Anshuman jena",
      company: "TCS",
      role: "Channel Sales Head",
      YOE: "3Year",
    },
  ];

  function SampleNextArrow(props) {
    const { className, style, onClick } = props;
    return (
      <div
        className={className}
        style={{
          ...style,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          borderRadius: 15,
          width: 60,
          height: 40,
          zIndex: 2,
        }}
        onClick={onClick}
      />
    );
  }

  function SamplePrevArrow(props) {
    const { className, style, onClick } = props;
    return (
      <div
        className={className}
        style={{
          ...style,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          borderRadius: 15,
          width: 60,
          height: 40,
          zIndex: 2,
        }}
        onClick={onClick}
      />
    );
  }

  const settings = {
    infinite: false,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2, slidesToScroll: 1 } },
      { breakpoint: 768, settings: { slidesToShow: 2, slidesToScroll: 1 } },
      { breakpoint: 600, settings: { slidesToShow: 1, slidesToScroll: 1 } },
    ],
  };

  return (
    <div>
      <div className="w-full max-w-7xl mx-auto flex flex-col items-center text-center mb-6 px-[5vw]">
  <h1
    className="text-4xl font-semibold pb-3"
    style={{ fontFamily: "Playfair Display, sans-serif" }}
  >
    Discover Top Talent Candidates for Your Business
  </h1>
  <p className="text-lg text-gray-500 max-w-2xl">
    Hiring the right talent drives business growth and success. An effective recruitment process ensures companies find skilled professionals who enhance productivity and innovation.
  </p>
</div>

      <div className="flex flex-col lg:flex-row justify-center items-center gap-4 bg-[#E3EFF9] p-5 lg:p-10 min-h-[50vh]">
        <div className="hidden lg:flex flex-col justify-center w-[20%] rounded-lg">
          <div className="max-w-sm p-4 bg-[#1848A0] rounded-lg shadow-lg h-[45vh] flex flex-col items-center">
            <img
              className="h-[150px] w-[255px] object-contain rounded-md"
              src={MeetImg}
              alt="Meet Our Expert"
            />

            <h5 className="text-white text-sm xl:text-md  font-bold mt-4 text-center">
              Find the Right Talent with Ease
            </h5>

            <p className="text-white text-xs xl:text-sm text-center mt-2">
              Hiring the right candidates is essential for business success. A
              strong recruitment process helps connect companies with skilled
              professionals, ensuring growth, efficiency, and long-term success.
            </p>

            <a
              href="#"
              className="mt-4 inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300"
            >
              View Jobs
              <svg
                className="w-4 h-4 ml-2 rtl:rotate-180"
                fill="none"
                viewBox="0 0 14 10"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M1 5h12m0 0L9 1m4 4L9 9"
                />
              </svg>
            </a>
          </div>
        </div>

        <div className="w-full lg:w-[80%]">
          <Slider {...settings}>
            {ImageList.map((project, index) => (
              <div
                key={index}
                className="flex items-center justify-center p-5 "
              >
                <div className="w-full max-w-md h-auto   px-6 pt-6 pb-4 text-gray-800 bg-white rounded-lg shadow-lg dark:bg-gray-800 dark:text-gray-50">
                  <div className="flex gap-6">
                    <img
                      className="h-[90px] w-[90px] object-cover rounded-md"
                      src={project.cover_image}
                      alt="Project"
                    />
                    <div>
                      <h3 className="text-2xl font-semibold text-gray-800">
                        {project.name}
                      </h3>
                      <h3 className="text-lg text-gray-600">{project.role}</h3>
                      <h3 className="text-md text-gray-500">
                        {project.company}
                      </h3>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 mt-5">
                    <span className="text-xs p-1 px-3 rounded-md border border-gray-400 text-red-600">
                      Full time
                    </span>
                    <span className="text-xs p-1 px-3 rounded-md border border-gray-400 text-red-600">
                      Part time
                    </span>
                    <span className="text-xs p-1 px-3 rounded-md border border-gray-400 text-red-600">
                      4 Years
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 mt-5">
                    <span className="text-xs p-1 px-2 rounded-md border border-gray-400 text-red-600">
                      WFH
                    </span>
                    <span className="text-xs p-1 px-2 rounded-md border border-gray-400 text-red-600">
                      WFO
                    </span>
                    <span className="text-xs p-1 px-3 rounded-md border border-gray-400 text-red-600">
                      Hybrid
                    </span>
                  </div>

                  <div className=" mt-10 flex flex-row justify-between gap-4">
                    <button className="bg-green-600 text-white font-medium rounded-lg text-sm px-5 py-2 transition hover:bg-green-700 focus:ring-4 focus:ring-green-300">
                      Book Interview
                    </button>

                    <button className="text-green-600 border border-green-600 font-medium rounded-lg text-sm px-5 py-2 transition hover:bg-green-600 hover:text-white focus:ring-4 focus:ring-green-300">
                      View Profile
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </div>
  );
};

export default CandidateSlider;
