import React, { useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import kiran from "../../assets/images/kiran.png";
import { PRIMARY_COLOR, SECONDARY_COLOR } from "../../constant";
import MeetImg from "../../assets/images/eventsSwiperLeft-ot.png";
const SlickList3 = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const ImageList = [
    {
      cover_image: kiran,
      name: "Debasis Bal",
      company:"TCS",
      role: "Sales Manager",
      YOE: "2Year",
    },
    {
      cover_image: kiran,
      name: "Kiran Nayak",
      company:"TCS",
      role: "Sales Executive",
      YOE: "2.5Year",
    },
    {
      cover_image: kiran,
      name: "Rajesh Lenka",
      company:"TCS",
      role: "Team Leader Sales",
      YOE: "3Year",
    },
    {
      cover_image: kiran,
      name: "Kishor Parida",
      company:"TCS",
      role: "Sr Sales manager",
      YOE: "2Year",
    },
    {
      cover_image: kiran,
      name: "Sidhartha",
      company:"TCS",
      role: "Team leader",
      YOE: "1Year",
    },
    {
      cover_image: kiran,
      name: "Viswajeet Rout",
      company:"TCS",
      role: "Executive CRM",
      YOE: "3Year",
    },
    {
      cover_image: kiran,
      name: "Anshuman jena",
      company:"TCS",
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
          backgroundColor: "grey",
          borderRadius: 15,
          width: 70,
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
          backgroundColor: "grey",
          borderRadius: 15,
          width: 70,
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
    slidesToShow: 4,
    slidesToScroll: 1,
    nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2, slidesToScroll: 1 } },
      { breakpoint: 600, settings: { slidesToShow: 1, slidesToScroll: 1 } },
    ],
  };

  return (
    <div
      style={{
        padding: "15px",
        display: "flex",
        flexDirection: "row",
        justifyContent: "center",
        marginTop: 50,
        gap: "10px",
        backgroundColor: "#E3EFF9",
        height: "60vh",
        alignItems: "center",
      }}
    >
      <div
        className="hidden lg:flex flex-col justify-center "
        style={{
          width: "20%",
          backgroundSize: "cover",
          backgroundPosition: "center",
          borderRadius: "10px",
        }}
      >
        <div
          style={{
             backgroundColor: "#1848A0",
            //  backgroundColor: "#eaf8f4",
            // backgroundColor:"#4a98bf",
            
          }}
          className="max-w-sm p-6 bg-white border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700 h-[59vh]"
        >
          <img
            style={{
              height: "250px",
              width: "255px",
              objectFit: "cover",
            }}
            src={MeetImg}
            alt=""
          />
          <a href="#">
            <h5
              style={{
                color: "white",
              }}
              className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white"
            >
              Meet Our Industry-Expert
            </h5>
          </a>
          <p
            style={{
              color: "white",
            }}
            className="mb-3 font-normal text-gray-700 dark:text-gray-400"
          >
            Outsourcing has dramatically reshaped the global job market,
            offering new opportunities for professionals and changing the way
            careers evolve.
          </p>
          <a
            href="#"
            className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
          >
            View Jobs
            <svg
              className="rtl:rotate-180 w-3.5 h-3.5 ms-2"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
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

      <div
        style={{
          height: "auto",
          overflow: "hidden",
        }}
        className="w-full lg:w-[80%]"
      >
        <Slider {...settings}>
          {ImageList.map((project, index) => (
            // <div
            //   key={index}
            //   style={{
            //     border: "1px solid #fff",
            //     borderRadius: "8px",
            //     backgroundColor: "black",
            //     width: "100%",
            //     height: 400,

            //     cursor: "pointer",
            //   }}
            //   onMouseEnter={() =>
            //     hoveredIndex !== index
            //       ? setHoveredIndex(index)
            //       : setHoveredIndex(null)
            //   }
            //   onMouseLeave={() => setHoveredIndex(null)}
            // >
            //   <div className="m-1 h-[400px]">
            //     <div>
            //       <img
            //         style={{
            //           height: "50px",
            //           width: "50px",
            //         }}
            //         src={kiran}
            //         alt=""
            //       />
            //     </div>
            //     <div className="max-w-sm p-6 bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700 h-[400px]">
            //       <a href="#">
            //         <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
            //           Noteworthy technology acquisitions 2021
            //         </h5>
            //       </a>
            //       <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
            //         Here are the biggest enterprise technology acquisitions of
            //         2021 so far, in reverse chronological order.
            //       </p>
            //       <a
            //         href="#"
            //         className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800 "
            //       >
            //         Read more
            //         <svg
            //           className="rtl:rotate-180 w-3.5 h-3.5 ms-2"
            //           aria-hidden="true"
            //           xmlns="http://www.w3.org/2000/svg"
            //           fill="none"
            //           viewBox="0 0 14 10"
            //         >
            //           <path
            //             stroke="currentColor"
            //             strokeLinecap="round"
            //             strokeLinejoin="round"
            //             strokeWidth="2"
            //             d="M1 5h12m0 0L9 1m4 4L9 9"
            //           />
            //         </svg>
            //       </a>
            //     </div>
            //   </div>
            // </div>
            <div
              style={{
                backgroundColor:"#eaf8f4"

              }}
              className=" border flex items-center justify-center p-5 h-[410px]"
            >
              <div
                className="w-full max-w-xl px-5 pt-5 mx-auto text-gray-800 bg-white rounded-lg shadow-lg dark:bg-gray-800 dark:text-gray-50 m-10"
              >
                <div className="w-full pt-1 pb-5 mx-auto -mt-16 flex justify-start">
                  <a href="#" className="relative block">
                    <img
                      alt="profile"
                      src={project.cover_image}
                      className="object-cover h-28 w-28 rounded-lg"
                    />
                  </a>
                </div>

                <div style={{ display: "flex", flexDirection: "row" }}>
                  <h1 style={{ fontSize: "26px", fontWeight: "bold" }}>
                    {project.name}
                  </h1>
                </div>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    marginTop: "5px",
                    gap: "10px",
                  }}
                >
                  <h1 style={{ fontSize: "16px" }}>{project.company}</h1>
                </div>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    marginTop: "5px",
                    gap: "10px",
                  }}
                >
                  <h1 style={{ fontSize: "16px" }}>{project.role}</h1>
                </div>

                <div style={{ display: "flex", marginTop: "5px", gap: "10px" }}>
                  <h1 style={{ fontSize: "16px" }}>{project.YOE}</h1>
                </div>

                <div className="flex flex-wrap items-center gap-4 mt-5">
                  <span
                    style={{
                      color: PRIMARY_COLOR,
                      border: "1px solid gray",
                    }}
                    className="text-xs p-1 rounded-md text-red-600"
                  >
                    Full time
                  </span>
                </div>

                <div
                  style={{
                    marginTop: "20px",
                    gap: "10px",
                    display: "flex",
                    flexDirection: "row",
                    justifyContent: "space-between",
                  }}
                >
                  <button
                    style={{
                      backgroundColor: PRIMARY_COLOR,
                    }}
                    type="button"
                    className="text-white hover:bg-green-800 focus:outline-none focus:ring-4 focus:ring-green-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2 dark:bg-green-600 dark:hover:bg-green-700 dark:focus:ring-green-800"
                  >
                    Book Interview
                  </button>

                  <button
                    type="button"
                    className="text-PRIMARY_COLOR hover:text-PRIMARY_COLOR border border-PRIMARY_COLOR focus:ring-4 focus:outline-none focus:ring-green-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2 dark:border-green-500 dark:text-green-500 dark:hover:text-white dark:hover:bg-PRIMARY_COLOR dark:focus:ring-green-800"
                  >
                    View Profile
                  </button>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default SlickList3;
