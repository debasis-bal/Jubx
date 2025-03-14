"use client";
import React, { useState, useEffect, useContext } from "react";
import jubsContext from "../../context/JUBSContext/JUBSContext";
import companylogo from "../../assets/images/Sobha.png";
import { PRIMARY_COLOR } from "../../constant";
import { useNavigate } from "react-router-dom";
import Banner from "../../assets/images/banner_.8f9da40726d26082b3d3.png";
import BgBanner from "../../assets/images/background_banner.png";

import { SegmentedControl } from "../ui/segmented-control";
import { Provider } from "../ui/provider";

import {
  BriefcaseBusiness,
  Filter,
  Save,
  Hotel,
  LaptopMinimalCheck,
  MapPin,
  TicketPercent,
} from "lucide-react";
import RangeSlider from "./Slider";
import Demo from "./workmodechip";
import WorkModeType from "./WorkModeType";
import WorkShiftType from "./WorkShiftType";
import JobCategory from "./JobCategory";
import SearchBarWithDropdown from "./SearchDropdown";

import { FaBriefcase, FaMapMarkerAlt, FaRegSave } from "react-icons/fa";
import { MdAttachMoney } from "react-icons/md";
import { IoDocumentTextOutline } from "react-icons/io5";
import { IoChevronUpOutline, IoChevronDownOutline } from "react-icons/io5";

