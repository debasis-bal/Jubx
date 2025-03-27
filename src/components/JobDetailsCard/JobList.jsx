"use client";
import React, { useState, useEffect, useContext } from "react";
import jubsContext from "../../context/JUBSContext/JUBSContext";
import companylogo from "../../assets/images/Sobha.png";
import { IMAGE_PATH, PRIMARY_COLOR } from "../../constant";
import { useNavigate, useLocation } from "react-router-dom";
import Banner from "../../assets/images/banner_.8f9da40726d26082b3d3.png";
import BgBanner from "../../assets/images/background_banner.png";

import { SegmentedControl } from "../ui/segmented-control";
import { Provider } from "../ui/provider";

import { Filter, TicketPercent, X } from "lucide-react";
import RangeSlider from "./Slider";

import SearchBarWithDropdown from "./SearchDropdown";
import { MdAdd } from "react-icons/md";
import { IconButton } from "@mui/material";
import { MdOutlineAddTask } from "react-icons/md";
import { FaBriefcase, FaMapMarkerAlt, FaRegSave } from "react-icons/fa";
import { MdAttachMoney } from "react-icons/md";
import { IoDocumentTextOutline } from "react-icons/io5";
import { IoChevronUpOutline, IoChevronDownOutline } from "react-icons/io5";
import filtersssss from "../../assets/filters.json";
import { Slider } from "../ui/slider";
import Pagination from "../Pagination";
import TimeAgo from "./TimeAgo";
import { FaHeart } from "react-icons/fa6";
import { FaRegHeart } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";

import LoginImg from "../../assets/images/LoginImage.jpg";

