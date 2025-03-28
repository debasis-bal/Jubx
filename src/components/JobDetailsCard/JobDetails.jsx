import React, { useState, useEffect, useContext } from "react";
import jubsContext from "../../context/JUBSContext/JUBSContext";
import companylogo from "../../assets/images/Sobha.png";
import { IMAGE_PATH, PRIMARY_COLOR } from "../../constant";
import { useNavigate } from "react-router-dom";
import { FaHeart } from "react-icons/fa6";
import { FaRegHeart } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import LoginImg from "../../assets/images/LoginImage.png";
import { IconButton } from "@mui/material";

import {
  BriefcaseBusiness,
  Check,
  Clock8,
  FileChartColumn,
  GitFork,
  GraduationCap,
  Hotel,
  LaptopMinimalCheck,
  MapPin,
  MessageCircleMore,
  MoonStar,
  PencilLine,
  Send,
  TicketPercent,
  UsersRound,
  Heart,
  X,
} from "lucide-react";
import { FaBriefcase, FaMapMarkerAlt, FaRegSave } from "react-icons/fa";
import { MdAttachMoney } from "react-icons/md";
import { IoDocumentTextOutline } from "react-icons/io5";
import { useParams } from "react-router-dom";
import Pagination from "../Pagination";
import TimeAgo from "./TimeAgo";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const JobDetails = () => {
  const context = useContext(jubsContext);

  const { getJobById, job, addToBookmark } = context;

  const [selectedDetail, setSelectedDetail] = useState(null);

  const { slug } = useParams();
  const [isExpanded, setIsExpanded] = useState(false);
  const [isExpanded2, setIsExpanded2] = useState(false);
  const [isExpanded3, setIsExpanded3] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    getJobById({ id: slug });
  }, []);

  const [selectedJob, setSelectedJob] = useState(null);

  const JobDetails1 = async (id) => {
    setSelectedJob(`/job_details/${id}`, "_blank");
  };

  const JobDetails2 = async (id) => {
    getJobById({ id: id });
  };

  const [jobsx, setjobsx] = useState([]);

  // const [project, setProject] = useState(null);

  useEffect(() => {
    const projectData = localStorage.getItem("similarProject");
    if (projectData) {
      // console.log(JSON.parse(projectData))
      setjobsx(JSON.parse(projectData));
      // localStorage.removeItem('projectData'); // Optionally remove it after retrieving
    }
  }, []);

  const handleCopy = (data) => {
    navigator.clipboard.writeText("https://jubs.in/job_details/" + data);
    toast.success("Copied to clipboard!");
  };

  const [isSelected, setIsSelected] = useState(false);

  const addBookmark = (job) => {
    addToBookmark({ jub_id: job.id, page: 0 });
  };

  const [showLoginDialog, setShowLoginDialog] = useState(false);

  const handleClick = (path) => {
    // Add your click event logic here
    // getAvailableFilters();

    navigate(path);
  };

  const handleCheckLogin = () => {
    if (JSON.parse(localStorage.getItem("me"))) {
      console.log("User  ID:", JSON.parse(localStorage.getItem("me")).id);
      console.log(job);
      addBookmark(job);
    } else {
      console.log("User is not logged in");
      setShowLoginDialog(true);
    }
  };

  const handleApply = async (jub_id) => {
    if (
      Array.isArray(job.applicants) &&
      job.applicants.includes(JSON.parse(localStorage.getItem("me")).id)
    ) {
    } else {
      if (JSON.parse(localStorage.getItem("me")).is_manager === 0) {
        const queryParams = new URLSearchParams({
          job_id: jub_id,
        }).toString();

        navigate(`/apply-job?${queryParams}`);
      } else {
        toast.error("Only candidate can apply to job");
      }
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto mt-10 h-auto mb-10">
      <ToastContainer position="top-center" />
      <div className="flex flex-row relative gap-4">
        <div className="w-full">
          <div className="sticky top-20">
            {job ? (
              <div>
                <div>
                  <div
                    style={{
                      //   maxWidth: "50vw",
                      padding: "1rem",
                      backgroundColor: "#f4f2f6",
                      borderRadius: "10px",
                      boxShadow: "20px 20px 30px rgba(0, 0, 0, 0.05)",
                    }}
                  >
                    <div className="flex flex-row justify-between items-center">
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "row",
                          alignItems: "center",
                        }}
                      >
                        {job.c_image ? (
                          <img
                            className="rounded-md"
                            style={{
                              height: "60px",
                              width: "60px",
                            }}
                            src={IMAGE_PATH + job.c_image}
                            alt=""
                          />
                        ) : null}
                        <div className="ml-2">
                          <h1
                            style={{
                              fontSize: "18px",
                              fontWeight: "bold",
                            }}
                          >
                            {job.job_title}
                          </h1>
                          <h1
                            style={{
                              fontSize: "16px",
                              color: "black",
                            }}
                          >
                            {job.c_name}
                          </h1>
                        </div>
                      </div>

                      <div className="flex flex-row justify-center items-center gap-4">
                        <div className="border border-gray-400 border-2   rounded-full p-1 flex justify-center items-center">
                          <IconButton
                            type="submit"
                            color="black"
                            onClick={() => handleCopy(job.id)}
                          >
                            <Send size={24} />
                          </IconButton>
                        </div>

                        {job.is_bookmarked === 1 ? (
                          <div className="  rounded-full p-1 flex justify-center items-center">
                            <IconButton
                              type="submit"
                              color="black"
                              // onClick={() => handleCopy(job.id)}
                            >
                              <FaHeart size={22} color="red" />
                            </IconButton>
                          </div>
                        ) : (
                          <div
                            onClick={() => handleCheckLogin()}

                            // onClick={() => {
                            //   // setShowLoginDialog(true);
                            //   // addBookmark(job);
                            //   handleCheckLogin()
                            // }}
                          >
                            <IconButton>
                              <FaRegHeart size={22} />
                            </IconButton>
                          </div>
                        )}
                      </div>
                    </div>

                    <div
                      style={{
                        marginTop: "1rem",
                        fontSize: "0.875rem",
                        lineHeight: "1.25rem",
                        display: "flex",
                        flexDirection: "row",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "row",
                          gap: "5px",
                        }}
                      >
                        <div>
                          <MapPin size={20} />
                        </div>
                        <h1
                          style={{
                            color: "gray",
                            fontSize: "16px",
                          }}
                        >
                          {job.city} / {job.state}
                        </h1>
                      </div>
                    </div>

                    <div
                      style={{
                        display: "flex",
                        flexDirection: "row",
                        marginTop: "5px",
                        gap: "4px",
                      }}
                    >
                      <h1>
                        <TicketPercent size={20} />
                      </h1>
                      <h1
                        style={{
                          color: "gray",
                          fontSize: "16px",
                        }}
                      >
                        {(job.min_pay / 100000).toFixed(1)}L -{" "}
                        {(job.max_pay / 100000).toFixed(1)}L
                      </h1>
                    </div>

                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        columnGap: "1rem",
                        flexShrink: 0,
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "row",
                          gap: "10px",
                        }}
                      >
                        <div className="flex flex-wrap items-center  gap-4 mt-5">
                          {/* <span
                            style={{
                              color: PRIMARY_COLOR,
                              border: "1px solid gray",
                              display: "flex",
                              flexDirection: "row",
                              alignItems: "center",
                            }}
                            className="text-xs p-1 py-0.5 rounded-md text-red-600 gap-1"
                          >
                            <div>
                              {" "}
                              <Hotel size={16} />
                            </div>
                            <div>{job.work_mode}</div>
                          </span> */}
                          <span className="bg-blue-200 text-gray-900 text-xs px-3 py-1 rounded-full">
                            {job.work_mode}
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-4 mt-5">
                          {/* <span
                            style={{
                              color: PRIMARY_COLOR,
                              border: "1px solid gray",
                              display: "flex",
                              flexDirection: "row",
                              alignItems: "center",
                            }}
                            className="text-xs px-1 py-0.5 rounded-md text-red-600 gap-1"
                          >
                            <div>
                              <LaptopMinimalCheck size={16} />
                            </div>
                            <div>{job.emp_type}</div>
                          </span> */}
                          <span className="bg-blue-200 text-gray-900 text-xs px-3 py-1 rounded-full">
                            {job.emp_type}
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-4 mt-5">
                          {/* <span
                            style={{
                              color: PRIMARY_COLOR,
                              border: "1px solid gray",
                              display: "flex",
                              flexDirection: "row",
                              alignItems: "center",
                            }}
                            className="text-xs px-1 py-0.5 rounded-md text-red-600 gap-1"
                          >
                            <div>
                              <BriefcaseBusiness size={16} />
                            </div>
                            <div>{job.experience_level}</div>
                          </span> */}
                          <span className="bg-blue-200 text-gray-900 text-xs px-3 py-1 rounded-full">
                            {job.experience_level}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-row mt-2 gap-1 justify-between mt-6">
                      <div
                        className=""
                        style={{
                          display: "flex",
                          flexDirection: "row",
                          gap: "10px",
                          alignItems: "center",
                        }}
                      >
                        <UsersRound size={18} />
                        <h1>
                          {Array.isArray(job.applicants)
                            ? job.applicants.length
                            : 0}{" "}
                          applicants
                        </h1>
                      </div>

                      <div style={{}}>
                        <button
                          onClick={() => handleApply(job.id)}
                          style={{
                            backgroundColor:
                              Array.isArray(job.applicants) &&
                              job.applicants.includes(
                                JSON.parse(localStorage.getItem("me")).id
                              )
                                ? "gray"
                                : PRIMARY_COLOR,
                            borderRadius: "5px",
                            color: "white",
                          }}
                          className="text-md font-semibold px-6 py-2 "
                        >
                          {Array.isArray(job.applicants) &&
                          job.applicants.includes(
                            JSON.parse(localStorage.getItem("me")).id
                          )
                            ? "Already applied"
                            : "Apply"}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    height: "auto",
                    // backgroundColor: "#f4f2f6",

                    // backgroundColor: "#f5f9fe",
                    marginTop: "40px",
                    borderRadius: "10px",
                    padding: "20px",
                  }}
                >
                  <div className="bg-[#f4f2f6] rounded-lg p-4">
                    <div
                      style={{
                        height: "auto",
                        borderRadius: "10px",
                        // backgroundColor: "#f5f9fe",

                        // backgroundColor: "#f4f2f6",
                    
                      }}
                    >
                      <div
                        style={{
                          height: "auto",
                          borderRadius: "10px",
                          // backgroundColor: "#f5f9fe",

                          // backgroundColor: "#f4f2f6",
                        }}
                      >
                        <h1
                          style={{
                            fontSize: "18px",
                            fontWeight: "bold",
                          }}
                        >
                          Job Description
                        </h1>
                        <p
                          className="whitespace-pre-line"
                          style={{
                            paddingTop: "10px",
                          }}
                        >
                          {isExpanded
                            ? job.jd
                            : job.jd.slice(0, 400) +
                              (job.jd.length > 400 ? "..." : "")}
                          {job.jd.length > 400 && (
                            <button
                              onClick={() => setIsExpanded(!isExpanded)}
                              className="text-blue-500 hover:underline ml-2"
                            >
                              {isExpanded ? "Show Less" : "Show More"}
                            </button>
                          )}
                        </p>
                      </div>
                    </div>

                    {/* <hr
                      style={{
                        border: "1px solid #ccc",
                        margin: "20px 0",
                      }}
                    /> */}

                    <div
                      style={{
                        marginTop: "20px",
                        display: "flex",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: "5px",
                        }}
                      >
                        <div className="flex flex-row">
                          <Check />

                          <h1
                            style={{
                              fontSize: "18px",
                              fontWeight: "bold",
                            }}
                          >
                            Benefits include:{" "}
                          </h1>
                        </div>
                        <p
                          className="whitespace-pre-line"
                          // style={{
                          //   display: "flex",
                          //   flexDirection: "column",
                          // }}
                        >
                          {isExpanded2
                            ? job.benifits
                            : job.benifits.slice(0, 400) +
                              (job.benifits.length > 400 ? "..." : "")}
                          {job.benifits.length > 400 && (
                            <button
                              onClick={() => setIsExpanded2(!isExpanded2)}
                              className="text-blue-500 hover:underline ml-2"
                            >
                              {isExpanded2 ? "Show Less" : "Show More"}
                            </button>
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                  <hr
                    style={{
                      border: "1px solid #ccc",
                      margin: "20px 0",
                    }}
                  />

                  <div className="bg-[#f4f2f6] rounded-lg p-2">
                    <div className="bg-white shadow-lg rounded-xl p-6 max-w-7xl mx-auto border border-gray-200">
                      <h1 className="text-xl font-semibold text-gray-800 border-b-2 border-blue-500 pb-2 w-fit">
                        Job Role
                      </h1>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                        {/* Department */}
                        <div className="flex items-center gap-3 bg-blue-50 p-4 rounded-lg shadow-sm">
                          <div className="bg-blue-500 text-white p-2 rounded-full">
                            <FileChartColumn size={20} />
                          </div>
                          <div>
                            <h2 className="text-gray-500 text-sm font-medium">
                              Department
                            </h2>
                            <p className="text-gray-900 font-semibold">
                              {job.category}
                            </p>
                          </div>
                        </div>

                        {/* Role / Category */}
                        <div className="flex items-center gap-3 bg-green-50 p-4 rounded-lg shadow-sm">
                          <div className="bg-green-500 text-white p-2 rounded-full">
                            <GitFork size={20} />
                          </div>
                          <div>
                            <h2 className="text-gray-500 text-sm font-medium">
                              Role / Category
                            </h2>
                            <p className="text-gray-900 font-semibold">
                              {job.job_title}
                            </p>
                          </div>
                        </div>

                        {/* Employment Type */}
                        <div className="flex items-center gap-3 bg-yellow-50 p-4 rounded-lg shadow-sm">
                          <div className="bg-yellow-500 text-white p-2 rounded-full">
                            <Clock8 size={20} />
                          </div>
                          <div>
                            <h2 className="text-gray-500 text-sm font-medium">
                              Employment Type
                            </h2>
                            <p className="text-gray-900 font-semibold">
                              {job.emp_type}
                            </p>
                          </div>
                        </div>

                        {/* Shift */}
                        <div className="flex items-center gap-3 bg-purple-50 p-4 rounded-lg shadow-sm">
                          <div className="bg-purple-500 text-white p-2 rounded-full">
                            <MoonStar size={20} />
                          </div>
                          <div>
                            <h2 className="text-gray-500 text-sm font-medium">
                              Mode
                            </h2>
                            <p className="text-gray-900 font-semibold">
                              {job.work_mode}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div
                      style={{
                        background: "#ffffff",
                        borderRadius: "12px",
                        boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
                        padding: "10px",
                        margin: "6px",
                        // maxWidth: "650px",
                        border: "1px solid #e5e7eb",
                      }}
                      className="max-w-7xl mx-auto"
                    >
                      <h1 className="text-xl font-semibold text-gray-800 border-b-2 border-blue-500 pb-2 w-fit">
                        Job Requirement
                      </h1>

                      <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-4">
                        {[
                          {
                            icon: <BriefcaseBusiness size={20} />,
                            label: "Experience",
                            value: job.years_of_experience,
                          },
                          {
                            icon: <GitFork size={20} />,
                            label: "Past Role/Category",
                            value: job.job_title,
                          },
                          {
                            icon: <GraduationCap size={20} />,
                            label: "Education",
                            value: "Graduate",
                          },
                          {
                            icon: <MessageCircleMore size={20} />,
                            label: "English Level",
                            value: "Good English",
                          },
                        ].map((item, index) => (
                          <div
                            key={index}
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "12px",
                              padding: "15px",
                              background: "#f9fafb",
                              borderRadius: "8px",
                              boxShadow: "0 2px 6px rgba(0, 0, 0, 0.05)",
                            }}
                          >
                            <div
                              style={{
                                color: "#2563eb",
                                background: "#dbeafe",
                                padding: "8px",
                                borderRadius: "6px",
                              }}
                            >
                              {item.icon}
                            </div>
                            <div>
                              <h1
                                style={{
                                  color: "#6b7280",
                                  fontSize: "14px",
                                  fontWeight: "500",
                                }}
                              >
                                {item.label}
                              </h1>
                              <p
                                style={{
                                  fontSize: "16px",
                                  color: "#111827",
                                  marginTop: "4px",
                                  fontWeight: "500",
                                }}
                              >
                                {item.value}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>

                      {job.skills.skills.length > 0 && (
                        <div className="mt-6">
                          <div className="flex items-center gap-2 mb-3">
                            <PencilLine size={22} className="text-gray-500" />
                            <h1 className="text-gray-700 text-lg font-semibold">
                              Skills
                            </h1>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {job.skills.skills.map((skill, index) => (
                              <span
                                key={index}
                                className="bg-blue-200 text-gray-900 px-3 py-1 rounded-full text-sm"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <hr
                    style={{
                      border: "1px solid #ccc",
                      margin: "20px 0",
                    }}
                  />
                  <div className="bg-[#f4f2f6] rounded-lg p-2">
                    <div>
                      <h1
                        style={{
                          fontSize: "18px",
                          fontWeight: "bold",
                        }}
                      >
                        Hiring Manager
                      </h1>

                      <div
                        style={{
                          //   maxWidth: "50vw",
                          padding: "1rem",
                          // backgroundColor: "#f4f2f6",
                          // backgroundColor: "#f5f9fe",

                          borderRadius: "10px",
                          boxShadow: "20px 20px 30px rgba(0, 0, 0, 0.05)",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "row",
                            alignItems: "center",
                          }}
                        >
                          {job.c_image ? (
                            <img
                              className="rounded-md"
                              style={{
                                height: "50px",
                                width: "70px",
                              }}
                              src={IMAGE_PATH + job.c_image}
                              alt=""
                            />
                          ) : null}

                          <div className="ml-2">
                            <h1
                              style={{
                                fontSize: "18px",
                                fontWeight: "bold",
                              }}
                            >
                              {job.c_name}
                            </h1>
                            <h1
                              style={{
                                fontSize: "16px",
                                color: "gray",
                              }}
                            >
                              <div className="flex flex-row gap-1 items-center">
                                <Check size={18} />
                                <h1>Active</h1>
                              </div>
                            </h1>
                          </div>
                        </div>

                        <div
                          style={{
                            marginTop: "1rem",
                          }}
                        >
                          <h1>Address</h1>
                          <div
                            style={{
                              fontSize: "0.875rem",
                              lineHeight: "1.25rem",
                              display: "flex",
                              flexDirection: "row",
                            }}
                          >
                            <div
                              style={{
                                display: "flex",
                                flexDirection: "row",
                                gap: "5px",
                              }}
                            >
                              <div>
                                <MapPin size={20} />
                              </div>
                              <h1
                                style={{
                                  color: "gray",
                                  fontSize: "16px",
                                }}
                              >
                                {job.city} / {job.state}
                              </h1>
                            </div>
                          </div>
                        </div>

                        <div
                          style={{
                            marginTop: "1rem",
                          }}
                        >
                          <h1
                            style={{
                              fontSize: "18px",
                              color: "black",
                              fontWeight: "bold",
                            }}
                          >
                            <u>About us</u>
                          </h1>
                          {isExpanded3
                            ? job.c_about
                            : job.c_about.slice(0, 400) +
                              (job.c_about.length > 400 ? "..." : "")}
                          {job.c_about.length > 400 && (
                            <button
                              onClick={() => setIsExpanded3(!isExpanded3)}
                              className="text-blue-500 hover:underline ml-2"
                            >
                              {isExpanded3 ? "Show Less" : "Show More"}
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </div>

        <div className=" hidden lg:block ">
          {jobsx && jobsx.length > 0 ? (
            <div className="w-full ">
              {jobsx.map((project, index) => (
                <div
                  className="max-w-lg p-4 bg-white shadow-md rounded-lg border mb-2 hover:border-[#2a5297]"
                  // onClick={() => JobDetails1(project.id)}
                  onClick={() => JobDetails2(project.id)}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h2 className="text-lg font-semibold">
                        {project.job_title}
                      </h2>
                    </div>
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
                    {/* <img height={50} width={50} src={companylogo} alt="" /> */}
                  </div>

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

                  <div className="flex items-center text-gray-700 text-sm mt-3 overflow-hidden whitespace-nowrap text-ellipsis">
                    <IoDocumentTextOutline className="mr-2 flex-shrink-0" />
                    <span className="overflow-hidden text-ellipsis whitespace-nowrap w-full">
                      {project.jd}
                    </span>
                  </div>

                  {project.skills &&
                  project.skills.skills &&
                  project.skills.skills.length > 0 ? (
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
                  ) : null}

                  <div className="flex justify-between items-center text-gray-500 text-xs mt-3">
                    <TimeAgo timestamp={project.updated_at} />

                    {/* <div className="flex flex-row items-center gap-2 border px-3 py-2 rounded-md border-[#2a5297] text-[#border-[#2a5297]">
                      <Save size={20}/>
                      <div onClick={() => JobDetails2(project.id)}>View</div>
                    </div> */}
                  </div>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </div>

      {showLoginDialog && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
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

export default JobDetails;