const CandidateCard = () => {
  const [target, setTarget] = useState(false);
  const [isChecked, setIsChecked] = useState(false);
  const [showMore, setShowMore] = useState(false);
  const context = useContext(jubsContext);
  const [isOpen, setIsOpen] = useState(true);

  const { getAllJOBS, jobsx, getById } = context;

  const handleCheckboxChange = (event) => {
    setIsChecked(target.checked);
  };

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const toggleDrawer = () => {
    setIsDrawerOpen(!isDrawerOpen);
  };

  useEffect(() => {
    // if (localStorage.getItem("token")) {
    getAllJOBS({ page: 1 });
    // getById();
    // } else {
    // }

    // eslint-disable-next-line
  }, []);

  let navigate = useNavigate();

  const JobDetails = async (id) => {
    // if (
    //   propertyx &&
    //   propertyx.aminities &&
    //   propertyx.aminities.aminities.length > 0
    // ) {
    //   await getAssetAmenities({ ids: propertyx.aminities.aminities });
    // }
    window.open(`/job_details/${id}`, "_blank");
  };

  // const [value, setValue] = useState("React");

  const [data, setData] = useState({
    mid: 13,
    job_title: "",
    category: "",

    jd: "",
    benifits: "",

    min_pay: 0,
    max_pay: 0,

    skills: JSON.stringify({}),
    official_notification: JSON.stringify({}),

    emp_type: "",
    work_mode: "",

    experience_level: "",
    years_of_experience: 0,

    city: "",
    state: "",
    country: "",
    address: "",
    latitude: 0.0,
    longitude: 0.0,
    applicants: "{}",
  });

  const handleData = (key, value) => {
    setData((prevItem) => ({
      ...prevItem,
      [key]: value,
    }));
  };

  const locations = [
    { name: "Bengaluru", count: 11160 },
    { name: "Odisha", count: 7181 },
    { name: "Hyderabad", count: 5334 },
    { name: "Kolkata", count: 5243 },
  ];

  return (
    <div>
      <div className="bg-white w-full max-w-7xl mx-auto p-4">
        <div
          style={{
            height: "19vh",
            backgroundImage: `url(${BgBanner})`,
            display: "flex",
            objectFit: "cover",
            borderRadius: 10,

            justifyContent: "space-between",
            alignItems: "center",

            // backgroundColor:"black",
          }}
        >
          <img
            src={Banner}
            alt="Bannerd"
            style={{
              objectFit: "cover",
              paddingLeft: 15,
            }}
            className="hidden md:flex  h-[25vh] "
          />
          <div
            className="px-4   w-[100%] flex-col justify-center items-center"
            // className="w-[100%] flex justify-center items-center"
          >
            <div className="flex px-0  justify-center items-center lg:justify-end lg:items-end flex-row ">
              <h1 className="text-sm   lg:text-xl font-bold  text-white">
                Explore
              </h1>
              <h1 className="text-sm   lg:text-xl mx-2 font-bold  text-white">
                Limitless Job
              </h1>
              <h1 className="text-sm lg:text-xl font-bold  text-white">
                Opportunities Today!
              </h1>
            </div>

            <div className="flex flex-col  justify-center items-center lg:justify-end lg:items-end">
              {/* <h1 style={{ color: "white" }} className="text-md mt-2 text-end">
                +91 8884769695
              </h1> */}

              <h1
                href="/contact"
                style={{ color: "white", textDecorationColor: "white" }}
                className="text-sm underline text-end"
              >
                https://jubs.in
              </h1>
            </div>
          </div>
        </div>
      </div>
      <div
        style={{
          maxHeight: "auto",
        }}
        className=" w-full max-w-5xl mx-auto mb-10  "
      >
        <div>
          <SearchBarWithDropdown />
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "start",
          }}
          className="mt-5 mb-5  text-md lg:text-md text-gray-700"
        >
          <h1>5000+ Entry-Level / Experience Job Openings</h1>
        </div>

        <div className="flex flex-col md:flex-row gap-[10px]  ">
          <div className="sticky top-0 absolute z-20">
            <button className="block md:hidden p-2" onClick={toggleDrawer}>
              <div
                style={{
                  display: "flex",
                  flexDirection: "row",
                  border: `1px solid ${PRIMARY_COLOR}`,
                  padding: "10px 20px",
                  borderRadius: "10px",
                  gap: "5px",
                  backgroundColor: PRIMARY_COLOR,
                  color: "white",
                }}
              >
                <Filter />
                <h1>All filters</h1>
              </div>
            </button>

            <div
              className={`fixed  inset-0 bg-gray-800 bg-opacity-50 z-50 ${
                isDrawerOpen ? "block" : "hidden"
              } md:hidden`}
              onClick={toggleDrawer}
            ></div>
            <div
              className={`fixed top-0 left-0 w-[60vw] h-full bg-[#eaf8f4] p-4 z-50 md:hidden ${
                isDrawerOpen ? "block" : "hidden"
              }`}
            >
              <div className="flex justify-between items-center mb-4">
                <h1 className="font-bold">Filters</h1>
                <button onClick={toggleDrawer} className="text-xl">
                  X
                </button>
              </div>

              <div className="mb-4 bg-white p-4 rounded-lg">
                <div className="flex justify-between items-center">
                  <a href="#" className="font-bold text-sm">
                    Work Mode
                  </a>
                </div>
                <Provider>
                  <SegmentedControl
                    value={data.work_mode}
                    onValueChange={(e) => handleData("work_mode", e.value)}
                    // onValueChange={(e) => setValue(e.value)}
                    items={["WFH", "WFO", "WFF"]}
                  />
                </Provider>
              </div>

              <div className="mb-4 bg-white p-4 rounded-lg">
                <div className="flex justify-between items-center">
                  <a href="#" className="font-bold text-sm">
                    Work Type
                  </a>
                </div>
                <Provider>
                  <SegmentedControl
                    value={data.emp_type}
                    onValueChange={(e) => handleData("emp_type", e.value)}
                    items={["Full Time", "Part Time"]}
                  />
                </Provider>{" "}
              </div>

              {/* <div className="mb-4 bg-white p-4 rounded-lg">
                <div className="flex justify-between items-center">
                  <a href="#" className="font-bold text-sm">
                    Work Shift
                  </a>
                </div>
                <Provider>
                  <SegmentedControl
                    value={value}
                    onValueChange={(e) => setValue(e.value)}
                    items={["Day Shift", "Night Shift"]}
                  />
                </Provider>{" "}
              </div> */}

              <div className="mb-4 bg-white p-4 rounded-lg">
                <div className="flex justify-between items-center">
                  <a href="#" className="font-bold text-sm">
                    Job Category
                  </a>
                </div>
                <Provider>
                  <SegmentedControl
                    value={data.category}
                    onValueChange={(e) => handleData("category", e.value)}
                    items={["Sales", "Digital Marketing"]}
                  />
                </Provider>{" "}
              </div>

              <div className="mb-2 p-2 rounded-lg border-b">
                    <div className="flex justify-between items-center">
                      <div className="font-bold text-sm p-2">Location</div>
                      <button onClick={() => setIsOpen(!isOpen)}>
                        {isOpen ? (
                          <IoChevronUpOutline />
                        ) : (
                          <IoChevronDownOutline />
                        )}
                      </button>
                    </div>
                    <div className="w-full p-4 rounded-md ">
                      {/* Location List */}
                      {isOpen && (
                        <div className=" space-y-1">
                          {locations.map((loc, index) => (
                            <label
                              key={index}
                              className="flex items-center space-x-2 text-gray-700 text-sm"
                            >
                              <input
                                type="checkbox"
                                className="w-15 h-4 rounded-full border-gray-400 focus:ring-2 focus:ring-blue-500"
                              />

                              <span>{loc.name} </span>
                            </label>
                          ))}
                        </div>
                      )}

                      {/* View More */}
                      {/* <div className="mt-3">
                      <button className="text-blue-600 text-sm font-medium hover:underline">
                        View More
                      </button>
                    </div> */}
                    </div>
                  </div>

              <div className="bg-white p-4 rounded-lg">
                <div className="flex justify-between items-center">
                  <a href="#" className="font-bold text-sm">
                    Salary Range
                  </a>
                </div>

                <RangeSlider />

                <p className="text-sm pt-2">Minimum monthly salary</p>
              </div>
            </div>

            <div className="hidden sticky top-20 md:block w-full md:w-[35vw] lg:w-[30vw] xl:w-[24vw] 2xl:w-[18vw] bg-[#eaf8f4] rounded-lg p-2">
              <div className="">
                <div className="flex flex-col ">
                  <h1 className="font-bold mb-2 p-2 mt-6 border-b">Filters</h1>

                  <div className="mb-4 p-2 rounded-lg">
                    <div className="flex justify-between items-center">
                      <a href="#" className="font-bold text-sm p-2">
                        Work Mode
                      </a>
                    </div>
                    <Provider>
                      <SegmentedControl
                        value={data.work_mode}
                        onValueChange={(e) => handleData("work_mode", e.value)}
                        items={["WFH", "WFO", "WFF"]}
                      />
                    </Provider>
                  </div>

                  <div className="mb-4 p-2 rounded-lg">
                    <div className="flex justify-between items-center">
                      <a href="#" className="font-bold text-sm p-2">
                        Work Type
                      </a>
                    </div>
                    <Provider>
                      <SegmentedControl
                        value={data.emp_type}
                        onValueChange={(e) => handleData("emp_type", e.value)}
                        items={["Full Time", "Part Time"]}
                      />
                    </Provider>{" "}
                  </div>

                  {/* <div className="mb-2 p-2 rounded-lg">
                    <div className="flex justify-between items-center">
                      <a href="#" className="font-bold text-sm p-2">
                        Work Shift
                      </a>
                    </div>
                    <Provider>
                      <SegmentedControl
                        value={value}
                        onValueChange={(e) => setValue(e.value)}
                        items={["Day Shift", "Night Shift"]}
                      />
                    </Provider>{" "}
                  </div> */}

                  <div className="mb-2 p-2 rounded-lg">
                    <div className="flex justify-between items-center">
                      <a href="#" className="font-bold text-sm p-2">
                        Job Category
                      </a>
                    </div>
                    <Provider>
                      <SegmentedControl
                        value={data.category}
                        onValueChange={(e) => handleData("category", e.value)}
                        items={["Sales", "Digital Marketing"]}
                      />
                    </Provider>{" "}
                  </div>

                  <div className="mb-2 p-2 rounded-lg">
                    <div className="flex justify-between items-center">
                      <div className="font-bold text-sm p-2">Experience</div>
                    </div>
                    <Provider>
                      <SegmentedControl
                        value={data.experience_level}
                        onValueChange={(e) =>
                          handleData("experience_level", e.value)
                        }
                        items={["Fresher", "Experienced"]}
                      />
                    </Provider>{" "}
                  </div>

                  <div className="mb-2 p-2 rounded-lg border-b">
                    <div className="flex justify-between items-center">
                      <div className="font-bold text-sm p-2">Location</div>
                      <button onClick={() => setIsOpen(!isOpen)}>
                        {isOpen ? (
                          <IoChevronUpOutline />
                        ) : (
                          <IoChevronDownOutline />
                        )}
                      </button>
                    </div>
                    <div className="w-full p-4 rounded-md ">
                      {/* Location List */}
                      {isOpen && (
                        <div className=" space-y-1">
                          {locations.map((loc, index) => (
                            <label
                              key={index}
                              className="flex items-center space-x-2 text-gray-700 text-sm"
                            >
                              <input
                                type="checkbox"
                                className="w-15 h-4 rounded-full border-gray-400 focus:ring-2 focus:ring-blue-500"
                              />

                              <span>{loc.name} </span>
                            </label>
                          ))}
                        </div>
                      )}

                      {/* View More */}
                      {/* <div className="mt-3">
                      <button className="text-blue-600 text-sm font-medium hover:underline">
                        View More
                      </button>
                    </div> */}
                    </div>
                  </div>

                  <div className="p-2 rounded-lg md:w-[20vw] lg:w-[15vw] xl:w-[12vw]">
                    <div className="flex justify-between items-center">
                      <a href="#" className="font-bold text-sm p-2">
                        Salary Range
                      </a>
                    </div>
                    <RangeSlider />
                    <p className="text-sm pt-2">Minimum monthly salary</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {jobsx && jobsx.length > 0 ? (
            <div className="w-full ">
              {jobsx.map((project, index) => (
                // <div
                //   style={{
                //     // maxWidth: "50vw",
                //     padding: "1rem",
                //     backgroundColor: "#f4f2f6",
                //     borderRadius: "10px",
                //     marginBottom: "10px",
                //     // boxShadow: "20px 20px 30px rgba(0, 0, 0, 0.05)",
                //   }}
                // >
                //   <div
                //     style={{
                //       display: "flex",
                //       flexDirection: "row",
                //       alignItems: "center",
                //     }}
                //   >
                //     <img
                //       style={{
                //         height: "60px",
                //         width: "60px",
                //       }}
                //       src={companylogo}
                //       alt=""
                //     />
                //     <div>
                //       <h1
                //         style={{
                //           fontSize: "18px",
                //           fontWeight: "bold",
                //         }}
                //       >
                //         {project.job_title}
                //       </h1>
                //       <h1
                //         style={{
                //           fontSize: "16px",
                //           color: "gray",
                //         }}
                //       >
                //         NTT India
                //       </h1>
                //     </div>
                //   </div>

                //   <div
                //     style={{
                //       marginTop: "1rem",
                //       fontSize: "0.875rem",
                //       lineHeight: "1.25rem",
                //       display: "flex",
                //       flexDirection: "row",
                //     }}
                //   >
                //     <div
                //       style={{
                //         display: "flex",
                //         flexDirection: "row",
                //         gap: "5px",
                //       }}
                //     >
                //       <div>
                //         <MapPin size={20} />
                //       </div>
                //       <h1
                //         style={{
                //           color: "gray",
                //           fontSize: "16px",
                //         }}
                //       >
                //         {project.city}/{project.state}
                //       </h1>
                //     </div>
                //   </div>

                //   <div
                //     style={{
                //       display: "flex",
                //       flexDirection: "row",
                //       marginTop: "5px",
                //       gap: "4px",
                //     }}
                //   >
                //     <h1>
                //       <TicketPercent size={20} />
                //     </h1>
                //     <h1
                //       style={{
                //         color: "gray",
                //         fontSize: "16px",
                //       }}
                //     >
                //       Not disclosed
                //     </h1>
                //   </div>

                //   <div
                //     style={{
                //       display: "flex",
                //       alignItems: "center",
                //       justifyContent: "space-between",
                //       columnGap: "1rem",
                //       flexShrink: 0,
                //     }}
                //   >
                //     <div
                //       style={{
                //         display: "flex",
                //         flexDirection: "row",
                //         gap: "20px",
                //       }}
                //     >
                //       <div className="flex flex-wrap items-center gap-4 mt-5">
                //         <span
                //           style={{
                //             color: PRIMARY_COLOR,
                //             border: "1px solid gray",
                //             display: "flex",
                //             flexDirection: "row",
                //             alignItems: "center",
                //           }}
                //           className="text-xs p-1 py-0.5 rounded-md text-red-600 gap-1"
                //         >
                //           <div>
                //             {" "}
                //             <Hotel size={16} />
                //           </div>
                //           <div>{project.work_mode}</div>
                //         </span>
                //       </div>

                //       <div className="flex flex-wrap items-center gap-4 mt-5">
                //         <span
                //           style={{
                //             color: PRIMARY_COLOR,
                //             border: "1px solid gray",
                //             display: "flex",
                //             flexDirection: "row",
                //             alignItems: "center",
                //           }}
                //           className="text-xs px-1 py-0.5 rounded-md text-red-600 gap-1"
                //         >
                //           <div>
                //             <LaptopMinimalCheck size={16} />
                //           </div>
                //           <div>{project.emp_type}</div>
                //         </span>
                //       </div>

                //       <div className="flex flex-wrap items-center gap-4 mt-5">
                //         <span
                //           style={{
                //             color: PRIMARY_COLOR,
                //             border: "1px solid gray",
                //             display: "flex",
                //             flexDirection: "row",
                //             alignItems: "center",
                //           }}
                //           className="text-xs px-1 py-0.5 rounded-md text-red-600 gap-1"
                //         >
                //           <div>
                //             <BriefcaseBusiness size={16} />
                //           </div>
                //           <div>{project.experience_level}</div>
                //         </span>
                //       </div>
                //     </div>

                //     <button
                //       style={{
                //         fontSize: "0.75rem",
                //         lineHeight: "1rem",
                //         backgroundColor: "rgb(17, 24, 39)",
                //         fontWeight: 500,
                //         borderRadius: "0.5rem",
                //         color: "#fff",
                //         padding: "0.625rem 1rem",
                //         border: "none",
                //         transition: "all 0.15s cubic-bezier(0.4, 0, 0.2, 1)",
                //         cursor: "pointer",
                //       }}
                //       onMouseOver={(e) =>
                //         (e.target.style.backgroundColor = "rgb(55, 65, 81)")
                //       }
                //       onMouseOut={(e) =>
                //         (e.target.style.backgroundColor = "rgb(17, 24, 39)")
                //       }
                //     >
                //       <div onClick={() => JobDetails(project.id)}>View</div>
                //     </button>
                //   </div>
                // </div>
                <div className="max-w-lg p-4 bg-white shadow-md rounded-lg border mb-2">
                  {/* Header */}
                  <div className="flex justify-between items-start">
                    <div>
                      <h2 className="text-lg font-semibold">
                        {project.job_title}
                      </h2>
                      {/* <p className="text-sm text-gray-600">Sikka Realtors</p> */}
                    </div>
                    <img height={50} width={50} src={companylogo} alt="" />
                  </div>

                  {/* Job Details */}
                  <div className="flex flex-wrap items-center text-gray-600 text-sm mt-2 space-x-4">
                    <span className="flex items-center gap-1">
                      <FaBriefcase />
                      {project.years_of_experience} years
                    </span>
                    <span className="flex items-center gap-1">
                      <TicketPercent size={20} /> Not disclosed
                    </span>
                    <span className="flex items-center gap-1">
                      <FaMapMarkerAlt /> {project.city} / {project.state}
                    </span>
                  </div>

                  {/* Description */}
                  <div className="flex items-center text-gray-700 text-sm mt-3 overflow-hidden whitespace-nowrap text-ellipsis">
                    <IoDocumentTextOutline className="mr-2 flex-shrink-0" />
                    <span className="overflow-hidden text-ellipsis whitespace-nowrap w-full">
                      {project.jd}
                    </span>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap text-xs text-blue-600 mt-3 gap-2">
                    <span className="bg-gray-100 px-2 py-1 rounded">Sales</span>
                    <span className="bg-gray-100 px-2 py-1 rounded">
                      property sales
                    </span>
                    <span className="bg-gray-100 px-2 py-1 rounded">
                      Sales Executive
                    </span>
                    <span className="bg-gray-100 px-2 py-1 rounded">
                      Real Estate Sales Executive
                    </span>
                    <span className="bg-gray-100 px-2 py-1 rounded">
                      Property
                    </span>
                  </div>

                  {/* Footer */}
                  <div className="flex justify-between items-center text-gray-500 text-xs mt-4">
                    <span>26 Days Ago</span>
                    <div className="flex flex-row items-center gap-2 border px-3 py-2 rounded-md border-[#2a5297] text-[#border-[#2a5297] hover:bg-[#2a5297] hover:text-white">
                      {/* <Save size={20}/> */}
                      <div onClick={() => JobDetails(project.id)}>View</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default CandidateCard;
