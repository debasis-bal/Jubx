
import React, { useState } from "react";
import * as Tabs from "@radix-ui/react-tabs";
import Card from "./Card"
import InterviewerInfo from "./InterviewerInfo";
import OtherDetails from "./OtherDetails";
 
// const { Dragger } = Upload;
const InterviewerDetails = () => {
  const [activeTab, setActivetab] = useState("Personal Details");
  const tabItems = [
    "Interviewer Details",
    "Jubs",
    "Bookmark",
    "Other Details",
  ];

  const handleTabClick = (name) => {
    setActivetab(name);
  };
  return (
    <div className="max-w-7xl mx-auto my-10 p-6">
      <Card />
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          backgroundColor: "white",
          alignItems: "center",
          paddingRight: 20,
        }}
        className="sticky top-28 z-30 sm:w-[70vw]"
      >
        <Tabs.Root
          defaultValue="Personal Details"
          className="px-4 md:px-8  py-4"
        >
          <Tabs.List className="w-full flex flex-wrap items-start gap-x-3 overflow-x-auto text-sm sticky top-16   z-30   justify-start ">
            {tabItems.map((item, idx) => (
              <Tabs.Trigger
                key={idx}
                className="group outline-none py-1.5 border-b-2 border-transparent text-gray-500 data-[state=active]:border-blue-600 data-[state=active]:text-blue-600"
                value={item}
                onClick={() => handleTabClick(item)}
              >
                <div className="py-1.5 px-3 rounded-lg duration-150 group-hover:text-indigo-600 group-hover:bg-gray-50 group-active:bg-gray-100 font-medium">
                  {item}
                </div>
              </Tabs.Trigger>
            ))}
          </Tabs.List>
        </Tabs.Root>

        {/* <a
          href="/contact"
          className="hidden sm:flex my-4 items-center justify-center gap-x-1 mx-0 sm:mx-8  py-2 px-4 text-white font-medium bg-gray-800 hover:bg-gray-700 active:bg-gray-900 border-2 border-black  rounded-md md:inline-flex"
        >
          Book a site visit
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
            className="w-5 h-5"
          >
            <path
              fillRule="evenodd"
              d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z"
              clipRule="evenodd"
            />
          </svg>
        </a> */}
      </div>
      {activeTab === "Company Details" ? (
       <InterviewerInfo />
      ) : activeTab === "Academics" ? null : activeTab ===
        "Experiences" ? null : null}

      {activeTab === "Other Details" ? (
        <div>
          <OtherDetails />
        </div>
      ) : activeTab === "Academics" ? null : activeTab ===
        "Experiences" ? null : null}
    </div>
  );
};

export default InterviewerDetails;
