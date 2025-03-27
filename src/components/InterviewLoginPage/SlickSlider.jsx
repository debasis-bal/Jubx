import React, { useState, useEffect, useContext } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import { Star } from "lucide-react";
import adminContext from "../../context/AdminContext/AdminContext";
import { BASE_URL, IMAGE_PATH } from "../../constant";

const SlickSlider = (props) => {
  const context = useContext(adminContext);
  const [isExpanded2, setIsExpanded2] = useState(false);

  const { featuredInterviewers, getFeaturedInterviewers } = context;

  useEffect(() => {
    getFeaturedInterviewers();
  }, []);

 

 
  var settings = {
    //dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 5,
    slidesToScroll: 5,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          // dots: true,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          initialSlide: 1,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <div
      className="w-full max-w-7xl mx-auto mt-10 mb-10"
      style={{
        width: "100%",
      }}
    >
      {featuredInterviewers && featuredInterviewers.length > 0 ? (
        <Slider {...settings}>
          {featuredInterviewers.map((interviewer, index) => (
            <div
              style={{
                padding: "5px",
                margin: "0px 10px",
                display: "flex",
                flexDirection: "column",
                //width:"20vw"
              }}
              // onClick={() => HandleClick(project.slug)}
              key={index}
            >
              <div
                style={{
                  marginTop: "20px",
                  marginRight: "10px",
                }}
              >
                <div
                  style={{
                    position: "relative",
                  }}
                >
                  <div
                    style={{
                      height: "auto",
                    }}
                  >
                    {interviewer.image !== "" ? (
                      <img
                        style={{
                          borderRadius: "10px",
                          objectFit: "cover",
                          height: "300px",
                          width: "100%",
                        }}
                        src={
                          IMAGE_PATH +
                          interviewer.image
                        }
                      />
                    ) : null}
                  </div>
                  <div
                    style={{
                      position: "absolute",
                      bottom: "10px",
                      left: "10px",
                      display: "flex",
                      flexDirection: "row",
                      alignItems: "center",
                      gap: "5px",
                      border: "2px solid black",
                      borderRadius: "5px",
                      backgroundColor: "rgba(0, 0, 0, 0.6)",
                      padding: "5px",
                      color: "white",
                    }}
                  >
                    <h1
                      style={{
                        fontSize: "18px",
                        margin: 0,
                      }}
                    >
                      4.8
                    </h1>
                    <Star
                      style={{
                        fontSize: "14px",
                        color: "yellow",
                      }}
                    />
                  </div>
                </div>

                <div>
                  <h1
                    style={{
                      backgroundColor: "transparent",
                      color: "black",
                      marginTop: "2px",
                      fontSize: 16,
                      fontWeight:"bold"
                    }}
                  >
                    {interviewer.name}
                  </h1>
                  <h1
                    style={{
                      color: "black",
                      fontSize: 16,
                    }}
                  >
                    {interviewer.position} 
                  </h1>
                  <h1
                    style={{
                      color: "black",
                      fontSize: 16,
                    }}
                  >
                    {interviewer.company}
                  </h1>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      ) : null}
    </div>
  );
};
export default SlickSlider;
