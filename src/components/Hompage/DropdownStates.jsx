import React, { useState, useContext } from "react";
import * as Select from "@radix-ui/react-select";
import { CiSearch } from "react-icons/ci";
import FilterDialogx from "./FIlterDialog";
import { IoFilter } from "react-icons/io5";
import { IconButton } from "@mui/material";
import { PRIMARY_COLOR } from "../../constant";
import JubsContext from "../../context/JUBSContext/JUBSContext";
import { useNavigate } from "react-router-dom";

import RightLine from "../../assets/images/RightLine.png";
const SearchBarWithDropdown = (onDataReceived) => {
  const [selectedCity, setSelectedCity] = useState("Bengaluru");
  // const [config, setConfig] = useState("3BHK");
  // const [selectedPriceRange, setSelectedPriceRange] = useState("2Cr - 4Cr");
  // const [selectedPrice, setSelectedPrice] = useState(20);
  const navigate = useNavigate();
  const [isCityOpen, setCityOpen] = useState(false);
  // const [isConfigOpen, setConfigOpen] = useState(false);
  // const [isBudgetOpen, setBudgetOpen] = useState(false);

  const context = useContext(JubsContext);
  const { getJOBS, jobsx, totalJobs } = context;

  // const [FilterDialog, ApplyFilters] = FilterModal();
  const [filters, setFilters] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  const menuItems = ["Bengaluru", "Bhubaneswar"];
      const [currentPage, setCurrentPage] = useState(1);

  // const handleFilters = async () => {
  //   const filtersx = await ApplyFilters();
  //   if (filtersx === null) {
  //   } else {
  //     setCurrentPage(1);
  //     getSearchAssets({
  //       page: currentPage,
  //       property_type: filtersx !== null ? filtersx.property_type : [],
  //       property_status: filtersx !== null ? filtersx.property_status : [],
  //       property_location: filtersx !== null ? filtersx.property_location : [],
  //       property_locality: filtersx !== null ? filtersx.property_locality : [],
  //        property_builder: filtersx !== null ? filtersx.property_builder : [],
  //       property_bhks: filtersx !== null ? filtersx.property_bhks : [],
  //       status: filtersx !== null ? filtersx.status : [],
  //       property_starting_price: 0,
  //       property_maximum_price:
  //         filtersx !== null ? filtersx.property_maximum_price : 15,
  //       property_name: searchQuery,
  //       is_featured: 0,
  //     is_infocused: 0,
  //     });
  //     setFilters({
  //       property_type: filtersx !== null ? filtersx.property_type : [],
  //       property_status: filtersx !== null ? filtersx.property_status : [],
  //       property_location: filtersx !== null ? filtersx.property_location : [],
  //       property_locality: filtersx !== null ? filtersx.property_locality : [],

  //       property_builder: filtersx !== null ? filtersx.property_builder : [],
  //       property_bhks: filtersx !== null ? filtersx.property_bhks : [],
  //       status: filtersx !== null ? filtersx.status : [],
  //       property_starting_price: 0,
  //       property_maximum_price:
  //         filtersx !== null ? filtersx.property_maximum_price : 15,
  //         is_featured: 0,
  //         is_infocused: 0,
  //     });

  // onDataReceived({ text: searchQuery, filters: filtersx });

  //     // localStorage.setItem('property_type', JSON.stringify( filtersx !== null ? filtersx.property_type : []));
  //     // localStorage.setItem('property_status', JSON.stringify( filtersx !== null ? filtersx.property_status : []));
  //     // localStorage.setItem('property_location', JSON.stringify( filtersx !== null ? filtersx.property_location : []));
  //     // localStorage.setItem('property_builder', JSON.stringify( filtersx !== null ? filtersx.property_builder : []));
  //     // localStorage.setItem('property_bhks', JSON.stringify( filtersx !== null ? filtersx.property_bhks : []));
  //     // localStorage.setItem('cities', JSON.stringify( filtersx !== null ? filtersx.property_location : []));

  //   }
  // };

  const handleChange1 = async (value) => {
    localStorage.setItem("city", value);
    setSelectedCity(value);
  };

  const handleChange = async (value) => {
    localStorage.setItem("city", value);
    setSelectedCity(value);
    console.log(value);

    onDataReceived({
      text: searchQuery,
      filters: {
        property_type: [],
        property_status: [],
        property_location: [value],
        property_locality: [],

        property_builder: [],
        property_bhks: [],
        status: [],
        property_starting_price: 0,
        property_maximum_price: 15,
        is_featured: 0,
        is_infocused: 0,
      },
    });
  };

  const inputStyle = {
    width: "100%",
    fontSize: "0.875rem" /* Equivalent to text-sm in Tailwind */,
    color: "black" /* Equivalent to gray-400 in Tailwind */,
  };

  const SelectItem = React.forwardRef(
    ({ children, className, ...props }, forwardedRef) => {
      // If you want to make this component more customizable you can use classnames and tailwind-merge library.
      return (
        <Select.Item
          className="flex items-center justify-between px-10 cursor-default py-2 duration-150 text-gray-600 data-[state=checked]:text-indigo-600 data-[state=checked]:bg-indigo-50 data-[highlighted]:text-indigo-600 data-[highlighted]:bg-indigo-50 data-[highlighted]:hover:text-indigo-600 data-[highlighted]:hover:bg-indigo-50 outline-none"
          {...props}
          ref={forwardedRef}
        >
          <Select.ItemText>
            <div className="pr-4 line-clamp-1 ">{children}</div>
          </Select.ItemText>
          <div className="w-6">
            <Select.ItemIndicator>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5 text-indigo-600"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>{" "}
            </Select.ItemIndicator>
          </div>
        </Select.Item>
      );
    }
  );
  const [val, setVal] = useState(0);

  const haldleChange = (val) => {
    setVal(val);
  };
  const [data, setData] = useState({
    min_pay: 200000,
    max_pay: 2000000,
  });

  const handleSearch = async (filt) => {
    const filtersx = filt;
    // console.log(filtersx); 
    const queryParams = new URLSearchParams({
      page: 1,

      job_title: searchQuery,
      page: currentPage,
      category: filtersx !== null ? filtersx.category : [],
      emp_type: filtersx !== null ? filtersx.emp_type : [],
      work_mode: filtersx !== null ? filtersx.work_mode : [],
      experience_level: filtersx !== null ? filtersx.experience_level : [],
      city: filtersx !== null ? filtersx.city : [],
      state: filtersx !== null ? filtersx.state : [],
      job_title: searchQuery,
      min_pay: data.min_pay,
      max_pay: data.max_pay,
    }).toString();

    navigate(`/all_jobs?${queryParams}`);
  };

  const handleFilters = async (filtersx) => {
    handleSearch(filtersx);
    // console.log(filtersx);
    // if (filtersx) {
    //   getJOBS({
    //     job_title: searchQuery,
    //     page: currentPage,
    //     category: filtersx !== null ? filtersx.category : [],
    //     emp_type: filtersx !== null ? filtersx.emp_type : [],
    //     work_mode: filtersx !== null ? filtersx.work_mode : [],
    //     experience_level: filtersx !== null ? filtersx.experience_level : [],
    //     city: filtersx !== null ? filtersx.city : [],
    //     state: filtersx !== null ? filtersx.state : [],
    //     job_title: searchQuery,
    //     min_pay: filtersx.min_pay,
    //     max_pay: filtersx.max_pay,
    //   });

    //   setFilters(filtersx);
    // } else {
    //   console.log("Drawer closed without saving");
    //   console.log(filtersx);
    // }
  };

  return (
    <div
      style={{
        position: "relative",
      }}
    >
      <div className="bg-blue-100 rounded-xl w-full flex flex-col justify-center items-center p-4">
        <div
          style={{
            color: "white",
            textAlign: "center",
            // backgroundColor: "rgba(0, 0, 0, 0.5)", // for text background transparency
            // backgroundColor: "red",
            borderRadius: "10px",
            // width: "80%",
          }}
          // className="  top-[25%] md:top-[28%] lg:top-[34%]"
          className="top-[17vh] sm:top-[17vh] md:top-[19vh] lg:top-[19vh] xl:top-[23vh] 2xl:top-[23vh]"
        >
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              borderTopLeftRadius: 10,
              borderTopRightRadius: 10,
              backgroundColor: "white", // Just for visibility
            }}
            className="  max-w-7xl p-4"
          >
            {["Candidates", "Interviewers", "Employers"].map((item, idx) => (
              <div
                key={idx}
                onClick={() => haldleChange(idx)}
                style={{
                  borderRadius: 5,
                  // display: "flex",
                  // flexDirection: "column",
                  alignItems: "center",
                  backgroundColor: val === idx ? PRIMARY_COLOR : "white",
                  padding: "2px 25px",

                  // backgroundColor: val === idx ? "black" : "white",
                  // minWidth: 50, // Set a minimum width for each item to prevent them from collapsing
                }}
              >
                <a
                  href={idx !== 0 ? "/book-interview" : "/book-demo"}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    backgroundColor: "transparent",
                    fontSize: 15,
                    textAlign: "center",
                    fontWeight: "450",
                    color: val === idx ? "white" : "black",

                    //  fontFamily: "sans-serif",
                  }}
                >
                  {item}
                </a>
              </div>
            ))}
          </div>
        </div>

        <div
          className="py-4 px-2"
          style={{
            width: "100%",
            background: "rgba(209, 189, 189, 0.1)" /* Semi-transparent white */,

            backdropFilter: "blur(10px)" /* Blur effect */,
            WebkitBackdropFilter: "blur(10px)" /* For Safari support */,
            border: "1px solid rgba(255, 255, 255, 0.3)" /* Optional border */,
            boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
            borderBottomLeftRadius: "10px",
            borderBottomRightRadius: "10px",
            //  padding: "20px" /* Internal padding */,
            color: "#ffffff" /* Text color */,
          }}
        >
          <div className="flex  flex-col justify-center items-center xl:flex-row border border-gray-300 rounded-md shadow-md p-2 bg-white   space-y-4 md:space-y-0">
            <div className=" flex   justify-center items-center w-full md:w-auto">
              <div
                style={{
                  color: "#ffffff" /* Text color */,
                  alignContent: "center",
                  justifyContent: "center",
                  borderRadius: 7,
                }}
              >
                <FilterDialogx onClose={handleFilters} />
              </div>

              <Select.Root
                value={selectedCity}
                onValueChange={(value) => handleChange1(value)}
                open={isCityOpen} // Control the open state
                onOpenChange={(open) => setCityOpen(open)}
              >
                <div className="w-full md:w-[10vw] bg-white z-1000">
                  <Select.Trigger className="w-[100px] bg-white inline-flex items-center justify-between px-10 py-2 text-sm text-gray-600">
                    <Select.Value
                      placeholder="Select City"
                      className="bg-white"
                    />
                  </Select.Trigger>
                  <Select.Portal>
                    <Select.Content
                      position="popper"
                      avoidCollisions={false}
                      className="z-10 mt-3 overflow-y-auto bg-white border rounded-lg shadow-sm text-sm"
                    >
                      <Select.Viewport>
                        {menuItems.map((item, idx) => (
                          <SelectItem key={idx} value={item}>
                            <div> {item}</div>
                          </SelectItem>
                        ))}
                      </Select.Viewport>
                    </Select.Content>
                  </Select.Portal>
                </div>
              </Select.Root>
            </div>

            <div
              style={{
                // backgroundColor:"black",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                width: "100%", // Ensure the parent container uses full width
              }}
            >
              <div style={{ paddingRight: 5, color: "black" }}>|</div>
              <CiSearch color="black" />
              <div className="flex-grow mx-2">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Jobs by skills, location ..."
                  style={inputStyle}
                  className="w-full py-2 px-4 bg-white border-0 focus:outline-none focus:ring-0"
                />
              </div>
              <div style={{ paddingRight: 5, color: "black" }}>|</div>
            </div>

            <button
              onClick={() => handleSearch(filters)}
              style={{ borderRadius: 7, backgroundColor: PRIMARY_COLOR }}
              className=" hover:bg-blue-800 text-white font-bold py-2 px-20 focus:outline-none focus:shadow-outline"
            >
              Search11
            </button>
          </div>
        </div>
      </div>

      {/* <div
        className="py-4 px-2"
        style={{
          width: "100%",
          background: "rgba(209, 189, 189, 0.1)"  

          backdropFilter: "blur(10px)" 
          WebkitBackdropFilter: "blur(10px)"   
          border: "1px solid rgba(255, 255, 255, 0.3)" 
          boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
          borderBottomLeftRadius: "10px",
          borderBottomRightRadius: "10px",
         
          color: "#ffffff"  
        }}
      >
        <div className="flex  flex-col justify-center items-center xl:flex-row border border-gray-300 rounded-md shadow-md p-2 bg-white   space-y-4 md:space-y-0">
          <div className=" flex   justify-center items-center w-full md:w-auto">
            <div
              style={{
                color: "#ffffff"  
                alignContent: "center",
                justifyContent: "center",
                borderRadius: 7,
              }}
            >
              <FilterDialogx />
            </div>
            <Select.Root
              value={selectedCity}
              onValueChange={(value) => handleChange(value)}
            >
              <div className="w-full md:w-[10vw] bg-white z-1000">
                <Select.Trigger className="w-[100px] bg-white inline-flex items-center justify-between px-10 py-2 text-sm text-gray-600">
                  <Select.Value
                    placeholder="Select City"
                    className="bg-white"
                  />
                </Select.Trigger>
                <Select.Portal>
                  <Select.Content
                    position="popper"
                    avoidCollisions={false}
                    className="z-10 mt-3 overflow-y-auto bg-white border rounded-lg shadow-sm text-sm"
                  >
                    <Select.Viewport>
                      {menuItems.map((item, idx) => (
                        <SelectItem key={idx} value={item}>
                          <div> {item}</div>
                        </SelectItem>
                      ))}
                    </Select.Viewport>
                  </Select.Content>
                </Select.Portal>
              </div>
            </Select.Root>
          </div>

          <div className="hidden lg:block absolute   left-[15vw] bottom-[20vh] 2xl:-left-[10vw] 2xl:bottom-[10vh]">
            <img className=" h-[20vh]  2xl:h-[30vh]" src={LeftLine} />
          </div>
        </div>
      </div> */}
    </div>
  );
};

export default SearchBarWithDropdown;
