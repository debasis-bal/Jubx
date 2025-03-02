import React from "react";

const ContentDetails = () => {
  return (
    <div>
      <div className="px-4 py-16 mx-auto sm:max-w-xl md:max-w-full lg:max-w-screen-xl md:px-24 lg:px-8 lg:py-20">
        <div className="max-w-xl mb-10 md:mx-auto sm:text-center lg:max-w-2xl md:mb-12">
          <h2 className="max-w-lg mb-6 font-sans text-3xl font-bold leading-none tracking-tight text-gray-900 sm:text-4xl md:mx-auto">
            <span className="relative inline-block">
              <svg
                viewBox="0 0 52 24"
                fill="currentColor"
                className="absolute top-0 left-0 z-0 hidden w-32 -mt-8 -ml-20 text-blue-gray-100 lg:w-32 lg:-ml-28 lg:-mt-10 sm:block"
              >
                <rect
                  fill="url(#3071a3ad-db4a-4cbe-ac9a-47850b69e4b7)"
                  width="52"
                  height="24"
                />
              </svg>
            </span>{" "}
            Why JUBS Interview
          </h2>
          <p className="text-base text-gray-700 md:text-lg">
            Sed ut perspiciatis unde omnis iste natus error sit voluptatem
            accusantium doloremque rem aperiam, eaque ipsa quae.
          </p>
        </div>
        <div className="grid max-w-screen-lg gap-8 lg:grid-cols-2 sm:mx-auto">
          {/* Left Section */}
          <div className="flex flex-col justify-center">
            {[
              {
                title: "Skyrocket your earnings",
                description:
                  "Become an interview engineer and boost your income. The more you interview, the more you earn.",
              },
              {
                title: "Set your own hours",
                description:
                  "Choose when and where you want to conduct interviews. Whether you're at home, in a cafe, or traveling the world.",
              },
              {
                title: "Become an industry influencer",
                description:
                  "As an interview engineer, you're at the forefront of the tech hiring landscape. Shape the future of aspiring tech professionals with your insights and evaluations.",
              },
            ].map((item, index) => (
              <div className="flex" key={index}>
                <div className="mr-4">
                  <div className="flex items-center justify-center w-50 h-50 mb-3 rounded-full bg-indigo-50">
                    <svg
                      className="text-deep-purple-accent-400"
                      stroke="currentColor"
                      viewBox="0 0 52 52"
                    >
                      <polygon
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fill="none"
                        points="29 13 14 29 25 29 23 39 38 23 27 23"
                      />
                    </svg>
                  </div>
                </div>
                <div>
                  <h6 className="mb-2 font-semibold leading-5">{item.title}</h6>
                  <p className="text-sm text-gray-900">{item.description}</p>
                  <hr className="w-full my-6 border-gray-300" />
                </div>
              </div>
            ))}
          </div>
          {/* Right Section */}
          <div className="grid grid-cols-2 gap-5">
            <img
              className="object-cover w-full h-56 col-span-2 rounded shadow-lg"
              src="https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&amp;cs=tinysrgb&amp;dpr=2&amp;h=750&amp;w=1260"
              alt="Main Image"
            />
            <img
              className="object-cover w-full h-48 rounded shadow-lg"
              src="https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&amp;cs=tinysrgb&amp;dpr=2&amp;h=750&amp;w=1260"
              alt="Second Image"
            />
            <img
              className="object-cover w-full h-48 rounded shadow-lg"
              src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&amp;cs=tinysrgb&amp;dpr=2&amp;h=750&amp;w=1260"
              alt="Third Image"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContentDetails;
