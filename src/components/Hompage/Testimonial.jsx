import React, { useState } from "react";
import kiran from "../../assets/images/kiran.png";
import video1 from "../../assets/videos/video1.mp4";

const Testimonial = () => {
  const [visibleIndex, setVisibleIndex] = useState(0);

  const status = [
    {
      cover_image: kiran,
      Name: "Kiran ms gowda",
      designation: "Sr Sales manager",
    },
    {
      cover_image: kiran,
      Name: "Sidhartha",
      designation: "Team Leader",
    },
    {
      cover_image: kiran,
      Name: "Debasis Bal",
      designation: "MERN Stack Developer",
    },
  ];

  const handleImageClick = (index) => {
    setVisibleIndex(index);
  };

  return (
    <div className="w-full max-w-7xl mx-auto flex flex-col md:flex-row gap-4 mt-10 mb-10">
      <div
        style={{
          display: "flex",
          flex: 1.5,
          height: "430px",
        }}
      >
        <video
          className="w-full max-w-4xl shadow-lg"
          style={{
            borderTopRightRadius: "250px",
            borderBottomRightRadius: "250px",
          }}
          controls
          autoPlay
          loop
          muted
          src={video1}
        ></video>
      </div>

      <div
        style={{
          display: "flex",
          flex: 1,
          justifyContent: "start",
          padding: "10px",
          flexDirection: "column",
          paddingTop: "60px",
          fontFamily: "Poppins, sans-serif",
        }}
      >
        <h1 style={{ fontSize: "34px" }}>JUBS is Reliable, Fast and Helpful</h1>
        <p style={{ fontSize: "20px" }}>We didn't say it. Our customers did.</p>

        <div className="flex space-x-4 pt-5">
          {status.map((project, index) => (
            <div
              className="flex flex-col items-center cursor-pointer"
              key={index}
              onClick={() => handleImageClick(index)}
            >
              <img
                className="w-16 h-16 rounded-full ring-2 ring-offset-4 dark:bg-gray-500 dark:ring-violet-600 dark:ring-offset-gray-100 object-cover"
                src={project.cover_image}
                alt={`Cover for ${project.Name}`}
              />
            </div>
          ))}
        </div>

        {visibleIndex !== null && (
          <div className="mt-4">
            <h2 className="text-2xl font-semibold">
              {status[visibleIndex].Name}
            </h2>
            <p className="text-lg text-gray-500">
              {status[visibleIndex].designation}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Testimonial;
