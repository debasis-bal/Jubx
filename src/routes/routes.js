import { RouterProvider, createBrowserRouter } from "react-router-dom";
import { useAuth } from "../provider/AuthProvider";
import { ProtectedRoute } from "./ProtectedRoute";

import LogoutPage from "../components/Auth/LogoutPage";
import Homepage from "../components/Hompage/Hompage";
import NotFoundPage from "../components/404NotFoundPage";
import Login1 from "../components/Auth/Login";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import ContactUs from "../components/Contact";
import CandidateDetails from "../components/Profile/Candidate/AccountDetails";
import Aboutus from "../components/Aboutus";
import Pricing from "../components/Pricing";
import FAQs from "../components/FAQs";
import BookDemo from "../components/BookDemo/BookDemo";

import Content from "../components/InterviewLoginPage/InterviewLogin";
import Interviewer from "../components/InterviewerStepper/Interviewer";
import Alltable from "../components/AllCandidateTable/Alltable";

import JobList from "../components/JobDetailsCard/JobList";
import JubDeatils from "../components/JobDetailsCard/JobDetails";
import CreateJob from "../components/JUBS/CreateJob";
import SigniN from "../components/Auth/SignInUser";
import Signup from "../components/Auth/Signup";
import SideBar from "../components/Sidebar/SideBar";
import EmployerDetails from "../components/Profile/Company/EmployerDetails";
import UpdateJob from "../components/JUBS/UpdateJob";
import AllJUBS from "../components/JUBS/AllJubs";
import InterViewerDetails from "../components/Profile/Interviewer/InterViewersDetails";
import HelpCenter from "../components/HelpCenter";
import ApplicationForm from "../components/JobDetailsCard/ApplyForm";
import AllMessages from "../components/Dashboard/AllMessages";
import CandidateBookmark from "../components/Bookmark/CandidateBookmark";
import PricingCandidate from "../components/PricingCandidate";
import AppliedCandidates from "../components/JUBS/AppliedCandidates";
import PricingCompany from "../components/PricingCompany";
import AllInterviewers from "../components/Profile/Interviewer/AllInterviewers";

