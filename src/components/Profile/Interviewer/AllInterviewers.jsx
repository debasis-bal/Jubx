import React, { useState, useContext, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { IconButton } from "@mui/material";
import { Search, CirclePlus, Send } from "lucide-react";

import adminContext from "../../../context/AdminContext/AdminContext";
import Pagination from "../../Pagination";
import { IMAGE_PATH } from "../../../constant";
import AddChatUserDialog from "../../JUBS/AddChatUser";
import PublicProfileDrawer from "./PublicProfileDrawer";

const AllInterviewers = () => {
  const [query, setQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  let navigate = useNavigate();
  const context = useContext(adminContext);

  const {
    getAllInterviewers,
    interviewers,
    totalInterviewers,
    getInterviewerById,
  } = context;

  const handleInputChange = (event) => {
    setQuery(event.target.value);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setCurrentPage(1);
    if (query.length > 2) {
      getAllInterviewers({
        page: 1,
        query_string: query,
      });
    } else {
      console.log("condition not matched");
    }
  };

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
    getAllInterviewers({
      page: 1,
      query_string: query,
    });
    // Additional logic such as fetching data for the new page
  };

  useEffect(() => {
    getAllInterviewers({
      page: 1,
      query_string: query,
    });
    // getUserStatistics();

    // eslint-disable-next-line
  }, []);

  const [showAll, setShowAll] = useState(false);

  // const HandleClick = (interview, interviews) => {
  //   // window.open(`/property/${slug}`, "_blank");
  //   window.open(`/job_details/${interview.id}`, "_blank");

  //   localStorage.setItem("similarProject", JSON.stringify(interviews));
  // };

  const [selectedItem, setSelectedItem] = useState(null);

  // let navigate = useNavigate();
  const drawerRef = useRef(null);

  const handleOpenDrawer = async (id) => {
    // setSelectedItem(item);

    try {
      const result = await getInterviewerById({ id: id });

      if (drawerRef.current) {
        drawerRef.current.openDrawer();
      }
    } catch (error) {
      console.error("Promise rejected:", error);
    }
  };

  const [showAll1, setShowAll1] = useState({});

  const toggleShowMore = (id) => {
    setShowAll1((prevState) => ({
      ...prevState,
      [id]: !prevState[id], // Toggle state for the specific section
    }));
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
      <PublicProfileDrawer ref={drawerRef} />

      <div
        style={{
          padding: 15,
          gap: 50,
        }}
        className="mt-6 w-full flex justify-between flex-col xl:flex-row"
      >
        <div className="mb-4 hidden lg:block max-w-xl">
          <h1 className="text-2xl font-bold">Interviewers Overview</h1>
          <p
            style={{
              fontSize: 16,
            }}
            className="text-gray-600"
          >
            Select an interviewer to get a recommendation badge and increase
            your chances by 80%. More than 70% of employers prefer recommended
            candidates when hiring through us.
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
                  placeholder="Search interviews by name ...."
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

      {interviewers.length === 0 ? (
        <div className="text-center text-gray-500 mt-10">
          <p className="text-lg font-semibold">No interviews available</p>
          <p className="text-sm">Please create a interview to manage here.</p>
        </div>
      ) : (
        <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 ">
          {interviewers.map((interview) => (
            <div
              key={interview.id}
              className="border rounded-2xl shadow-lg p-4 bg-white w-full   "
            >
              <div className="flex item-row items-start gap-3">
                {interview.image !== "" ? (
                  <img
                    src={IMAGE_PATH + interview.image}
                    alt="avatar"
                    style={{
                      width: 60,
                      borderRadius: 10,
                    }}
                  />
                ) : null}
                <div className="flex flex-col">
                  <h2 className="text-xl font-semibold text-gray-800">
                    {interview.name}
                    {` `}
                    {interview.last_name}
                  </h2>

                  <label
                    variant="small"
                    className="font-semibold text-gray-700"
                  >
                    {interview.email}
                  </label>

                  <label
                    variant="small"
                    className="font-semibold text-gray-700"
                  >
                    {interview.position} - {interview.company}
                  </label>
                </div>
              </div>
              <p className="text-sm text-gray-500">{interview.category}</p>
              <p className="mt-2 text-gray-700 line-clamp-2">
                {interview.about.length > 250
                  ? `${interview.about.substring(0, 250)}...`
                  : interview.about}
              </p>{" "}
              <div className="mt-3 flex justify-between items-center">
                <span className="text-sm text-gray-600">
                  {interview.gender}, {interview.age}
                </span>
                <span className="text-sm font-medium text-blue-600">
                  Exp-{interview.total_exp} years
                </span>
              </div>
              <div className="flex flex-wrap text-xs text-blue-600 gap-2 mt-2">
                {interview.skills?.skills.length > 0 && (
                  <div className="w-full rounded-lg">
                    <div className="flex flex-wrap text-xs text-blue-600 mt-1 gap-2">
                      {showAll
                        ? interview.skills?.skills
                        : interview.skills?.skills
                            .slice(0, 3)
                            .map((itemx, index) => (
                              <span
                                key={index}
                                className="bg-blue-100 text-gray-900 px-3 py-1 rounded-full"
                              >
                                {itemx}
                              </span>
                            ))}

                      {interview.skills?.skills.length > 3 && (
                        <button
                          onClick={() => setShowAll(!showAll)}
                          className="text-blue-600 bg mt-2 underline"

                          // className="bg-blue-100 text-gray-900 px-3 py-1 rounded-full"
                        >
                          {showAll
                            ? "Show less"
                            : `Show all ${interview.skills?.skills.length} skills`}
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
              <div className="flex flex-row gap-6">
                <button
                  //  onClick={() => RemoveBookmark(interview)}
                  className="mt-4 w-full border border-blue-600 text-black py-2 rounded-lg"
                >
                  <AddChatUserDialog
                    data={<label> Contact</label>}
                    sender={JSON.parse(localStorage.getItem("me")).id}
                    receiver={interview.id}
                  />
                </button>
                <button
                  onClick={() => handleOpenDrawer(interview.id)}
                  className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
      {interviewers.length > 0 ? (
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
            Showing {interviewers.length} of {totalInterviewers}
          </div>

          <div>
            <Pagination
              currentPage={currentPage}
              totalPages={Math.ceil(totalInterviewers / 12)}
              onPageChange={handlePageChange}
            />
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default AllInterviewers;
