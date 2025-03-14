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
import AccountDetails from "../components/Profile/Candidate/AccountDetails";
import Aboutus from "../components/Aboutus";
import Pricing from "../components/Pricing";
import FAQs from "../components/FAQs";
import BookDemo from "../components/BookDemo/BookDemo";
import Jobprofile from "../components/CreateJobProfile/CreateJob";
import Content from "../components/InterviewLoginPage/InterviewLogin";
import Interviewer from "../components/InterviewerStepper/Interviewer";
import Alltable from "../components/AllCandidateTable/Alltable";
import CompanyDetails from "../components/Profile/Company/CompanyDetails";
import CandidateCard from "../components/JobDetailsCard/CandidateCard";
import CreateJob from "../components/CreateJobProfile/CreateJob";
<<<<<<< HEAD
import SigniN from "../components/Auth/SignInUser";
import Signup from "../components/Auth/Signup";
import SideBar from "../components/Sidebar/SideBar";

=======
import CandidateLogin from "../components/Auth/CandidateLogin";
import CompanyLogin from "../components/Auth/CompanyLogin";
import InterviewerLogin from "../components/Auth/InterviewerLogin";
import CandidateSignup from "../components/Auth/CandidateSignup";
import InterviewerSignup from "../components/Auth/InterviewerSignup";
import CompanySignup from "../components/Auth/CompanySignup";
import UpdateJob from "../components/CreateJobProfile/UpdateJob";
import JobDetails from "../components/JobDetailsCard/JobDetails";
>>>>>>> bd78c805d02fdade9be602b4ad1adf337565cdf9
const Routes = (props) => {
  const { token } = useAuth();

  // Define public routes accessible to all users
  const routesForPublic = [
    {
      path: "/service",
      element: (
        <div>
          <AccountDetails />
        </div>
      ),
    },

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
      path: "/createjob",
      element: (
        <div>
          <Navbar />
          <CreateJob />
          <Footer />
        </div>
      ),
    },

    {
      path: "/createjob/updatejob",
      element: (
        <div>
          <Navbar />
          <UpdateJob />
          <Footer />
        </div>
      ),
    },

    {
      path: "/candidatecard",
      element: (
        <div>
          <Navbar />
          <CandidateCard />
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
<<<<<<< HEAD
          <Navbar />
          <CandidateDetails />
=======
          <Navbar/>
          <JobDetails />
>>>>>>> bd78c805d02fdade9be602b4ad1adf337565cdf9
          <Footer />
        </div>
      ),
    },
    {
      path: "/company-service",
      element: (
        <div>
          <CompanyDetails />
        </div>
      ),
    },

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
          path: "/jobprofile",
          element: (
            <div>
              <Jobprofile />
            </div>
          ),
        },

        {
          path: "/user",
          element: <div>user home page</div>,
        },

        {
          path: "/user/my-account",
          element: (
            <SideBar>
              <div>
                <Navbar />
                {/* <SideBar> */}
                <AccountDetails />
                {/* </SideBar> */}
                <div className="block lg:hidden">
                  <AccountDetails />
                </div>

                <Footer />
              </div>
            </SideBar>
          ),
        },

        {
          path: "/user/my-company",
          element: (
            <div>
              <Navbar />
              <CompanyDetails />
              <div className="block lg:hidden">
                <CompanyDetails />
              </div>
              <Footer />
            </div>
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
