import React, { useState, useEffect, useContext } from "react";
import jubsContext from "../../context/JUBSContext/JUBSContext";
import companylogo from "../../assets/images/Sobha.png";
import { PRIMARY_COLOR } from "../../constant";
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
  Share2,
  TicketPercent,
  UsersRound,
} from "lucide-react";
import { FaBriefcase, FaMapMarkerAlt, FaRegSave } from "react-icons/fa";
import { MdAttachMoney } from "react-icons/md";
import { IoDocumentTextOutline } from "react-icons/io5";
import { useParams } from "react-router-dom";

const JobDetails = () => {
  const context = useContext(jubsContext);
  const { getJobById, job } = context;

  const candidateList = [
    {
      logoImg: "companylogo",
      role: "Sr sales Manager",
      company_Name: "NTT India",
      location: "Jagatsinghpur / odisha",
    },
  ];
  // const jobrole = [
  //   {
  //     logo: <FileChartColumn size={20} />,
  //     tittle: "Department",
  //     type: "Sr Sales Manager",
  //   },
  //   {
  //     logo: <GitFork size={20} />,
  //     tittle: "Role / Category",
  //     type: "Sr Sales Manager",
  //   },
  //   {
  //     logo: <Clock8 size={20} />,
  //     tittle: "Employement type",
  //     type: "Full Time",
  //   },
  //   {
  //     logo: <MoonStar size={20} />,
  //     tittle: "Shift",
  //     type: "Day Shift",
  //   },
  // ];

  const jobrequirements = [
    {
      logo: <BriefcaseBusiness size={20} />,
      tittle: "Experience",
      type: "min.1 Year",
    },
    {
      logo: <GitFork size={20} />,
      tittle: "Past Role/Category",
      type: "Sales Manager",
    },
    {
      logo: <GraduationCap size={22} />,
      tittle: "Education",
      type: "Graduate",
    },
    {
      logo: <PencilLine size={20} />,
      tittle: "Skills",
      type: "Sales",
    },
    {
      logo: <MessageCircleMore size={20} />,
      tittle: "English level",
      type: "Good english",
    },
    {
      logo: <UsersRound size={20} />,
      tittle: "Gender",
      type: "Male",
    },
  ];
  const [selectedDetail, setSelectedDetail] = useState(null);

  const { slug } = useParams();

  useEffect(() => {
    getJobById({ id: slug });
  }, []);

  // useEffect(() => {
  //   // if (localStorage.getItem("token")) {
  //   // getAllJOBS({ page: 1 });
  //   getById()
  //   // } else {
  //   // }

  //   // eslint-disable-next-line
  // }, []);
  const { getAllJOBS, jobsx, getById } = context;
  useEffect(() => {
    // if (localStorage.getItem("token")) {
    getAllJOBS({ page: 1 });
    // getById();
    // } else {
    // }

    // eslint-disable-next-line
  }, []);

  const [selectedJob, setSelectedJob] = useState(null);


  const JobDetails1 = async (id) => {
    // if (
    //   propertyx &&
    //   propertyx.aminities &&
    //   propertyx.aminities.aminities.length > 0
    // ) {
    //   await getAssetAmenities({ ids: propertyx.aminities.aminities });
    // }
    console.log("hiii")
    console.log(id)
    setSelectedJob(`/job_details/${id}`, "_blank");
  };
  // const JobDetails1 = (id) => {
  //   console.log("hii")
  //   const job = jobsx.find((item) => item.id === id);
  //   setSelectedJob(job);
  // };
  return (
    <div className="w-full max-w-7xl mx-auto mt-10 h-auto mb-10">
      <div className="flex flex-row gap-4">
        <div className="w-full md:w-[40vw]">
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
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "row",
                        alignItems: "center",
                      }}
                    >
                      <img
                        style={{
                          height: "60px",
                          width: "60px",
                        }}
                        src={companylogo}
                        alt=""
                      />
                      <div>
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
                            color: "gray",
                          }}
                        >
                          NTT India
                        </h1>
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
                        Not disclosed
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
                          gap: "20px",
                        }}
                      >
                        <div className="flex flex-wrap items-center gap-4 mt-5">
                          <span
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
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-4 mt-5">
                          <span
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
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-4 mt-5">
                          <span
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
                          </span>
                        </div>
                      </div>
                    </div>
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "row",
                        justifyContent: "space-between",
                        marginTop: "10px",
                      }}
                    >
                      <button
                        style={{
                          width: "25vw",
                          backgroundColor: PRIMARY_COLOR,
                          borderRadius: "5px",
                          color: "white",
                        }}
                      >
                        Apply for job
                      </button>

                      <button
                        style={{
                          fontSize: "0.75rem",
                          lineHeight: "1rem",
                          border: `1px solid ${PRIMARY_COLOR}`,
                          // backgroundColor: "rgb(17, 24, 39)",
                          fontWeight: 500,
                          borderRadius: "0.5rem",
                          color: PRIMARY_COLOR,
                          fontWeight: "bold",
                          padding: "0.625rem 1rem",
                          // border: "none",

                          display: "flex",
                          flexDirection: "row",
                          alignItems: "center",
                          gap: "5px",
                        }}
                      >
                        <Share2 size={16} />
                        Share
                      </button>
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    height: "auto",
                    backgroundColor: "#f4f2f6",

                    // backgroundColor: "#f5f9fe",
                    marginTop: "40px",
                    borderRadius: "10px",
                    padding: "20px",
                  }}
                >
                  <div
                    style={{
                      height: "auto",
                      borderRadius: "10px",
                      backgroundColor: "#f5f9fe",

                      // backgroundColor: "#f4f2f6",
                      padding: "20px",
                    }}
                  >
                    <h1
                      style={{
                        fontSize: "18px",
                        fontWeight: "bold",
                      }}
                    >
                      Job highlights
                    </h1>

                    <div
                      style={{
                        paddingTop: "20px",
                        display: "flex",
                        flexDirection: "row",
                        gap: "10px",
                        alignItems: "center",
                      }}
                    >
                      <UsersRound size={18} />
                      <h1>170 applicants</h1>
                    </div>

                    <div
                      style={{
                        marginTop: "20px",
                        display: "flex",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "row",
                          gap: "5px",
                        }}
                      >
                        <Check />
                        <h1>Benefits include:</h1>
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                          }}
                        >
                          Annual Bonus, PF, Travel Allowance (TA), Health
                          Insurance
                        </div>
                      </div>
                    </div>
                  </div>

                  <hr
                    style={{
                      border: "1px solid #ccc",
                      margin: "20px 0",
                    }}
                  />

                  <div>
                    <h1
                      style={{
                        fontSize: "18px",
                        fontWeight: "bold",
                      }}
                    >
                      Job Description
                    </h1>
                    <p
                      style={{
                        paddingTop: "10px",
                      }}
                    >
                      Handling Sales & Operation At branch of banking products
                      to clients. Products might include either Gold loan,
                      Personal loans, Home loans,Auto Loans ,vehicle Loans
                      Mortgage, Loans, Or other allied products or all of these.
                    </p>
                    <div
                      style={{
                        paddingTop: "10px",
                      }}
                    >
                      <li>
                        Prospecting and identifying new leads and pitching to
                        the clients.
                      </li>
                      <li>
                        {" "}
                        Providing client service to existing customers. They are
                        required to manage all aspects of customer relationships
                      </li>
                      <li> Corporate sales to get premium and HNI clients</li>
                      <li>
                        {" "}
                        Strategizing & implementing ways to achieve sales
                        targets.
                      </li>
                    </div>
                  </div>
                  <hr
                    style={{
                      border: "1px solid #ccc",
                      margin: "20px 0",
                    }}
                  />

                  <div>
                    <h1
                      style={{
                        fontSize: "18px",
                        fontWeight: "bold",
                      }}
                    >
                      Job role
                    </h1>

                    <div className="grid sm:grid-cols-1 md:grid-cols-2 ">
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "row",
                          alignItems: "center",
                          gap: "10px",
                          paddingTop: "10px",
                        }}
                      >
                        <div>
                          <FileChartColumn size={20} />
                        </div>
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            paddingTop: "12px",
                          }}
                        >
                          <h1
                            style={{
                              color: "gray",
                              fontSize: "16px",
                            }}
                          >
                            <h1>Department</h1>
                          </h1>
                          <p
                            style={{
                              fontSize: "14px",
                            }}
                          >
                            {job.job_title}
                          </p>
                        </div>
                      </div>

                      <div
                        style={{
                          display: "flex",
                          flexDirection: "row",
                          alignItems: "center",
                          gap: "10px",
                          paddingTop: "10px",
                        }}
                      >
                        <div>
                          <GitFork size={20} />
                        </div>
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            paddingTop: "12px",
                          }}
                        >
                          <h1
                            style={{
                              color: "gray",
                              fontSize: "16px",
                            }}
                          >
                            <h1>Role / Category</h1>
                          </h1>
                          <p
                            style={{
                              fontSize: "14px",
                            }}
                          >
                            {job.job_title}
                          </p>
                        </div>
                      </div>

                      <div
                        style={{
                          display: "flex",
                          flexDirection: "row",
                          alignItems: "center",
                          gap: "10px",
                          paddingTop: "10px",
                        }}
                      >
                        <div>
                          <Clock8 size={20} />
                        </div>
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            paddingTop: "12px",
                          }}
                        >
                          <h1
                            style={{
                              color: "gray",
                              fontSize: "16px",
                            }}
                          >
                            <h1>Employement type</h1>
                          </h1>
                          <p
                            style={{
                              fontSize: "14px",
                            }}
                          >
                            {job.emp_type}
                          </p>
                        </div>
                      </div>

                      <div
                        style={{
                          display: "flex",
                          flexDirection: "row",
                          alignItems: "center",
                          gap: "10px",
                          paddingTop: "10px",
                        }}
                      >
                        <div>
                          <MoonStar size={20} />
                        </div>
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            paddingTop: "12px",
                          }}
                        >
                          <h1
                            style={{
                              color: "gray",
                              fontSize: "16px",
                            }}
                          >
                            <h1>Shift</h1>
                          </h1>
                          <p
                            style={{
                              fontSize: "14px",
                            }}
                          >
                            Night/Day
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <hr
                    style={{
                      border: "1px solid #ccc",
                      margin: "20px 0",
                    }}
                  />

                  <div>
                    <h1
                      style={{
                        fontSize: "18px",
                        fontWeight: "bold",
                      }}
                    >
                      Job requirements
                    </h1>

                    <div className="grid sm:grid-cols-1 md:grid-cols-2 ">
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "row",
                          alignItems: "center",
                          gap: "10px",
                          paddingTop: "10px",
                        }}
                      >
                        <div>
                          {" "}
                          <BriefcaseBusiness size={20} />
                        </div>
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            paddingTop: "12px",
                          }}
                        >
                          <h1
                            style={{
                              color: "gray",
                              fontSize: "16px",
                            }}
                          >
                            Experience
                          </h1>
                          <p
                            style={{
                              fontSize: "14px",
                            }}
                          >
                            {job.years_of_experience}
                          </p>
                        </div>
                      </div>

                      <div
                        style={{
                          display: "flex",
                          flexDirection: "row",
                          alignItems: "center",
                          gap: "10px",
                          paddingTop: "10px",
                        }}
                      >
                        <div>
                          {" "}
                          <GitFork size={20} />
                        </div>
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            paddingTop: "12px",
                          }}
                        >
                          <h1
                            style={{
                              color: "gray",
                              fontSize: "16px",
                            }}
                          >
                            Past Role/Category
                          </h1>
                          <p
                            style={{
                              fontSize: "14px",
                            }}
                          >
                            {job.job_title}
                          </p>
                        </div>
                      </div>

                      <div
                        style={{
                          display: "flex",
                          flexDirection: "row",
                          alignItems: "center",
                          gap: "10px",
                          paddingTop: "10px",
                        }}
                      >
                        <div>
                          {" "}
                          <GraduationCap size={20} />
                        </div>
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            paddingTop: "12px",
                          }}
                        >
                          <h1
                            style={{
                              color: "gray",
                              fontSize: "16px",
                            }}
                          >
                            Education
                          </h1>
                          <p
                            style={{
                              fontSize: "14px",
                            }}
                          >
                            Graduate
                          </p>
                        </div>
                      </div>

                      <div
                        style={{
                          display: "flex",
                          flexDirection: "row",
                          alignItems: "center",
                          gap: "10px",
                          paddingTop: "10px",
                        }}
                      >
                        <div>
                          {" "}
                          <PencilLine size={20} />
                        </div>
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            paddingTop: "12px",
                          }}
                        >
                          <h1
                            style={{
                              color: "gray",
                              fontSize: "16px",
                            }}
                          >
                            Skills
                          </h1>
                          <p
                            style={{
                              fontSize: "14px",
                            }}
                          >
                            Sales
                          </p>
                        </div>
                      </div>

                      <div
                        style={{
                          display: "flex",
                          flexDirection: "row",
                          alignItems: "center",
                          gap: "10px",
                          paddingTop: "10px",
                        }}
                      >
                        <div>
                          {" "}
                          <MessageCircleMore size={20} />
                        </div>
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            paddingTop: "12px",
                          }}
                        >
                          <h1
                            style={{
                              color: "gray",
                              fontSize: "16px",
                            }}
                          >
                            English level
                          </h1>
                          <p
                            style={{
                              fontSize: "14px",
                            }}
                          >
                            Good english
                          </p>
                        </div>
                      </div>

                      <div
                        style={{
                          display: "flex",
                          flexDirection: "row",
                          alignItems: "center",
                          gap: "10px",
                          paddingTop: "10px",
                        }}
                      >
                        <div>
                          {" "}
                          <UsersRound size={20} />
                        </div>
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            paddingTop: "12px",
                          }}
                        >
                          <h1
                            style={{
                              color: "gray",
                              fontSize: "16px",
                            }}
                          >
                            Gender
                          </h1>
                          <p
                            style={{
                              fontSize: "14px",
                            }}
                          >
                            Male
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <hr
                    style={{
                      border: "1px solid #ccc",
                      margin: "20px 0",
                    }}
                  />
                  <div>
                    <h1
                      style={{
                        fontSize: "18px",
                        fontWeight: "bold",
                      }}
                    >
                      About company
                    </h1>

                    <div
                      style={{
                        //   maxWidth: "50vw",
                        padding: "1rem",
                        // backgroundColor: "#f4f2f6",
                        backgroundColor: "#f5f9fe",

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
                        <img
                          style={{
                            height: "60px",
                            width: "60px",
                          }}
                          src={companylogo}
                          alt=""
                        />
                        <div>
                          <h1
                            style={{
                              fontSize: "18px",
                              fontWeight: "bold",
                            }}
                          >
                            Company name
                          </h1>
                          <h1
                            style={{
                              fontSize: "16px",
                              color: "gray",
                            }}
                          >
                            NTT India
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
                        <p>{job.jd}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </div>

        <div className="hidden md:block ">
          {jobsx && jobsx.length > 0 ? (
            <div className="w-full ">
              {jobsx.map((project, index) => (
                <div className="max-w-lg p-4 bg-white shadow-md rounded-lg border mb-2 hover:border-[#2a5297]"
                onClick={() => JobDetails1(project.id)}
                >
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
                    <div className="flex flex-row items-center gap-2 border px-3 py-2 rounded-md border-[#2a5297] text-[#border-[#2a5297]">
                      {/* <Save size={20}/> */}
                      <div>View</div>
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

export default JobDetails;
