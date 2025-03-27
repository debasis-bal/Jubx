import React, { useState, useContext, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

import jubsContext from "../../context/JUBSContext/JUBSContext";

import Pagination from "../Pagination";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { IconButton } from "@mui/material";
import ErrorImage from "../../../src/assets/images/error.png"; // Path to your image file
import {
  Search,
  Send,
  SquareArrowOutUpRight,
  File,
  CirclePlus,
} from "lucide-react";

import { FaMapMarkerAlt } from "react-icons/fa";
import { IMAGE_PATH } from "../../constant";
import AddChatUserDialog from "./AddChatUser";
import DrawerInventory from "./Drawer";

const AppliedCandidates = () => {
  const [query, setQuery] = useState("");
  let navigate = useNavigate();
  const context = useContext(jubsContext);

  const {
    getAppliedJobs,
    getAppliedJobs2,
    appliedJobs,
    totalAppliedJobs,
    getUserById,
    user,
  } = context;

  const [filters, setFilters] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);

  // let navigate = useNavigate();
  const drawerRef = useRef(null);

  const handleOpenDrawer = async (item) => {
    // setSelectedItem(item); // Store item details in state

    try {
      const result = await getUserById({ id: item.uid });
      // Promise resolved

      if (drawerRef.current) {
        drawerRef.current.openDrawer();
      }
    } catch (error) {
      // Promise rejected

      console.error("Promise rejected:", error);
      // Perform operations based on rejected error
    }
  };

  const [currentPage, setCurrentPage] = useState(1);

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
    if (localStorage.getItem("token")) {
      const data = JSON.parse(localStorage.getItem("me"));

      if (data.is_manager === 0) {
        getAppliedJobs({
          page: newPage,
          query_string: query,
        });
      } else {
        getAppliedJobs2({
          page: newPage,
          query_string: query,
        });
      }
    } else {
    }
    // Additional logic such as fetching data for the new page
  };

  const handleInputChange = (event) => {
    setQuery(event.target.value);

    console.log(event.target.value);
  };

  const handleClick = (id) => {
    // window.open(`/property/${slug}`, "_blank");
    window.open(`/job_details/${id}`, "_blank");

    localStorage.setItem("similarProject", JSON.stringify([]));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setCurrentPage(1);
    if (query.length > 0) {
      const data = JSON.parse(localStorage.getItem("me"));

      if (data.is_manager === 0) {
        getAppliedJobs({
          page: 0,
          query_string: query,
        });
      } else {
        getAppliedJobs2({
          page: 0,
          query_string: query,
        });
      }
    } else {
      console.log("condition not matched");
    }
  };

  useEffect(() => {
    if (localStorage.getItem("token")) {
      const data = JSON.parse(localStorage.getItem("me"));

      if (data.is_manager === 0) {
        getAppliedJobs({
          page: 0,
          query_string: query,
        });
      } else {
        getAppliedJobs2({
          page: 0,
          query_string: query,
        });
      }
      // getUserStatistics();
    } else {
    }

    // eslint-disable-next-line
  }, []);

  return (
    <>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
          height: "auto",
          // backgroundColor:"red"
        }}
        className="text-xs lg:p-6"
      >
        <div
          style={{
            margin: 0,
            maxWidth: "100%",
          }}
        >
          <ToastContainer position="top-center" />
          <DrawerInventory ref={drawerRef} data={selectedItem} />

          <div className="w-full h-full my-10 ">
            <div className="flex hidden lg:grid  gap-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"></div>

            <div
              style={{
                padding: 15,
                gap: 50,
              }}
              className="mt-6 w-full flex justify-between flex-col xl:flex-row"
            >
              <div className="mb-4 hidden lg:block ">
                <h1 className="text-2xl font-bold">Application Overview</h1>
                <p
                  style={{
                    fontSize: 16,
                  }}
                  className="text-gray-600"
                >
                  An organized list of all your applied jobs with their,
                  location, availability in market.
                </p>
              </div>

              <div className="my-auto flex gap-4 flex-row justify-center items-center fixed lg:relative top-10 left-0 right-0 lg:top-0 mt-6 lg:mt-0 px-4">
                <form
                  className="flex items-center w-full max-w-4xl mx-auto"
                  onSubmit={(e) => handleSubmit(e)}
                >
                  <div className="mt-2.5 flex flex-row w-full">
                    <div
                      className="flex w-full px-2 rounded-md bg-white outline outline-1 outline-gray-300
                      has-[input:focus-within]:outline has-[input:focus-within]:outline-2
                      has-[input:focus-within]:outline-blue-600"
                    >
                      <input
                        type="text"
                        required
                        value={query}
                        placeholder="Search by name ...."
                        onChange={handleInputChange}
                        className="w-full flex-grow min-w-0 py-2 pl-1 pr-3 text-base text-gray-900 placeholder:text-gray-400 
                     outline-none border-none focus:outline-none focus:ring-0"
                      />

                      {/* Search Icon */}
                      <div className="flex justify-center items-center px-2">
                        <Search color="grey" />
                      </div>
                    </div>
                  </div>
                </form>
              </div>
            </div>

            {appliedJobs && appliedJobs.length > 0 ? (
              <div className="mt-5 shadow-sm lg:border flex flex-col lg:flex-row gap-4 lg:gap-0 rounded-lg overflow-x-auto">
                <table className="hidden lg:block w-full table-auto text-sm text-left">
                  <thead className="bg-gray-50 text-gray-800 font-medium border-b">
                    <tr>
                      <th className="py-3 px-6  md:sticky relative left-0 bg-white font-bold gap-x-4">
                        ID
                      </th>
                      <th className="py-3 px-6 font-bold gap-x-4">Job title</th>
                      <th className="py-3 px-6 font-bold">Name</th>
                      <th className="py-3 px-6 font-bold">Phone</th>
                      <th className="py-3 px-6 font-bold">Email</th>
                      <th className="py-3 px-6 font-bold">Employment</th>
                      <th className="py-3 px-6 font-bold">Work mode</th>
                      <th className="py-3 px-6 font-bold">City</th>
                      <th className="py-3 px-6 font-bold">Pay range</th>

                      <th className="py-3 px-6 font-bold md:sticky md:right-0 md:bg-white">
                        Attachments
                      </th>
                      <th className="py-3 px-6 font-bold md:sticky md:right-0 md:bg-white">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="text-gray-600  divide-y">
                    {appliedJobs.map((item, index) => (
                      <tr key={index}>
                        <td className="gap-x-3 font-bold hover:text-blue-800 hover:underline hover:cursor-pointer py-2 px-6 md:sticky relative left-0 bg-white whitespace-nowrap max-w-[15vw] overflow-hidden text-ellipsis">
                          {item.id}
                        </td>
                        <td className=" py-2 gap-x-3 hover:text-blue-800 hover:underline hover:cursor-pointer px-6 whitespace-nowrap max-w-[300px] overflow-hidden text-ellipsis">
                          {item.job_title}
                        </td>

                        <td
                          onClick={() => handleOpenDrawer(item)}
                          className=" py-2 gap-x-3 hover:text-blue-800 hover:underline hover:cursor-pointer px-6 whitespace-nowrap max-w-[300px] overflow-hidden text-ellipsis"
                        >
                          {item.name}
                        </td>

                        <td className="px-6  whitespace-nowrap max-w-[200px] overflow-hidden text-ellipsis">
                          {item.phone}
                        </td>
                        <td className="px-6    whitespace-nowrap max-w-[200px] overflow-hidden text-ellipsis">
                          {item.email}
                        </td>
                        <td className="px-6    whitespace-nowrap max-w-[200px] overflow-hidden text-ellipsis">
                          {item.emp_type}
                        </td>
                        <td className="px-6    whitespace-nowrap max-w-[200px] overflow-hidden text-ellipsis">
                          {item.work_mode}
                        </td>
                        <td className="px-6    whitespace-nowrap max-w-[200px] overflow-hidden text-ellipsis">
                          {item.city}
                        </td>
                        <td className="px-6    whitespace-nowrap max-w-[200px] overflow-hidden text-ellipsis">
                          {(item.min_pay / 100000).toFixed(1)}L -{" "}
                          {(item.max_pay / 100000).toFixed(1)}L
                        </td>

                        <td className="px-6 py-2 md:sticky md:right-0 md:bg-white whitespace-nowrap">
                          <div className="flex flex-row gap-4">
                            {item.docs && item.docs.length > 0 ? (
                              <div>
                                {item.docs.map((item, index) => (
                                  <IconButton
                                    title={item.originalname}
                                    //onClick={() => openDoc()}
                                    type="submit"
                                    edge="start"
                                  >
                                    <a
                                      href={
                                        IMAGE_PATH +
                                        item.fieldname +
                                        "/" +
                                        item.filename
                                      }
                                      target="_blank"
                                      rel="noopener noreferrer"
                                    >
                                      <File size={24} />
                                    </a>
                                  </IconButton>
                                ))}
                              </div>
                            ) : null}
                          </div>
                        </td>
                        <td className="px-6 py-2 md:sticky md:right-0 md:bg-white whitespace-nowrap">
                          <div className="flex flex-row gap-4">
                            <IconButton
                              title="Start chat"
                              // onClick={() => handleClick()}
                              type="submit"
                              edge="start"
                            >
                              <AddChatUserDialog
                                sender={item.uid}
                                receiver={item.mid}
                                data={<Send size={24} />}
                              />
                            </IconButton>
                            <IconButton
                              title="View this job"
                              onClick={() => handleClick(item.jub_id)}
                              type="submit"
                              edge="start"
                            >
                              <SquareArrowOutUpRight size={24} />
                            </IconButton>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {appliedJobs.map((data, index) => (
                  <div className="block lg:hidden  lg:mt-0">
                    <div className="w-[95vw] p-4 border rounded-lg shadow-sm   bg-white">
                      {/* Property ID and Location */}
                      <div className="flex justify-between items-center">
                        <span className="text-blue-600 font-semibold text-sm">
                          {data != null ? data.id : ""}
                        </span>
                        <div className="flex flex-row gap-3">
                          <div className="flex items-center space-x-2 bg-gray-200 text-gray-700 px-2 py-1 rounded-full text-xs">
                            <FaMapMarkerAlt className="text-gray-600" />
                            <span>{data != null ? data.city : ""}</span>
                          </div>
                        </div>
                      </div>

                      {/* Property Title */}
                      <h2 className="font-semibold text-lg mt-2">
                        {data != null ? data.job_title : ""}
                      </h2>

                      {data.skills &&
                      data.skills.skills &&
                      data.skills.skills.length > 0 ? (
                        <div className="flex flex-wrap text-xs text-blue-600 gap-2 mt-2">
                          {data.skills.skills.length > 0 && (
                            <div className="w-full   rounded-lg">
                              <div className="flex flex-wrap text-xs text-blue-600 mt-1 gap-2">
                                {data.skills.skills.map((itemx, index) => (
                                  <span className="bg-blue-100  text-gray-900 px-3 py-1 rounded-full">
                                    {itemx}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      ) : null}

                      {/* Price Details */}
                      <div className="mt-4 flex flex-row justify-between border-t pt-2 text-sm">
                        <div className="flex flex-col">
                          <span className="font-medium text-gray-600">
                            Salary Range:
                          </span>
                          <span className="font-semibold text-black">
                            ₹ {(data.min_pay / 100000).toFixed(1)}L -{" "}
                            {(data.max_pay / 100000).toFixed(1)}L
                          </span>
                        </div>

                        <div className="flex flex-col">
                          {/* <span className="font-medium text-gray-600">
                            SBUA:
                          </span>
                          <span className="font-semibold text-black">
                            {data != null ? data.sbua + " sq ft" : "-"}
                          </span> */}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div
                style={{
                  justifyContent: "center",
                  //backgroundColor: "black",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                }}
              >
                <img
                  style={{
                    marginTop: 15,
                    width: "10vw",
                  }}
                  alt=""
                  src={ErrorImage}
                />
                <div
                  style={{
                    marginTop: 30,
                    fontSize: 18,
                  }}
                >
                  Zero record found in database
                </div>
                <div
                  style={{
                    marginTop: 10,
                    fontSize: 15,
                  }}
                >
                  Try a different query or filter
                </div>
              </div>
            )}
          </div>

          {appliedJobs.length > 0 ? (
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginTop: 20,
                alignItems: "center",
              }}
            >
              <div
                style={{
                  marginTop: 15,
                  marginLeft: 15,
                  marginBottom: 10,
                  fontSize: 16,
                }}
              >
                Showing {appliedJobs.length} of {totalAppliedJobs}
              </div>
              <div>
                <Pagination
                  currentPage={currentPage}
                  totalPages={Math.ceil(totalAppliedJobs / 10)}
                  onPageChange={handlePageChange}
                />
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </>
  );
};

export default AppliedCandidates;
