import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Men1 from "../../assets/images/interviewImg.jpeg";
import Men2 from "../../assets/images/men2.jpg"
import Men3 from "../../assets/images/men3.jpg"
import Men4 from "../../assets/images/men4.jpg"
import Women1 from "../../assets/images/women1.jpg"
import { Star } from "lucide-react";

const SlickSlider = (props) => {
  const DetailList = [
    {
      cover_image: Men1,
      Name: "Rahul Swain",
      Rating: "4.5",
      Company: "Paytm",
      Role: "Senior Software Engineer",
    },
    {
      cover_image: Men2,
      Name: "Kajal Kaushik",
      Rating: "4.70",
      Company: "Infosys",
      Role: "Senior Software Engineer",
    },
    {
      cover_image: Men3,
      Name: "Sumit Nayak",
      Rating: "4.2",
      Company: "Accenture",
      Role: "Front-end Developer",
    },
    {
      cover_image: Women1,
      Name: "Riya Nayak",
      Rating: "4.0",
      Company: "TCS",
      Role: "Senior Software Engineer",
    },
    {
      cover_image: Men4,
      Name: "Amresh Parida",
      Rating: "4.6",
      Company: "Infosys",
      Role: "Senior Software Engineer",
    },
    {
      cover_image: Men2,
      Name: "Sarbeswor Das",
      Rating: "3.5",
      Company: "Wipro",
      Role: "Junior Software Engineer",
    },
  
  ];

  const detailList = props.listData;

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
      <Slider {...settings}>
        {DetailList.map((project, index) => (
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
                  <img
                    style={{
                      borderRadius: "10px",
                      objectFit: "cover",
                      height: "300px",
                      width: "100%",
                    }}
                    src={project.cover_image}
                  />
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
                    {project.Rating}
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
                  }}
                >
                  {project.Name}
                </h1>
                <h1
                  style={{
                    color: "black",
                    fontSize: 16,
                  }}
                >
                  {project.Company},{project.Role}
                </h1>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};
export default SlickSlider;
