import React from "react";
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

const CandidateDetails = () => {
  const candidateList = [
    {
      logoImg: "companylogo",
      role: "Sr sales Manager",
      company_Name: "NTT India",
      location: "Jagatsinghpur / odisha",
    },
  ];
  const jobrole = [
    {
      logo: <FileChartColumn size={20} />,
      tittle: "Department",
      type: "Sr Sales Manager",
    },
    {
      logo: <GitFork size={20} />,
      tittle: "Role / Category",
      type: "Sr Sales Manager",
    },
    {
      logo: <Clock8 size={20} />,
      tittle: "Employement type",
      type: "Full Time",
    },
    {
      logo: <MoonStar size={20} />,
      tittle: "Shift",
      type: "Day Shift",
    },
  ];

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
  return (
    <div className="w-full max-w-7xl mx-auto mt-10 h-auto mb-10">
      <div>
        {candidateList.map((project, index) => (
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
                  width: "40vw",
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
        ))}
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
                Annual Bonus, PF, Travel Allowance (TA), Health Insurance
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
            Handling Sales & Operation At branch of banking products to clients.
            Products might include either Gold loan, Personal loans, Home
            loans,Auto Loans ,vehicle Loans Mortgage, Loans, Or other allied
            products or all of these.
          </p>
          <div
            style={{
              paddingTop: "10px",
            }}
          >
            <li>
              Prospecting and identifying new leads and pitching to the clients.
            </li>
            <li>
              {" "}
              Providing client service to existing customers. They are required
              to manage all aspects of customer relationships
            </li>
            <li> Corporate sales to get premium and HNI clients</li>
            <li> Strategizing & implementing ways to achieve sales targets.</li>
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
            {jobrole.map((project, index) => (
              <div
                style={{
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                  gap: "10px",
                  paddingTop: "10px",
                }}
              >
                <div style={{}}>{project.logo}</div>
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
                    {project.tittle}
                  </h1>
                  <p
                    style={{
                      fontSize: "14px",
                    }}
                  >
                    {project.type}
                  </p>
                </div>
              </div>
            ))}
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
            {jobrequirements.map((project, index) => (
              <div
                style={{
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                  gap: "10px",
                  paddingTop: "10px",
                }}
              >
                <div style={{}}>{project.logo}</div>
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
                    {project.tittle}
                  </h1>
                  <p
                    style={{
                      fontSize: "14px",
                    }}
                  >
                    {project.type}
                  </p>
                </div>
              </div>
            ))}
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
          {candidateList.map((project, index) => (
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
                      Jagatsinghpur / Odisha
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
                <p>
                  NTT india is a leading organization recognized for its
                  innovative solutions and commitment to excellence. Since its
                  inception, the company has consistently delivered cutting-edge
                  products and services, empowering clients to achieve their
                  goals in a rapidly evolving market. Operating across diverse industries, it has built a reputation for reliability, quality, and forward-thinking strategies. With a global presence, [Company Name] serves a wide range of clients, leveraging technology and expertise to address complex challenges. 
                </p>
              </div>
            </div>
          ))}
        </div>
        
      </div>
    </div>
  );
};

export default CandidateDetails;
