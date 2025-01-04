import React, { useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import kiran from "../../assets/images/kiran.jpg";
import { PRIMARY_COLOR } from "../../constant";

const SlickList3 = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const ImageList = [
    { cover_image: kiran },
    { cover_image: kiran },
    { cover_image: kiran },
    { cover_image: kiran },
    { cover_image: kiran },
    { cover_image: kiran },
    { cover_image: kiran },
    { cover_image: kiran },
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
      }}
    >
      <div
        className="hidden lg:flex flex-col justify-center "
        style={{
          width: "20%",
          height: "400px",
          backgroundSize: "cover",
          backgroundPosition: "center",
          borderRadius: "10px",

          color: "white",
        }}
      >
        <div className="max-w-sm p-6 bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700 h-[400px]">
          <a href="#">
            <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
              Meet Our Industry-Expert
            </h5>
          </a>
          <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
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
          height: "400px",
          overflow: "hidden",
          backgroundColor: "white",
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

            <div class="flex items-center justify-center px-5 py-5 h-[400px] bg-black">
              <div class="w-full max-w-xl px-5 pt-5 pb-10 mx-auto text-gray-800 bg-white rounded-lg shadow-lg dark:bg-gray-800 dark:text-gray-50 m-10">
                <div class="w-full pt-1 pb-5 mx-auto -mt-16 flex justify-start">
                  <a href="#" class="relative block">
                    <img
                      alt="profile"
                      src={kiran}
                      class="object-cover h-15 w-60 rounded-lg"
                    />
                  </a>
                </div>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "row",
                  }}
                >
                  <h1
                    style={{
                      fontSize: "26px",
                      fontWeight: "bold",
                    }}
                  >
                    Debais Bal
                  </h1>
                </div>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    marginTop: "10px",
                    gap: "10px",
                  }}
                >
                  <h1
                    style={{
                      fontSize: "18px",
                    }}
                  >
                    Role:
                  </h1>
                  <h1
                    style={{
                      fontSize: "18px",
                    }}
                  >
                    Sales Manager
                  </h1>
                </div>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    marginTop: "10px",
                    gap: "10px",
                  }}
                >
                  <h1
                    style={{
                      fontSize: "18px",
                    }}
                  >
                    YOE:
                  </h1>
                  <h1
                    style={{
                      fontSize: "18px",
                    }}
                  >
                    2 year
                  </h1>
                </div>

                <div
                  style={{
                    marginTop: "40px",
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
                    class="text-white  hover:bg-green-800 focus:outline-none focus:ring-4 focus:ring-green-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2 dark:bg-green-600 dark:hover:bg-green-700 dark:focus:ring-green-800"
                  >
                    Book Interview
                  </button>

                  <button
                    type="button"
                    class="text-PRIMARY_COLOR hover:text-PRIMARY_COLOR border border-PRIMARY_COLOR focus:ring-4 focus:outline-none focus:ring-green-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2 dark:border-green-500 dark:text-green-500 dark:hover:text-white dark:hover:bg-PRIMARY_COLOR dark:focus:ring-green-800"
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
