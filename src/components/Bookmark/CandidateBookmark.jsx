import React, { useState, useContext, useEffect } from "react";

import { IconButton } from "@mui/material";
import { Search, CirclePlus } from "lucide-react";

import { useNavigate } from "react-router-dom";
import jubsContext from "../../context/JUBSContext/JUBSContext";
import Pagination from "../JobDetailsCard/Pagination";

const JobCard = ({ job, jobs }) => {
  let navigate = useNavigate();
  const context = useContext(jubsContext);

  const { deleteBookmark } = context;

  const RemoveBookmark = (job) => {
  //  console.log("hii")
  deleteBookmark({bucket_id:job.bucket_id})
  };

  const HandleClick = (job, jobs) => {
    // window.open(`/property/${slug}`, "_blank");
    window.open(`/job_details/${job.id}`, "_blank");

    localStorage.setItem("similarProject", JSON.stringify(jobs));
  };
  return (
    <div className="border rounded-2xl shadow-lg p-4 bg-white w-full   ">
      <h2 className="text-xl font-semibold text-gray-800">{job.job_title}</h2>
      <p className="text-sm text-gray-500">{job.category}</p>
      <p className="mt-2 text-gray-700 line-clamp-2">
        {job.jd.length > 100 ? `${job.jd.substring(0, 100)}...` : job.jd}
      </p>{" "}
      <div className="mt-3 flex justify-between items-center">
        <span className="text-sm text-gray-600">
          {job.city}, {job.state}
        </span>
        <span className="text-sm font-medium text-blue-600">
          {job.min_pay ? `₹${job.min_pay}` : ""} -{" "}
          {job.max_pay ? `₹${job.max_pay}` : "Negotiable"}
        </span>
      </div>
      <div className="mt-3 flex items-center space-x-2">
        <span className="px-3 py-1 text-xs bg-gray-200 rounded-full">
          {job.emp_type}
        </span>
        <span className="px-3 py-1 text-xs bg-gray-200 rounded-full">
          {job.work_mode}
        </span>
        <span className="px-3 py-1 text-xs bg-gray-200 rounded-full">
          {job.experience_level}
        </span>
      </div>
      <div className="flex flex-row gap-6">
        <button
          onClick={() => RemoveBookmark(job)}
          className="mt-4 w-full border border-blue-600 text-black py-2 rounded-lg"
        >
          Remove
        </button>
        <button
          onClick={() => HandleClick(job, jobs)}
          className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
        >
          View Details
        </button>
      </div>
    </div>
  );
};

const CandidateBookmark = () => {
  const [query, setQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  let navigate = useNavigate();
  const context = useContext(jubsContext);

  const { getAllJobsOfUserFromBucket, jobsFromBucket, totalJobsFromBucket } =
    context;

  const handleInputChange = (event) => {
    setQuery(event.target.value);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setCurrentPage(1);
    if (query.length > 2) {
      getAllJobsOfUserFromBucket({
        page: 1,
        uid: JSON.parse(localStorage.getItem("me"))
          ? JSON.parse(localStorage.getItem("me")).id
          : 0,
      });
    } else {
      console.log("condition not matched");
    }
  };

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
    getAllJobsOfUserFromBucket({
      page: 1,
      uid: JSON.parse(localStorage.getItem("me"))
        ? JSON.parse(localStorage.getItem("me")).id
        : 0,
    });
    // Additional logic such as fetching data for the new page
  };

  useEffect(() => {
    getAllJobsOfUserFromBucket({
      page: 1,
      uid: JSON.parse(localStorage.getItem("me"))
        ? JSON.parse(localStorage.getItem("me")).id
        : 0,
    });
    // getUserStatistics();

    // eslint-disable-next-line
  }, []);

  const addProject = async () => {
    navigate("/user/create-job");
  };

  return (
    <div
      style={{
        display: "flex",

        flexDirection: "column",
        height: "auto",
      }}
      className="text-xs lg:p-6 w-full"
    >
      <div
        style={{
          padding: 15,
          gap: 50,
        }}
        className="mt-6 w-full flex justify-between flex-col xl:flex-row"
      >
        <div className="mb-4 hidden lg:block ">
          <h1 className="text-2xl font-bold">Jobs Overview</h1>
          <p
            style={{
              fontSize: 16,
            }}
            className="text-gray-600"
          >
            An organized list of all jobs with their title, location, pay in the
            company.
          </p>
        </div>

        <div className="my-auto flex gap-4 flex-row justify-center items-center fixed lg:relative top-20 left-0 right-0 lg:top-0 mt-6 lg:mt-0 px-4">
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
                {/* Filter Button */}

                {/* Search Input */}
                <input
                  type="text"
                  required
                  value={query}
                  placeholder="Search jobs by name ...."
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
          <div
            style={{
              backgroundColor: "rgba(192, 192, 192,0.4 )",
              alignContent: "center",
              justifyContent: "center",
              borderRadius: 7,
              marginTop: 5,
            }}
          >
            <IconButton type="submit" onClick={() => addProject()}>
              <CirclePlus />{" "}
            </IconButton>
          </div>
        </div>
      </div>

      {jobsFromBucket.length === 0 ? (
        <div className="text-center text-gray-500 mt-10">
          <p className="text-lg font-semibold">No jobs available</p>
          <p className="text-sm">Please create a job to manage here.</p>
        </div>
      ) : (
        <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {jobsFromBucket.map((job) => (
            <JobCard key={job.id} job={job} jobs={jobsFromBucket} />
          ))}
        </div>
      )}
      {jobsFromBucket.length > 0 ? (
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
            Showing {jobsFromBucket.length} of {totalJobsFromBucket}
          </div>
          <div>
            <Pagination
              currentPage={currentPage}
              totalPages={Math.ceil(totalJobsFromBucket / 12)}
              onPageChange={handlePageChange}
            />
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default CandidateBookmark;