const JobList = () => {
  const availableFilters = filtersssss;

  const navigate = useNavigate();
  const searchQuery = useLocation();
  
  const queryParams = new URLSearchParams(searchQuery.search);

  const [target, setTarget] = useState(false);

  const context = useContext(jubsContext);
  const [isOpen, setIsOpen] = useState(true);

  const { getJOBS, jobsx, totalJobs, addToBookmark, job } = context;

  // const handleCheckboxChange = (event) => {
  //   setIsChecked(target.checked);
  // };

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const toggleDrawer = () => {
    setIsDrawerOpen(!isDrawerOpen);
  };

  // const [value, setValue] = useState("React");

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
  // console.log(jobsx);

  //filter data list starts here

  const [showAll, setShowAll] = useState(false);

  const handleShow = () => {
    setShowAll(!showAll);
  };

  const [citys, setCityies] = useState([]);

  const [states, setStates] = useState([]);

  const [category, setCategory] = useState([]);

  const [emp_type, setEmp_type] = useState([]);

  const [work_mode, setWork_mode] = useState([]);

  const [experience_level, setExperience_level] = useState([]);

  const handleStates = (element) => {
    const arr = toggleElement(states, element);
    setStates(arr);
  };

  const handleCities = (element) => {
    const arr = toggleElement(citys, element);
    setCityies(arr);
  };

  const handleCategory = (element) => {
    const arr = toggleElement(category, element);
    setCategory(arr);
  };

  const handleEmpType = (element) => {
    const arr = toggleElement(emp_type, element);
    setEmp_type(arr);
  };

  const handleWorkMode = (element) => {
    const arr = toggleElement(work_mode, element);
    setWork_mode(arr);
  };

  const handleExpLevel = (element) => {
    const arr = toggleElement(experience_level, element);
    setExperience_level(arr);
  };
  function toggleElement(array, element) {
    const index = array.indexOf(element);

    if (index === -1) {
      // Element is not present, so insert it
      array.push(element);
    } else {
      // Element is present, so remove it
      array.splice(index, 1);
    }

    return [...array]; // Make sure to return a new array to trigger re-render
  }
  const handleValuePrice = (val) => {
    setData((prevItem) => ({
      ...prevItem,
      min_pay: val[0] * 100,
      max_pay: val[1] * 100,
    }));
  };
  const [data, setData] = useState({
    min_pay: 200000,
    max_pay: 2000000,
  });
  useEffect(() => {
    // getAssets({ page: currentPage });
    handleFilters({
      category: category,
      emp_type: emp_type,
      work_mode: work_mode,
      experience_level: experience_level,
      city: citys,
      state: states,

      min_pay: data.min_pay,
      max_pay: data.max_pay,
    });

    // eslint-disable-next-line
  }, [category, emp_type, work_mode, experience_level, citys, states, data]);

  //filter data list ends here

  const [query, setQuery] = useState(
    queryParams.get("job_title") !== null ? queryParams.get("job_title") : ""
  );

  const [filters, setFilters] = useState({
    category:
      queryParams.get("category") !== null ? queryParams.get("category") : [],
    emp_type:
      queryParams.get("emp_type") !== null ? queryParams.get("emp_type") : [],
    work_mode:
      queryParams.get("work_mode") !== null ? queryParams.get("work_mode") : [],
    experience_level:
      queryParams.get("experience_level") !== null
        ? queryParams.get("experience_level")
        : [],
    city: queryParams.get("city") !== null ? queryParams.get("city") : [],
    state: queryParams.get("state") !== null ? queryParams.get("state") : [],

    min_pay:
      queryParams.get("min_pay") !== null ? queryParams.get("min_pay") : 200000,
    max_pay:
      queryParams.get("max_pay") !== null
        ? queryParams.get("max_pay")
        : 10000000,
  });

  const [currentPage, setCurrentPage] = useState(1);
  const [similarAssets, setSimilarAssets] = useState([]);

  const handleDataReceived = async (data) => {
    await handleFilters(data);
  };

  const handleFilters = async (filtersx) => {
    getJOBS({
      job_title: query,
      page: currentPage,
      category: filtersx !== null ? filtersx.category : [],
      emp_type: filtersx !== null ? filtersx.emp_type : [],
      work_mode: filtersx !== null ? filtersx.work_mode : [],
      experience_level: filtersx !== null ? filtersx.experience_level : [],
      city: filtersx !== null ? filtersx.city : [],
      state: filtersx !== null ? filtersx.state : [],

      min_pay: filtersx.min_pay,
      max_pay: filtersx.max_pay,
    });

    setFilters({
      category: filtersx !== null ? filtersx.category : [],
      emp_type: filtersx !== null ? filtersx.emp_type : [],
      work_mode: filtersx !== null ? filtersx.work_mode : [],
      experience_level: filtersx !== null ? filtersx.experience_level : [],
      city: filtersx !== null ? filtersx.city : [],
      state: filtersx !== null ? filtersx.state : [],
      min_pay: filtersx.min_pay,
      max_pay: filtersx.max_pay,
    });

    const queryParams = new URLSearchParams({
      page: 1,
      category: filtersx !== null ? filtersx.category : [],
      emp_type: filtersx !== null ? filtersx.emp_type : [],
      work_mode: filtersx !== null ? filtersx.work_mode : [],
      experience_level: filtersx !== null ? filtersx.experience_level : [],
      city: filtersx !== null ? filtersx.city : [],
      state: filtersx !== null ? filtersx.state : [],
      job_title: query,
      min_pay: filtersx.min_pay,
      max_pay: filtersx.max_pay,
    }).toString();

    navigate(`/all_jobs?${queryParams}`);
  };

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
    // console.log(newPage)
    if (filters !== null) {
      getJOBS({
        page: newPage,
        job_title: query,
        page: currentPage,
        category: filters !== null ? filters.category : [],
        emp_type: filters !== null ? filters.emp_type : [],
        work_mode: filters !== null ? filters.work_mode : [],
        experience_level: filters !== null ? filters.experience_level : [],
        city: filters !== null ? filters.city : [],
        state: filters !== null ? filters.state : [],
        min_pay: filters.min_pay,
        max_pay: filters.max_pay,
      });
    } else {
    }
    // Additional logic such as fetching data for the new page
  };

  useEffect(() => {
    handleFilters(filters);
  }, []);

  useEffect(() => {
    setSimilarAssets(jobsx);
  }, [jobsx]);

  const HandleClick = (id) => {
    // window.open(`/property/${slug}`, "_blank");
    window.open(`/job_details/${id}`, "_blank");

    localStorage.setItem("similarProject", JSON.stringify(similarAssets));
  };

  const addBookmark = (jobsx) => {
    console.log(jobsx);
    addToBookmark({ jub_id: jobsx.id, page: currentPage });
  };
  const handleCheckLogin = () => {
    if (JSON.parse(localStorage.getItem("me"))) {
      console.log("User  ID:", JSON.parse(localStorage.getItem("me")).id);
      addBookmark(job);
    } else {
      console.log("User is not logged in");
      setShowLoginDialog(true);
    }
  };
  const [showLoginDialog, setShowLoginDialog] = useState(false);
  const handleClick = (path) => {
    // Add your click event logic here
    // getAvailableFilters();

    navigate(path);
  };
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
        className=" w-full max-w-7xl mx-auto mb-10  "
      >
        <div className=" max-w-5xl mx-auto mb-10">
          <SearchBarWithDropdown onDataReceived={handleDataReceived} />
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
          }}
          className="mt-5 mb-5  text-md lg:text-md text-gray-700"
        >
          <h1>{totalJobs}+ Entry-Level / Experience Job Openings</h1>
          <div>
            <Pagination
              currentPage={currentPage}
              totalPages={Math.ceil(totalJobs / 10)}
              onPageChange={handlePageChange}
            />
          </div>
        </div>

        <div className="flex flex-col md:flex-row  gap-[10px]">
          <div className="sticky top-0 absolute ">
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
              className={`fixed  inset-0 bg-gray-800 bg-opacity-50  ${
                isDrawerOpen ? "block" : "hidden"
              } md:hidden`}
              onClick={toggleDrawer}
            ></div>
            <div
              className={`fixed top-0 left-0 w-[60vw] h-full bg-[#eaf8f4] p-4 md:hidden ${
                isDrawerOpen ? "block" : "hidden"
              }`}
            >
              <div className="flex justify-between items-center mb-4">
                <h1 className="font-bold">Filters</h1>
                <button onClick={toggleDrawer} className="text-xl">
                  X
                </button>
              </div>

              <div>
                <div className="font-bold py-2">Category</div>
                <div
                  style={{
                    display: "flex",
                    gap: 10,
                    flexWrap: "wrap",
                    fontSize: 12,
                  }}
                >
                  {availableFilters.category.map((item, index) => (
                    <div
                      style={{
                        backgroundColor: category.includes(item.name)
                          ? "#B9D7D2"
                          : "white",
                        color: category.includes(item.name) ? "white" : "black",
                        borderRadius: 4,
                        border: category.includes(item.name)
                          ? "0px solid #d8d0d0"
                          : ".5px solid #d8d0d0",
                        paddingLeft: 5,
                        paddingRight: 10,
                        display: "flex",
                        justifyItems: "center",
                        alignItems: "center",
                        cursor: "pointer",
                      }}
                      onClick={() => handleCategory(item.name)}
                    >
                      <IconButton size="small" type="submit" edge="start">
                        {category.includes(item.name) ? (
                          <MdOutlineAddTask />
                        ) : (
                          <MdAdd color="grey" />
                        )}
                      </IconButton>
                      {item.name}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="font-bold py-2">Work Mode</div>
                <div
                  style={{
                    display: "flex",
                    gap: 10,
                    flexWrap: "wrap",
                    fontSize: 12,
                  }}
                >
                  {availableFilters.work_mode.map((item, index) => (
                    <div
                      style={{
                        backgroundColor: work_mode.includes(item.name)
                          ? "#B9D7D2"
                          : "white",
                        color: work_mode.includes(item.name)
                          ? "white"
                          : "black",
                        borderRadius: 4,
                        border: work_mode.includes(item.name)
                          ? "0px solid #d8d0d0"
                          : ".5px solid #d8d0d0",
                        paddingLeft: 5,
                        paddingRight: 10,
                        display: "flex",
                        justifyItems: "center",
                        alignItems: "center",
                        cursor: "pointer",
                      }}
                      onClick={() => handleWorkMode(item.name)}
                    >
                      <IconButton size="small" type="submit" edge="start">
                        {work_mode.includes(item.name) ? (
                          <MdOutlineAddTask />
                        ) : (
                          <MdAdd color="grey" />
                        )}
                      </IconButton>
                      {item.name}
                    </div>
                  ))}
                </div>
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

              <div>
                <div className="font-bold py-2">Emp Type</div>
                <div
                  style={{
                    display: "flex",
                    gap: 10,
                    flexWrap: "wrap",
                    fontSize: 12,
                  }}
                >
                  {availableFilters.emp_type.map((item, index) => (
                    <div
                      style={{
                        backgroundColor: emp_type.includes(item.name)
                          ? "#B9D7D2"
                          : "white",
                        color: emp_type.includes(item.name) ? "white" : "black",
                        borderRadius: 4,
                        border: emp_type.includes(item.name)
                          ? "0px solid #d8d0d0"
                          : ".5px solid #d8d0d0",
                        paddingLeft: 5,
                        paddingRight: 10,
                        display: "flex",
                        justifyItems: "center",
                        alignItems: "center",
                        cursor: "pointer",
                      }}
                      onClick={() => handleEmpType(item.name)}
                    >
                      <IconButton size="small" type="submit" edge="start">
                        {emp_type.includes(item.name) ? (
                          <MdOutlineAddTask />
                        ) : (
                          <MdAdd color="grey" />
                        )}
                      </IconButton>
                      {item.name}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="font-bold py-2">State</div>
                <div
                  style={{
                    display: "flex",
                    gap: 10,
                    flexWrap: "wrap",
                    fontSize: 12,
                  }}
                >
                  {availableFilters.state.map((item, index) => (
                    <div
                      style={{
                        backgroundColor: states.includes(item.name)
                          ? "#B9D7D2"
                          : "white",
                        color: states.includes(item.name) ? "white" : "black",
                        borderRadius: 4,
                        border: states.includes(item.name)
                          ? "0px solid #d8d0d0"
                          : ".5px solid #d8d0d0",
                        paddingLeft: 5,
                        paddingRight: 10,
                        display: "flex",
                        justifyItems: "center",
                        alignItems: "center",
                        cursor: "pointer",
                      }}
                      onClick={() => handleStates(item.name)}
                    >
                      <IconButton size="small" type="submit" edge="start">
                        {states.includes(item.name) ? (
                          <MdOutlineAddTask />
                        ) : (
                          <MdAdd color="grey" />
                        )}
                      </IconButton>
                      {item.name}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="font-bold py-2">City</div>
                <div
                  style={{
                    display: "flex",
                    gap: 10,
                    flexWrap: "wrap",
                    fontSize: 12,
                  }}
                >
                  {availableFilters.city.map((item, index) => (
                    <div
                      style={{
                        backgroundColor: citys.includes(item.name)
                          ? "#B9D7D2"
                          : "white",
                        color: citys.includes(item.name) ? "white" : "black",
                        borderRadius: 4,
                        border: citys.includes(item.name)
                          ? "0px solid #d8d0d0"
                          : ".5px solid #d8d0d0",
                        paddingLeft: 5,
                        paddingRight: 10,
                        display: "flex",
                        justifyItems: "center",
                        alignItems: "center",
                        cursor: "pointer",
                      }}
                      onClick={() => handleCities(item.name)}
                    >
                      <IconButton size="small" type="submit" edge="start">
                        {citys.includes(item.name) ? (
                          <MdOutlineAddTask />
                        ) : (
                          <MdAdd color="grey" />
                        )}
                      </IconButton>
                      {item.name}
                    </div>
                  ))}
                </div>
              </div>

              {/* <div className="mb-2 p-2 rounded-lg border-b">
                <div className="flex justify-between items-center">
                  <div className="font-bold text-sm p-2">Location</div>
                  <button onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <IoChevronUpOutline /> : <IoChevronDownOutline />}
                  </button>
                </div>
                <div className="w-full p-4 rounded-md ">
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

               
                </div>
              </div> */}

              {/* <div className="bg-white p-4 rounded-lg">
                <div className="flex justify-between items-center">
                  <a href="#" className="font-bold text-sm">
                    Salary Range
                  </a>
                </div>

                <RangeSlider />

                <p className="text-sm pt-2">Minimum monthly salary</p>
              </div> */}
              <div style={{ marginTop: 10, marginBottom: 30 }}>
                <div className="font-bold py-2">Price Range</div>
                <Provider>
                  <Slider
                    // value={value}
                    step={2000}
                    // onValueChange={(e) => setValue(e.value)}
                    onValueChange={(e) => handleValuePrice(e.value)}
                    width="100%"
                    defaultValue={[2000, 20000]}
                    size="md"
                    min={2000}
                    max={100000}
                    colorPalette="pink"
                    marks={[
                      { value: 2000, label: "2L" },

                      { value: 20000, label: "20L" },
                      { value: 40000, label: "40L" },
                      { value: 60000, label: "60L" },
                      { value: 80000, label: "80L" },
                      { value: 100000, label: "1Cr" },
                    ]}
                  />
                </Provider>
                <label className="mt-4">{data.max_pay}</label>
              </div>
            </div>

            <div className="hidden sticky top-20 md:block w-full md:w-[35vw] lg:w-[30vw] xl:w-[24vw] 2xl:w-[18vw] bg-[#eaf8f4] rounded-lg p-2">
              <div className="">
                <div className="flex flex-col ">
                  <h1 className="font-bold mb-2 p-2 mt-6 border-b">Filters</h1>

                  <div>
                    <div className="font-bold py-2">State</div>
                    <div
                      style={{
                        display: "flex",
                        gap: 10,
                        flexWrap: "wrap",
                        fontSize: 12,
                      }}
                    >
                      {availableFilters.state.map((item, index) => (
                        <div
                          style={{
                            backgroundColor: states.includes(item.name)
                              ? "#B9D7D2"
                              : "white",
                            color: states.includes(item.name)
                              ? "white"
                              : "black",
                            borderRadius: 4,
                            border: states.includes(item.name)
                              ? "0px solid #d8d0d0"
                              : ".5px solid #d8d0d0",
                            paddingLeft: 5,
                            paddingRight: 10,
                            display: "flex",
                            justifyItems: "center",
                            alignItems: "center",
                            cursor: "pointer",
                          }}
                          onClick={() => handleStates(item.name)}
                        >
                          <IconButton size="small" type="submit" edge="start">
                            {states.includes(item.name) ? (
                              <MdOutlineAddTask />
                            ) : (
                              <MdAdd color="grey" />
                            )}
                          </IconButton>
                          {item.name}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="font-bold py-2">City</div>
                    <div
                      style={{
                        display: "flex",
                        gap: 10,
                        flexWrap: "wrap",
                        fontSize: 12,
                      }}
                    >
                      {availableFilters.city.map((item, index) => (
                        <div
                          style={{
                            backgroundColor: citys.includes(item.name)
                              ? "#B9D7D2"
                              : "white",
                            color: citys.includes(item.name)
                              ? "white"
                              : "black",
                            borderRadius: 4,
                            border: citys.includes(item.name)
                              ? "0px solid #d8d0d0"
                              : ".5px solid #d8d0d0",
                            paddingLeft: 5,
                            paddingRight: 10,
                            display: "flex",
                            justifyItems: "center",
                            alignItems: "center",
                            cursor: "pointer",
                          }}
                          onClick={() => handleCities(item.name)}
                        >
                          <IconButton size="small" type="submit" edge="start">
                            {citys.includes(item.name) ? (
                              <MdOutlineAddTask />
                            ) : (
                              <MdAdd color="grey" />
                            )}
                          </IconButton>
                          {item.name}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="font-bold py-2">Category</div>
                    <div
                      style={{
                        display: "flex",
                        gap: 10,
                        flexWrap: "wrap",
                        fontSize: 12,
                      }}
                    >
                      {availableFilters.category.map((item, index) => (
                        <div
                          style={{
                            backgroundColor: category.includes(item.name)
                              ? "#B9D7D2"
                              : "white",
                            color: category.includes(item.name)
                              ? "white"
                              : "black",
                            borderRadius: 4,
                            border: category.includes(item.name)
                              ? "0px solid #d8d0d0"
                              : ".5px solid #d8d0d0",
                            paddingLeft: 5,
                            paddingRight: 10,
                            display: "flex",
                            justifyItems: "center",
                            alignItems: "center",
                            cursor: "pointer",
                          }}
                          onClick={() => handleCategory(item.name)}
                        >
                          <IconButton size="small" type="submit" edge="start">
                            {category.includes(item.name) ? (
                              <MdOutlineAddTask />
                            ) : (
                              <MdAdd color="grey" />
                            )}
                          </IconButton>
                          {item.name}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="font-bold py-2">Emp Type</div>
                    <div
                      style={{
                        display: "flex",
                        gap: 10,
                        flexWrap: "wrap",
                        fontSize: 12,
                      }}
                    >
                      {availableFilters.emp_type.map((item, index) => (
                        <div
                          style={{
                            backgroundColor: emp_type.includes(item.name)
                              ? "#B9D7D2"
                              : "white",
                            color: emp_type.includes(item.name)
                              ? "white"
                              : "black",
                            borderRadius: 4,
                            border: emp_type.includes(item.name)
                              ? "0px solid #d8d0d0"
                              : ".5px solid #d8d0d0",
                            paddingLeft: 5,
                            paddingRight: 10,
                            display: "flex",
                            justifyItems: "center",
                            alignItems: "center",
                            cursor: "pointer",
                          }}
                          onClick={() => handleEmpType(item.name)}
                        >
                          <IconButton size="small" type="submit" edge="start">
                            {emp_type.includes(item.name) ? (
                              <MdOutlineAddTask />
                            ) : (
                              <MdAdd color="grey" />
                            )}
                          </IconButton>
                          {item.name}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="font-bold py-2">Work Mode</div>
                    <div
                      style={{
                        display: "flex",
                        gap: 10,
                        flexWrap: "wrap",
                        fontSize: 12,
                      }}
                    >
                      {availableFilters.work_mode.map((item, index) => (
                        <div
                          style={{
                            backgroundColor: work_mode.includes(item.name)
                              ? "#B9D7D2"
                              : "white",
                            color: work_mode.includes(item.name)
                              ? "white"
                              : "black",
                            borderRadius: 4,
                            border: work_mode.includes(item.name)
                              ? "0px solid #d8d0d0"
                              : ".5px solid #d8d0d0",
                            paddingLeft: 5,
                            paddingRight: 10,
                            display: "flex",
                            justifyItems: "center",
                            alignItems: "center",
                            cursor: "pointer",
                          }}
                          onClick={() => handleWorkMode(item.name)}
                        >
                          <IconButton size="small" type="submit" edge="start">
                            {work_mode.includes(item.name) ? (
                              <MdOutlineAddTask />
                            ) : (
                              <MdAdd color="grey" />
                            )}
                          </IconButton>
                          {item.name}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="font-bold py-2">Experience Level</div>
                    <div
                      style={{
                        display: "flex",
                        gap: 10,
                        flexWrap: "wrap",
                        fontSize: 12,
                      }}
                    >
                      {availableFilters.experience_level.map((item, index) => (
                        <div
                          style={{
                            backgroundColor: experience_level.includes(
                              item.name
                            )
                              ? "#B9D7D2"
                              : "white",
                            color: experience_level.includes(item.name)
                              ? "white"
                              : "black",
                            borderRadius: 4,
                            border: experience_level.includes(item.name)
                              ? "0px solid #d8d0d0"
                              : ".5px solid #d8d0d0",
                            paddingLeft: 5,
                            paddingRight: 10,
                            display: "flex",
                            justifyItems: "center",
                            alignItems: "center",
                            cursor: "pointer",
                          }}
                          onClick={() => handleExpLevel(item.name)}
                        >
                          <IconButton size="small" type="submit" edge="start">
                            {experience_level.includes(item.name) ? (
                              <MdOutlineAddTask />
                            ) : (
                              <MdAdd color="grey" />
                            )}
                          </IconButton>
                          {item.name}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div style={{ marginTop: 10, marginBottom: 30 }}>
                    <div className="font-bold py-2">Price Range</div>
                    <Provider>
                      <Slider
                        // value={value}
                        step={2000}
                        // onValueChange={(e) => setValue(e.value)}
                        onValueChange={(e) => handleValuePrice(e.value)}
                        width="100%"
                        defaultValue={[2000, 20000]}
                        size="md"
                        min={2000}
                        max={100000}
                        colorPalette="pink"
                        marks={[
                          { value: 2000, label: "2L" },

                          { value: 20000, label: "20L" },
                          { value: 40000, label: "40L" },
                          { value: 60000, label: "60L" },
                          { value: 80000, label: "80L" },
                          { value: 100000, label: "1Cr" },
                        ]}
                      />
                    </Provider>
                    <label className="mt-4">{data.max_pay}</label>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {jobsx && jobsx.length > 0 ? (
            <div>
              <div className="grid grid-cols-2 gap-6">
                {jobsx.map((project, index) => (
                  <div
                    className=" p-3 bg-white shadow-md rounded-lg border mb-2"
                    // onClick={() => HandleClick(project.id)}
                  >
                    {/* Header */}
                    <div className="">
                      <div className="flex flex-row w-full justify-between">
                        <div className="flex flex-col">
                          <div className="mb-2">
                            {project.c_image ? (
                              <img
                                className="rounded-md"
                                style={{
                                  height: "60px",
                                  width: "60px",
                                }}
                                src={IMAGE_PATH + project.c_image}
                                alt=""
                              />
                            ) : null}
                          </div>

                          <div >
                           <button onClick={() => HandleClick(project.id)}>
                           <h2 className="text-lg font-semibold">
                              {project.job_title}
                            </h2>
                           </button>
                          </div>
                          {/* <p className="text-sm text-gray-600">Sikka Realtors</p> */}
                        </div>

                        <div>
                          {project.is_bookmarked === 1 ? (
                            <div>
                              <button>
                                <FaHeart size={22} />
                              </button>
                            </div>
                          ) : (
                            <div onClick={() => handleCheckLogin()}>
                              <button>
                                <FaRegHeart size={22} />
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Job Details */}
                    <div className="flex flex-wrap items-center text-gray-600 text-sm mt-2 space-x-4">
                      <span className="flex items-center gap-1">
                        <FaBriefcase />
                        {project.years_of_experience} years
                      </span>
                      <span className="flex items-center gap-1">
                        <TicketPercent size={20} />{" "}
                        {(project.min_pay / 100000).toFixed(1)}L -{" "}
                        {(project.max_pay / 100000).toFixed(1)}L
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
                    <div className="flex flex-wrap text-xs text-blue-600 gap-2 mt-2">
                      {project.skills.skills.length > 0 && (
                        <div className="w-full   rounded-lg">
                          <div className="flex flex-wrap text-xs text-blue-600 mt-1 gap-2">
                            {project.skills.skills.map((itemx, index) => (
                              <span className="bg-blue-100  text-gray-900 px-3 py-1 rounded-full">
                                {itemx}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Footer */}
                    <div className="flex justify-between items-center text-gray-500 text-xs mt-4">
                      <TimeAgo timestamp={project.updated_at} />

                      <div className="flex flex-row items-center gap-2 border px-3 py-2 rounded-md border-[#2a5297] text-[#border-[#2a5297] hover:bg-[#2a5297] hover:text-white">
                        {/* <Save size={20}/> */}
                        <div onClick={() => HandleClick(project.id)}>View</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </div>

      {showLoginDialog && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 "
          onClick={() => setShowLoginDialog(false)}
        >
          <div
            className="bg-white shadow-lg rounded-lg flex w-[90%] max-w-4xl overflow-hidden relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
              onClick={() => setShowLoginDialog(false)}
            >
              <X size={24} />
            </button>

            <div className="hidden md:block w-2/2">
              <img
                src={LoginImg}
                alt="Login"
                className="w-full h-[30vh] object-cover"
              />
            </div>

            <div className="w-full md:w-1/2 p-8 flex flex-col justify-center">
              <h1 className="text-xl font-semibold mb-4">
                {" "}
                Secure Login to Your Account
              </h1>
              <p className="text-sm mb-4">
                {/* Sign in for a personalized and seamless rental experience. */}
                Sign in to explore job opportunities, manage applications, and
                stay updated on the latest openings tailored for you.
              </p>

              <button
                onClick={() => handleClick("/login-Bookmark")}
                className="w-full mt-4 p-3 rounded-full bg-gray-300 text-gray-500 font-semibold"
              >
                Login
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JobList;
