import React, { useEffect, useState } from "react";
import Logo from "../assets/images/Logo.png";
import UserDropDown from "./ProfileDropdown";
import { PRIMARY_COLOR } from "../constant";
import AnimatedGradientTextDemo from "./Refferal/TextAnimatedButton";

import {
  CalendarCheck,
  Star,
  ShieldCheck,
  Wallet,
  Video,
  Brain,
  NotepadTextDashed,
  NotebookPen,
  UserRoundCheck,
  Wrench,
  CalendarClock,
  ChevronRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const Navbarx = () => {
  
  const [selectedCity, setSelectedCity] = useState("");

  // const [projects, setProjects] = useState([]);

  useEffect(() => {
    setSelectedCity(
      localStorage.getItem("city") !== null ? localStorage.getItem("city") : ""
    );
  }, []);

  useEffect(() => {}, []);

  const [drapdownState, setDrapdownState] = useState({
    isActive: false,
    idx: null,
  });
  //const navigate = useNavigate();

  const HandleNavigate = (slug) => {};

  const [state, setState] = useState(false);

  const solutuions = [
    {
      title: "All Available Solutions",
      desc: "For Candidates",
      navs: [
        {
          title: "AI Resume Builder",
          desc: "A tool that helps candidates create professional resumes optimized for ATS (Applicant Tracking Systems)",
          icon: <NotepadTextDashed />,
          path: "/resumecreate",
        },
        {
          title: "Mock Interviews",
          desc: "Simulated interviews with feedback to help candidates prepare for actual interviews.",
          icon: <Video />,
          path: "/",
        },
        {
          title: "Skill Development Courses",
          desc: "Provide online courses or certifications to enhance skills relevant to their target roles.",
          icon: <NotebookPen />,
          path: "/",
        },
        {
          title: "Show All",
          desc: "Job Search Alerts, Interview Prep Resources, Profile Visibility Booster, Career Counseling, Salary Calculator, Portfolio Showcase and Community Forums",
          icon: <ChevronRight />,
          path: "/",
        },
        // {
        //   title: "Job Search Alerts",
        //   desc: "Personalized alerts for job openings matching candidates’ preferences and skills.",
        //   icon: <Search />,
        //   path: "/",
        // },
        // {
        //   title: "Interview Prep Resources",
        //   desc: "Access to question banks, tips, and strategies tailored to different job roles and industries.",
        //   icon: <BookOpenText />,
        //   path: "/",
        // },
        // {
        //   title: "Profile Visibility Booster",
        //   desc: "Allow candidates to boost their profiles to top positions for better visibility to recruiters.",
        //   icon: <Eye />,
        //   path: "/",
        // },
        // {
        //   title: "Career Counseling",
        //   desc: "One-on-one counseling sessions to guide candidates on career paths, skill development, and job search strategies.",
        //   icon: <GraduationCap />,
        //   path: "/",
        // },
        // {
        //   title: "Salary Calculator",
        //   desc: "A tool that provides expected salary ranges based on role, experience, and location.",
        //   icon: <Calculator />,
        //   path: "/",
        // },
        // {
        //   title: "Portfolio Showcase",
        //   desc: "Enable candidates to build and display a portfolio of their work directly on their profile.",
        //   icon: <SquareUserRound />,
        //   path: "/",
        // },
        // {
        //   title: "Community Forums",
        //   desc: "A space for candidates to interact, share experiences, and seek advice from peers and professionals.",
        //   icon: <UsersRound />,
        //   path: "/",
        // },
      ],
    },

    {
      title: "All Available Solutions",
      desc: "For Interviewers",
      navs: [
        {
          title: "AI-Powered Candidate Matching",
          desc: "Provide AI-based tools to match candidates with specific skills and roles, making it easier for interviewers to find the right talent.",
          icon: <UserRoundCheck />,
          path: "/",
        },
        {
          title: "Skill Assessment Tools",
          desc: "Offer tools to evaluate candidate skills through automated tests or coding challenges, simplifying pre-interview screening.",
          icon: <Wrench />,
          path: "/",
        },
        {
          title: "Interview Scheduling and Management",
          desc: "A calendar integration feature for managing interview schedules and sending automated reminders to candidates.",
          icon: <CalendarClock />,
          path: "/",
        },
        {
          title: "Show All",
          desc: "Analytics Dashboard, Interview Templates, Video Interview Platform, Progress Tracking, Market Insights and Salary Trends, Interviewer Marketplace and Bulk Resume Parsing",
          icon: <ChevronRight />,
          path: "/",
        },
        // {
        //   title: "Feedback Analytics Dashboard",
        //   desc: "A system that consolidates feedback from multiple interviewers to help companies make data-driven hiring decisions.",
        //   icon: <LayoutDashboard />,
        //   path: "/",
        // },
        // {
        //   title: "Customized Interview Templates",
        //   desc: "Provide pre-designed interview templates tailored to different roles and industries to standardize the process.",
        //   icon: <ListVideo />,
        //   path: "/",
        // },
        // {
        //   title: "Video Interview Platform",
        //   desc: "Integrated video conferencing tools with features like recording, AI-driven analysis, and transcription for post-interview reviews.",
        //   icon: <Settings2 />,
        //   path: "/",
        // },
        // {
        //   title: "Candidate Progress Tracking",
        //   desc: "Allow interviewers to track candidates’ progress throughout the hiring pipeline.",
        //   icon: <MonitorCog />,
        //   path: "/",
        // },
        // {
        //   title: "Market Insights and Salary Trends",
        //   desc: "Share insights about industry trends, salary benchmarks, and hiring patterns for better decision-making.",
        //   icon: <TrendingUpDown />,
        //   path: "/",
        // },
        // {
        //   title: "Outsource Interviewer Marketplace",
        //   desc: "A marketplace where companies can connect with experienced interviewers available for outsourcing.",
        //   icon: <Headset />,
        //   path: "/",
        // },
        // {
        //   title: "Bulk Resume Parsing",
        //   desc: "Offer tools that allow upload and parsing of bulk resumes to filter suitable candidates quickly.",
        //   icon: <SlidersHorizontal />,
        //   path: "/",
        // },
      ],
    },
  ];

  const servicess = [
    {
      title: "All Available Servicess",
      desc: "For Candidates",
      navs: [
        {
          title: "Schedule Interview",
          desc: "Easily plan interviews with smart scheduling and reminders.",
          icon: <CalendarCheck />,
          path: "/",
        },
        {
          title: "Get Rated by Industry Experts",
          desc: "Get insightful feedback from seasoned professionals to sharpen your skills and advance your career.",
          icon: <Star />,
          path: "/",
        },
        {
          title: "Get Featured in Our Top Verified Skills",
          desc: "Highlight your best skills and gain recognition from employers and industry professionals.",
          icon: <ShieldCheck />,
          path: "/",
        },
      ],
    },

    {
      title: "All Available Servicess",
      desc: "For Interviewers",
      navs: [
        {
          title: "Get Paid for Every Scheduled Interview",
          desc: "Earn rewards for each interview you conduct, making your hiring process more rewarding.",
          icon: <Wallet />,
          path: "/",
        },
        {
          title: "Free Video Meeting Software & Training",
          desc: "Host unlimited video meetings and access free training sessions to enhance your skills and productivity.",
          icon: <Video />,
          path: "/",
        },
        {
          title: "Become an Expert",
          desc: "Gain in-depth knowledge and become a recognized expert in your field.",
          icon: <Brain />,
          path: "/",
        },
      ],
    },
  ];

  const navigation = [
    // { title: "Buy", path: "/", isDrapdown: true, navs: buy },
    // { title: "Rent", path: "/", isDrapdown: true, navs: buy },

    {
      id: 1,
      title: "Solutions",
      path: "/",
      isDrapdown: true,
      navs: solutuions,
    },

    {
      id: 2,
      title: "Services",
      path: "/",
      isDrapdown: true,
      navs: servicess,
    },
    // { title: "Resources", path: "/", isDrapdown: false },
    { title: "Pricing", path: "/pricing", isDrapdown: false },

    {
      title: "Contact us",
      path: "/contact-us",
      isDrapdown: false,
      // navs: dropdownNavs,
    },
  ];
  let navigate = useNavigate();

  useEffect(() => {
    document.onclick = (e) => {
      const target = e.target;
      if (!target.closest(".menu-btn")) setState(false);
    };
  }, []);

  const handleClick = (id, title, dropdownItem_label, slug, value) => {
    // console.log(id);
    // console.log(title);
    // console.log(dropdownItem_label);
    // console.log(value);

    if (title === "City") {
    } else if (
      title === "Projects" &&
      dropdownItem_label === "Projects in Trending Locality"
    ) {
      // handleFilters({ property_locality: value });
    } else if (
      title === "Projects" &&
      dropdownItem_label === "Top Searched Projects"
    ) {
      HandleNavigate(slug);
      //console.log(value);
    } else if (
      title === "Projects" &&
      dropdownItem_label === "Newly Launched Projects"
    ) {
      HandleNavigate(slug);
      //console.log(value);
    } else if (
      title === "Projects" &&
      dropdownItem_label === "Top Projects by Builders"
    ) {
      // handleFilters({ property_builder: value });
    }
  };
  useEffect(() => {
    document.onclick = (e) => {
      const target = e.target;
      if (!target.closest(".nav-menu"))
        setDrapdownState({ isActive: false, idx: null });
    };
  }, []);

  const handleClick1 = (path) => {
    // Add your click event logic here
    // getAvailableFilters();

    navigate(path);
  };
  return (
    <>
      <nav
        className={`bg-white pb-0 md:text-sm md:sticky top-0   z-50 w-full relative bg-grey bg-white md:static md:text-sm md:border-none${
          state
            ? "shadow-lg rounded-xl border mx-2 mt-2 md:shadow-none md:border-none md:mx-2 md:mt-0"
            : ""
        }`}
      >
        <div
          className={`mx-0 md:mx-14 items-center justify-between mx-auto px-4 md:flex md:px-8`}
        >
          <div className="flex items-center justify-between py-5 md:block">
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <a href="/">
                <img src={Logo} width={50} height={30} alt="logo" />
              </a>
              {/* <div
              style={{
                display: "flex",
                 justifyContent:"center",
              alignItems:"center",
              marginLeft:20
              }}
            >
              <FaLocationDot size={24} color="#9379B7"/>
              <label style={{
                fontSize:18,
                fontWeight:"bold"
              }}>Bengaluru</label>
            </div> */}
            </div>

            <div className="md:hidden">
              <button
                className="menu-btn text-gray-500 hover:text-gray-800"
                onClick={() => setState(!state)}
              >
                {state ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="w-6 h-6"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                    />
                  </svg>
                )}
              </button>
            </div>
          </div>

          <div
            className={`nav-menu items-center mt-8 md:mt-0 md:flex ${
              state ? "block" : "hidden"
            } `}
          >
            <ul className="justify-center items-center space-y-6 md:flex md:space-x-6 md:space-y-0">
              {navigation.map((item, idx) => {
                return (
                  <li key={idx}>
                    {item.isDrapdown ? (
                      <button
                        className="w-full flex items-center justify-between gap-1 text-gray-700 hover:text-indigo-600"
                        onClick={() =>
                          setDrapdownState({
                            idx,
                            isActive: true,
                          })
                        }
                      >
                        {item.title}
                        {drapdownState.idx === idx && drapdownState.isActive ? (
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                            className="w-5 h-5"
                          >
                            <path
                              fillRule="evenodd"
                              d="M14.77 12.79a.75.75 0 01-1.06-.02L10 8.832 6.29 12.77a.75.75 0 11-1.08-1.04l4.25-4.5a.75.75 0 011.08 0l4.25 4.5a.75.75 0 01-.02 1.06z"
                              clipRule="evenodd"
                            />
                          </svg>
                        ) : (
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                            className="w-5 h-5"
                          >
                            <path
                              fillRule="evenodd"
                              d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                              clipRule="evenodd"
                            />
                          </svg>
                        )}
                      </button>
                    ) : (
                      <a
                        href={item.path}
                        className="block text-gray-700 hover:text-indigo-600"
                      >
                        {item.title}
                      </a>
                    )}
                    {item.isDrapdown &&
                    drapdownState.idx === idx &&
                    drapdownState.isActive ? (
                      <div className="mt-6 inset-x-0 top-20 w-full  bg-white z-50 md:absolute md:border-y md:shadow-md md:mt-0">
                        <ul
                          className={`max-w-screen-xl mx-auto flex flex-col grid  items-start gap-6 md:p-8  md:grid-cols-1 lg:grid-cols-2`}
                        >
                          {item?.navs.map((dropdownItem, idx) => (
                            <li key={idx}>
                              <p
                                style={{
                                  fontWeight: "bold",
                                }}
                                className="text-lg"
                              >
                                {dropdownItem.title}
                              </p>

                              <span className="text-gray-800 duration-200 group-hover:text-indigo-600 text-sm font-medium md:text-base">
                                {dropdownItem.desc}
                              </span>

                              <ul className="mt-5 space-y-4">
                                {dropdownItem.navs.map((navItem, idx) => (
                                  <li
                                    onClick={() =>
                                      handleClick(
                                        navItem.id,
                                        item.title,
                                        dropdownItem.label,
                                        navItem.slug,
                                        navItem.name
                                      )
                                    }
                                    key={idx}
                                    className="group"
                                  >
                                    <div
                                      // href={navItem.path}
                                      className="flex gap-3 items-center"
                                    >
                                      <div
                                        className=" p-4 rounded-full bg-[#becde2] text-indigo-600 flex items-center justify-center 
                                      duration-150 group-hover:bg-indigo-600 group-hover:text-white "
                                      >
                                        {navItem.icon}
                                      </div>
                                      <div>
                                        <span
                                          style={{
                                            fontWeight: "bold",
                                          }}
                                          className="text-gray  duration-200 group-hover:text-indigo-600 text-sm font-medium "
                                        >
                                          <button
                                            onClick={() =>
                                              handleClick1("/resumecreate")
                                            }
                                          >
                                            {" "}
                                            {navItem.title}
                                          </button>
                                        </span>
                                        <p className="text-xs text-gray-600 group-hover:text-gray-800  hover:cursor-default">
                                          {navItem.desc}
                                        </p>
                                      </div>
                                    </div>
                                  </li>
                                ))}
                              </ul>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : (
                      ""
                    )}
                  </li>
                );
              })}

              <li className="text-gray-700 hover:text-gray-900">
                <a href="/book-interview" className="block">
                  <AnimatedGradientTextDemo />
                </a>
              </li>
            </ul>

            <div className="flex-1 mb-4 sm:mb-0 gap-x-6 items-center justify-end mt-6 space-y-6 md:flex md:space-y-0 md:mt-0">
              <a
                href="/book-demo"
                style={{
                  borderColor: PRIMARY_COLOR,
                  color: PRIMARY_COLOR,
                }}
                className="ml-0 sm:ml-10 flex items-center justify-center gap-x-1 py-2 px-4  font-medium text-black rounded-md border-2 md:inline-flex"
              >
                Request Demo
              </a>

              {localStorage.getItem("token") ? (
                <UserDropDown />
              ) : (
                // <a
                //   href="/logout"
                //   className="flex items-center justify-center gap-x-1 py-2 px-4 text-white font-medium bg-gray-800 hover:bg-gray-700 active:bg-gray-900 border-2 border-black  rounded-md md:inline-flex"
                // >
                //   Log out
                //   <svg
                //     xmlns="http://www.w3.org/2000/svg"
                //     viewBox="0 0 20 20"
                //     fill="currentColor"
                //     className="w-5 h-5"
                //   >
                //     <path
                //       fillRule="evenodd"
                //       d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z"
                //       clipRule="evenodd"
                //     />
                //   </svg>
                // </a>
                <a
                  style={{
                    backgroundColor: PRIMARY_COLOR,
                  }}
                  href="/login"
                  className="flex items-center justify-center gap-x-1 py-2 px-4 text-white font-medium  hover:bg-gray-700 active:bg-gray-900   rounded-md md:inline-flex"
                >
                  Log in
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
                </a>
              )}
            </div>
          </div>
        </div>
      </nav>
      {state ? (
        <div
          className="z-10 fixed top-0 w-screen h-screen   md:hidden"
          onClick={() => setState(false)}
        ></div>
      ) : (
        ""
      )}
    </>
  );
};

export default Navbarx;