import ResumeBuilder from "../components/Hompage/ResumeBuilder";
const Routes = (props) => {
  const { token } = useAuth();

  // Define public routes accessible to all users
  const routesForPublic = [
    {
      path: "/Applyform",
      element: (
        <div>
          <Navbar />
          <Alltable />
          <Footer />
        </div>
      ),
    },

    {
      path: "/all_jobs",
      element: (
        <div>
          <Navbar />
          <JobList />
          <Footer />
        </div>
      ),
    },

    // {
    //   path: "/candidateDetails",
    //   element: (
    //     <div>
    //       <Navbar/>
    //       <CandidateDetails />
    //       <Footer />
    //     </div>
    //   ),
    // },

    {
      path: "/job_details/:slug",
      element: (
        <div>
          <Navbar />
          <JubDeatils />
          <Footer />
        </div>
      ),
    },

    // {
    //   path: "/job_details",
    //   element: (
    //     <div>
    //       <Navbar />
    //       <JubDeatils />
    //       <Footer />
    //     </div>
    //   ),
    // },

    {
      path: "/alltable",
      element: (
        <div>
          <Alltable />
        </div>
      ),
    },

    {
      path: "/about-us",
      element: (
        <div>
          <Navbar />
          <Aboutus />
          <Footer />
        </div>
      ),
    },
    {
      path: "/contact-us",
      element: (
        <div>
          <Navbar />
          <ContactUs />
          <Footer />
        </div>
      ),
    },

    {
      path: "/assessment-stepper",
      element: (
        <div>
          <Navbar />
          <Interviewer />
          <Footer />
        </div>
      ),
    },

    {
      path: "/pricing",
      element: (
        <div>
          <Navbar />
          <Pricing />
          <Footer />
        </div>
      ),
    },
    {
      path: "/faqs",
      element: (
        <div>
          <Navbar />
          <FAQs />
          <Footer />
        </div>
      ),
    },
    {
      path: "/",
      element: (
        <div>
          <Homepage />
        </div>
      ),
    },
    {
      path: "/book-interview",
      element: (
        <div>
          <Navbar />
          <Content />
          <Footer />
        </div>
      ),
    },
    {
      path: "/book-demo",
      element: (
        <div>
          <Navbar />
          <BookDemo />
          <Footer />
        </div>
      ),
    },

    {
      path: "/resumecreate",
      element: (
        <div>
          <Navbar />
          <ResumeBuilder />
          <Footer />
        </div>
      ),
    },

    // {
    //   path: "/help-center",
    //   element: (
    //     <div>
    //       <Navbar />
    //       <HelpCenter />
    //       <Footer />
    //     </div>
    //   ),
    // },

    {
      path: "*",
      element: (
        <div>
          <NotFoundPage />
        </div>
      ),
    },
  ];

  // Define routes accessible only to authenticated users

  const routesForAuthenticatedOnly = [
    {
      path: "/",
      element: <ProtectedRoute />, // Wrap the component in ProtectedRoute
      children: [
        {
          path: "/",
          element: (
            <div>
              <Homepage />
            </div>
          ),
        },

        {
          path: "/login-Bookmark",
          element: <Login1 />,
        },

        {
          path: "/help-center",
          element: (
            <div>
              <SideBar>
                <Navbar />
                <HelpCenter />
              </SideBar>
            </div>
          ),
        },

        {
          path: "/apply-job",
          element: (
            <div>
              <Navbar />
              <ApplicationForm />
              <Footer />
            </div>
          ),
        },

        {
          path: "/user/my-interviewers",
          element: (
            <div>
              <SideBar>
                <Navbar />
                <AllInterviewers />
              </SideBar>
            </div>
          ),
        },

        // {
        //   path: "/jobprofile",
        //   element: (
        //     <div>
        //       <Jobprofile />
        //     </div>
        //   ),
        // },

        {
          path: "/user",
          element: <div>user home page</div>,
        },
        {
          path: "/user/my-jobs",
          element: (
            <div>
              <SideBar>
                <Navbar />
                <AllJUBS />
              </SideBar>
            </div>
          ),
        },
        {
          path: "/user/create-job",
          element: (
            <div>
              <SideBar>
                <Navbar />
                <CreateJob />
              </SideBar>
            </div>
          ),
        },
        {
          path: "/user/update-job",
          element: (
            <div>
              <SideBar>
                <Navbar />
                <UpdateJob />
              </SideBar>
            </div>
          ),
        },

        {
          path: "/user/my-bookmarks",
          element: (
            <div>
              <SideBar>
                <Navbar />
                <CandidateBookmark />
              </SideBar>
            </div>
          ),
        },
        {
          path: "/user/my-plan",
          element: (
            <div>
              <SideBar>
                <Navbar />
                <PricingCandidate />
              </SideBar>
            </div>
          ),
        },
        {
          path: "/user/my-plan-employer",
          element: (
            <div>
              <SideBar>
                <Navbar />
                <PricingCompany />
              </SideBar>
            </div>
          ),
        },

        {
          path: "/user/my-chat",
          element: (
            <div>
              <SideBar>
                <Navbar />
                <AllMessages />
              </SideBar>
            </div>
          ),
        },
        {
          path: "/user/my-notifications",
          element: (
            <div>
              <SideBar>
                <Navbar />
              </SideBar>
            </div>
          ),
        },
        {
          path: "/user/my-applications",
          element: (
            <div>
              <SideBar>
                <Navbar />
                <AppliedCandidates />
              </SideBar>
            </div>
          ),
        },
        
        {
          path: "/user/my-account",
          element: (
            <SideBar>
              <div>
                {(() => {
                  const me = JSON.parse(localStorage.getItem("me")) || {}; // Ensure parsing doesn't fail
                
                  if (me.is_manager === 0) {
                    return (
                      <div>
                        <Navbar />
                        {/* <SideBar> */}
                        <CandidateDetails /> 
                        {/* </SideBar> */}
                        {/* <div className="block lg:hidden">
                          <CandidateDetails />
                        </div> */}

                        <Footer />
                      </div>
                    );
                  } else if (me.is_manager === 1) {
                    return (
                      <div>
                        <Navbar />
                        {/* <SideBar> */}
                        <EmployerDetails />
                        {/* </SideBar> */}
                        {/* <div className="block lg:hidden">
                          <EmployerDetails />
                        </div> */}

                        <Footer />
                      </div>
                    );
                  } else if (me.is_manager === 2) {
                    return (
                      <div>
                        <Navbar />
                        {/* <SideBar> */}
                        <InterViewerDetails />
                        {/* </SideBar> */}
                        <div className="block lg:hidden">
                          <InterViewerDetails />
                        </div>

                        <Footer />
                      </div>
                    );
                  } else {
                    return <label></label>;
                  }
                })()}
              </div>
            </SideBar>
          ),
        },

        {
          path: "/logout",
          element: <LogoutPage />,
        },
      ],
    },
  ];

  // Define routes accessible only to non-authenticated users

  const routesForNotAuthenticatedOnly = [
    {
      path: "/",
      element: (
        <div>
          <Homepage />
        </div>
      ),
    },

    {
      path: "/login",
      element: <Login1 />,
    },

    {
      path: "/user_login",
      element: (
        <div>
          <SigniN />
        </div>
      ),
    },

    {
      path: "/user_signup",
      element: (
        <div>
          <Signup />
        </div>
      ),
    },
  ];

  // Combine and conditionally include routes based on authentication status
  const router = createBrowserRouter([
    ...routesForPublic,
    ...(!token ? routesForNotAuthenticatedOnly : []),
    ...routesForAuthenticatedOnly,
  ]);

  // Provide the router configuration using RouterProvider
  return <RouterProvider router={router} />;
};

export default Routes;
