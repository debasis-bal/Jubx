import React from "react";
import { FileSliders, Filter, UserRoundSearch } from "lucide-react";

const Steps3 = () => {
  return (
    <div>
      <section className="text-gray-600 body-font">
        <div className="container px-5 py-24 mx-auto">
          <div className="text-center mb-20">
            <h1
              style={{
                fontFamily: "Playfair Display,sans-serif",
              }}
              className="sm:text-3xl text-2xl font-medium title-font text-gray-900 mb-4"
            >
              What We Offer
            </h1>
            <p className="text-base leading-relaxed xl:w-2/4 lg:w-3/4 mx-auto text-gray-500s">
              At our organization, we are proud to offer a variety of
              high-quality services to suit your specific needs. From one-on-one
              advice to creative solutions, we aim to support both individuals
              and businesses effectively.
            </p>
            <div className="flex mt-6 justify-center">
              <div className="w-16 h-1 rounded-full bg-indigo-500 inline-flex"></div>
            </div>
          </div>

          <div className="flex flex-wrap sm:-m-4 -mx-4 -mb-10 -mt-4 md:space-y-0 space-y-6">
            <div className="p-4 md:w-1/3 flex flex-col text-center items-center">
              <div className="h-auto w-auto p-6 rounded-full bg-indigo-100 text-indigo-500 mb-5">
                <UserRoundSearch width={35} height={35} />
              </div>
              <div className="flex-grow">
                <h2 className="text-gray-900 text-lg title-font font-medium mb-3">
                  Unlimited Profile Views
                </h2>
                <p className="leading-relaxed text-base">
                  Review endless profiles free-of-cost.Pay only When you want to
                  contact suitable candidates
                </p>
                <a className="mt-3 text-indigo-500 inline-flex items-center">
                  Learn More
                  <svg
                    fill="none"
                    stroke="currentColor"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    className="w-4 h-4 ml-2"
                    viewBox="0 0 24 24"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7"></path>
                  </svg>
                </a>
              </div>
            </div>
            <div className="p-4 md:w-1/3 flex flex-col text-center items-center">
              <div className="h-auto w-auto p-6 rounded-full bg-indigo-100 text-indigo-500 mb-5">
                <FileSliders width={35} height={35} />
              </div>
              <div className="flex-grow">
                <h2 className="text-gray-900 text-lg title-font font-medium mb-3">
                  Auto Generated Resumes
                </h2>
                <p className="leading-relaxed text-base">
                  Effortlessly generate downloadable resumes from JUBS profile
                  for Seamless candidate review.
                </p>
                <a className="mt-3 text-indigo-500 inline-flex items-center">
                  Learn More
                  <svg
                    fill="none"
                    stroke="currentColor"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    className="w-4 h-4 ml-2"
                    viewBox="0 0 24 24"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7"></path>
                  </svg>
                </a>
              </div>
            </div>
            <div className="p-4 md:w-1/3 flex flex-col text-center items-center">
              <div className="h-auto w-auto p-6 rounded-full bg-indigo-100 text-indigo-500 mb-5">
                <Filter width={35} height={35} />
              </div>
              <div className="flex-grow">
                <h2 className="text-gray-900 text-lg title-font font-medium mb-3">
                  Precision Filtering
                </h2>
                <p className="leading-relaxed text-base">
                  Use 22+ Advanced Filters to fine-tune and very good candidate
                  Searches.
                </p>
                <a className="mt-3 text-indigo-500 inline-flex items-center">
                  Learn More
                  <svg
                    fill="none"
                    stroke="currentColor"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    className="w-4 h-4 ml-2"
                    viewBox="0 0 24 24"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7"></path>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Steps3;
