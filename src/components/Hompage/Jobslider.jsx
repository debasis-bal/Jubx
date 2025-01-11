import React from "react";
import jobsearch from "../../assets/images/role-collection-ot.png";
import { Carousel } from "antd";

import { PRIMARY_COLOR } from "../../constant";
const Jobslider = () => {
  const JobList = [
    {
      name: "java fullstack",
      like: "18k+jobs",
    },
    {
      name: "python full stack",
      like: "18k+jobs",
    },
    {
      name: "java fullstack",
      like: "18k+jobs",
    },
    {
      name: "python full stack",
      like: "18k+jobs",
    },
    {
      name: "java fullstack",
      like: "18k+jobs",
    },
    {
      name: "python full stack",
      like: "18k+jobs",
    },
    {
      name: "java fullstack",
      like: "18k+jobs",
    },

    // {
    //   name: "mern full stack",
    //   like: "18k+jobs",
    // },
    // {
    //   name: "react js",
    //   like: "18k+jobs",
    // },
    // {
    //   name: "HTML",
    //   like: "18k+jobs",
    // },
    // {
    //   name: "CSS",
    //   like: "18k+jobs",
    // },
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
    slidesToShow: 2,
    slidesToScroll: 1,
    nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2, slidesToScroll: 1 } },
      { breakpoint: 600, settings: { slidesToShow: 1, slidesToScroll: 1 } },
    ],
  };
  const onChange = (currentSlide) => {
    console.log(currentSlide);
  };
  const contentStyle = {
    margin: 0,
    height: "60px",
    height: "10px",

    color: "#fff",
    lineHeight: "160px",
    textAlign: "center",
    background: "#364d79",
  };
  return (
    <div className="w-full max-w-7xl mx-auto p-4 relative mt-10">
      <div
        style={{
          backgroundColor: PRIMARY_COLOR,
        }}
        className=" h-auto flex items-start justify-start flex-col p-6 space-y-4"
      >
        <img className="h-[200px] mb-2" src={jobsearch} alt="Job Search" />
        <h1 className="text-2xl font-bold text-white">
          Explore Real Estate Opportunities
        </h1>
        <p className="text-white text-base w-[20vw]">
          Discover endless possibilities in real estate, where opportunities to
          invest, grow wealth, and shape thriving communities await.
        </p>
      </div>

      <div
        style={{
          backgroundColor: "gray",
          boxShadow: "0 4px 10px rgba(233, 241, 238, 0.9)",
        }}
        className=" w-[40vw] h-[450px] bg-black absolute -top-3 right-14 rounded-2xl "
      >
 
         <div
            className="grid grid-cols-2"
           
          >
            {JobList.map((project, index) => (
              <div
                style={{
                  padding: "10px",
                }}
                //onClick={() => HandleClick(project.slug)}
                key={index}
              >
                <div
                  style={{
                    padding: "10px",
                    borderRadius: "10px",
                  }}
                >
                  <h1
                    style={{
                      fontSize: "16px",
                      fontWeight: "bold",
                    }}
                  >
                    {project.name}
                  </h1>
                  <h1>{project.like}</h1>
                </div>
              </div>
            ))}
          </div> 
      </div>
    </div>
  );
};

export default Jobslider;
