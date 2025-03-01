import React, { useState } from "react";
import companylogo from "../../assets/images/Sobha.png";
import { PRIMARY_COLOR } from "../../constant";
import {
  BriefcaseBusiness,
  Filter,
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

const CandidateCard = () => {
  const [target, setTarget] = useState(false);
  const [isChecked, setIsChecked] = useState(false);
  const [showMore, setShowMore] = useState(false);

  const handleCheckboxChange = (event) => {
    setIsChecked(target.checked);
  };

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const toggleDrawer = () => {
    setIsDrawerOpen(!isDrawerOpen);
  };

  const candidateList = [
    {
      logoImg: "companylogo",
      role: "Sr sales Manager",
      company_Name: "NTT India",
      location: "Jagatsinghpur / odisha",
    },
    {
      logoImg: "companylogo",
      role: "Sr sales Manager",
      company_Name: "NTT India",
      location: "Jagatsinghpur / odisha",
    },
    {
      logoImg: "companylogo",
      role: "Sr sales Manager",
      company_Name: "NTT India",
      location: "Jagatsinghpur / odisha",
    },
    {
      logoImg: "companylogo",
      role: "Sr sales Manager",
      company_Name: "NTT India",
      location: "Jagatsinghpur / odisha",
    },
    {
      logoImg: "companylogo",
      role: "Sr sales Manager",
      company_Name: "NTT India",
      location: "Jagatsinghpur / odisha",
    },
    {
      logoImg: "companylogo",
      role: "Sr sales Manager",
      company_Name: "NTT India",
      location: "Jagatsinghpur / odisha",
    },
  ];

  return (
    <div
      style={{
        maxHeight: "auto",
      }}
      className=" w-full max-w-7xl mx-auto mb-10"
    >
      <div className="flex flex-col md:flex-row gap-[10px]">
        <div className="sticky top-0">
          <button className="block md:hidden p-2" onClick={toggleDrawer}>
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                border: `1px solid ${PRIMARY_COLOR}`,
                padding: "10px 20px",
                borderRadius: "10px",
                gap: "5px",
              }}
            >
              <Filter />
              <h1>All filters</h1>
            </div>
          </button>

          <div
            className={`fixed inset-0 bg-gray-800 bg-opacity-50 z-50 ${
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
              <Demo />
            </div>

            <div className="mb-4 bg-white p-4 rounded-lg">
              <div className="flex justify-between items-center">
                <a href="#" className="font-bold text-sm">
                  Work Type
                </a>
              </div>
              <WorkModeType />
            </div>

            <div className="mb-4 bg-white p-4 rounded-lg">
              <div className="flex justify-between items-center">
                <a href="#" className="font-bold text-sm">
                  Work Shift
                </a>
              </div>
              <WorkShiftType />
            </div>

            <div className="mb-4 bg-white p-4 rounded-lg">
              <div className="flex justify-between items-center">
                <a href="#" className="font-bold text-sm">
                  Job Category
                </a>
              </div>
              <JobCategory />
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

          <div className="hidden md:block w-full md:w-[30vw] lg:w-[18vw] bg-[#eaf8f4] rounded-lg p-2">
            <div className="flex flex-col  ">
              <h1 className="font-bold mb-2 p-2">Filters</h1>

              <div className="mb-4 p-2 rounded-lg">
                <div className="flex justify-between items-center">
                  <a href="#" className="font-bold text-sm p-2">
                    Work Mode
                  </a>
                </div>
                <Demo />
              </div>

              <div className="mb-4 p-2 rounded-lg">
                <div className="flex justify-between items-center">
                  <a href="#" className="font-bold text-sm p-2">
                    Work Type
                  </a>
                </div>
                <WorkModeType />
              </div>

              <div className="mb-2 p-2 rounded-lg">
                <div className="flex justify-between items-center">
                  <a href="#" className="font-bold text-sm p-2">
                    Work Shift
                  </a>
                </div>
                <WorkShiftType />
              </div>

              <div className="mb-2 p-2 rounded-lg">
                <div className="flex justify-between items-center">
                  <a href="#" className="font-bold text-sm p-2">
                  Job Category
                  </a>
                </div>
                <JobCategory />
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

        <div className="w-full md:w-full">
          {candidateList.map((project, index) => (
            <div
              style={{
                // maxWidth: "50vw",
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
                    Sr Sales Manager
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
                    Jagatsinghpur / Odisha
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
                      <div>Work From Office</div>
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
                      <div>Full Time</div>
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
                      <div>Freshers Only</div>
                    </span>
                  </div>
                </div>

                <button
                  style={{
                    fontSize: "0.75rem",
                    lineHeight: "1rem",
                    backgroundColor: "rgb(17, 24, 39)",
                    fontWeight: 500,
                    borderRadius: "0.5rem",
                    color: "#fff",
                    padding: "0.625rem 1rem",
                    border: "none",
                    transition: "all 0.15s cubic-bezier(0.4, 0, 0.2, 1)",
                    cursor: "pointer",
                  }}
                  onMouseOver={(e) =>
                    (e.target.style.backgroundColor = "rgb(55, 65, 81)")
                  }
                  onMouseOut={(e) =>
                    (e.target.style.backgroundColor = "rgb(17, 24, 39)")
                  }
                >
                  <a href="/candidateDetails">View</a>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CandidateCard;
