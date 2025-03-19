"use client";
import React, { useEffect, useContext, useState } from "react";

import CreatableSelect from "react-select/creatable";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ReorderableImageList from "../../components/ImagesProv";
import jubsContext from "../../context/JUBSContext/JUBSContext";
import { MdOutlineCancel } from "react-icons/md";

import { useLocation, useNavigate } from "react-router-dom";

import { SegmentedControl } from "../ui/segmented-control";
import { Provider } from "../ui/provider";
import { BASE_URL } from "../../constant";

import filtersssss from "../../assets/filters.json";
import { MdAdd } from "react-icons/md";
import { IconButton } from "@mui/material";
import { MdOutlineAddTask } from "react-icons/md";
const UpdateJob = () => {
  const validateAssets = require("./validateRentalAssets");

  const location = useLocation();
  const { job } = location.state || {};

  const context = useContext(jubsContext);
  const { UpdateJub } = context;

  const skillsArray = [
    { id: 1, name: "Public Speaking" },
    { id: 2, name: "Negotiation" },
    { id: 3, name: "Customer Service" },
    { id: 4, name: "Time Management" },
    { id: 5, name: "Emotional Intelligence" },
    { id: 6, name: "Problem-Solving" },
    { id: 7, name: "Networking & Relationship Building" },
    { id: 8, name: "Adaptability" },
  ];

  const [skills, setSkills] = useState([]);
  const [skillsx, setSkillsx] = useState([]);

  const handleSelecSkills = (newValue, actionMeta) => {
    // Check the action performed
    // Check the action performed
    // console.log(actionMeta.option.value);
    if (actionMeta.action === "select-option") {
      setSkills((prevItems) => [...prevItems, actionMeta.option.value]);

      setSkillsx((prevItems) => [
        ...prevItems,
        {
          label: actionMeta.option.value,
          value: actionMeta.option.value,
          id: actionMeta.option.id,
          name: actionMeta.option.value,
        },
      ]);
    } else if (actionMeta.action === "remove-value") {
      setSkills(skills.filter((item) => item !== actionMeta.removedValue.name));
      //console.log("Option removed - ID:", actionMeta.removedValue.id);
    }
    // You can access all selected information from the newValue array
  };

  const [data, setData] = useState({
    mid: 13,
    job_title: "",
    category: "",

    jd: "",
    benifits: "",

    min_pay: 0,
    max_pay: 0,

    skills: JSON.stringify({}),
    official_notification: JSON.stringify({}),

    emp_type: "",
    work_mode: "",

    experience_level: "",
    years_of_experience: 0,

    city: "",
    state: "",
    country: "",
    address: "",
    latitude: 0.0,
    longitude: 0.0,
    applicants: "{}",
  });

  const handleData = (key, value) => {
    setData((prevItem) => ({
      ...prevItem,
      [key]: value,
    }));
  };

  const handleUpdateJob = async () => {
    try {
      // await addJub({
      //   data: data,
      // });
      const errors = validateAssets(data);

      // Check for errors
      if (errors.length === 0) {
        toast.success("Validation successful!");

        await UpdateJub({
          id: 9,
          data: data,
        });
      } else {
        errors.map((error, index) => {
          toast.error(error);
        }); // Validation failed, handle errors
        //console.log("Validation failed. Errors:", errors);
      }
    } catch (error) {
      // Perform operations based on rejected error
    }
  };
  const handleSubmit = (event) => {
    event.preventDefault();
  };

  const setAllJSON = () => {
    setData((prevItem) => ({
      ...prevItem,
      skills: JSON.stringify({ skills: skills }),
    }));
  };

  useEffect(() => {
    setAllJSON();
    // eslint-disable-next-line
  }, [skills]);

  const jobs = [
    { id: 1, value: "", name: "Asst Sales manager", like: "200+ jobs" },
    { id: 2, value: "", name: "Sales manager", like: "100+ jobs" },
    { id: 3, value: "", name: "Sr sales manager", like: "50+ jobs" },
    { id: 4, value: "", name: "Team leader Sales", like: "350+ jobs" },
    { id: 5, value: "", name: "AGM - Sales", like: "100+ jobs" },
    { id: 6, value: "", name: "DGM - Sales", like: "100+ jobs" },
    { id: 7, value: "", name: "AVP - Sales", like: "100+ jobs" },
    { id: 8, value: "", name: "VP - Sales", like: "50+ jobs" },
    { id: 9, value: "", name: "Director - Sales", like: "50+ jobs" },
    { id: 10, value: "", name: "Manager CRM", like: "200+ jobs" },
    { id: 11, value: "", name: "Operations Head", like: "300+ jobs" },
    { id: 12, value: "", name: "Digital Marketing", like: "500+ jobs" },
    {
      id: 13,
      value: "",
      name: "Digital Marketing - Manager",
      like: "100+ jobs",
    },
    {
      id: 14,
      value: "",
      name: "Digital Marketing - Sr Executive",
      like: "300+ jobs",
    },
    { id: 15, value: "", name: "Digital Marketing - Head", like: "200+ jobs" },
    { id: 16, value: "", name: "Chief Marketing Officer", like: "500+ jobs" },
    { id: 17, value: "", name: "Executive - CRM", like: "300+ jobs" },
    { id: 18, value: "", name: "Manager - CRM", like: "100+ jobs" },
    { id: 19, value: "", name: "Operation Head", like: "100+ jobs" },
    { id: 20, value: "", name: "Chief Operations Officer", like: "200+ jobs" },
    { id: 21, value: "", name: "Manager", like: "100 jobs" },
  ];

  const handleDataReceived = (data) => {
    if (data.id === 1 && data.data.length > 0) {
      handleData("official_notification", JSON.stringify(data.data[0]));
    } else {
      console.log("Data in ParentComponentxx:", data);
    }
  };
  function generateSlug(text) {
    return text
      .toLowerCase() // Convert text to lowercase
      .replace(/\s+/g, "_") // Replace spaces with underscores
      .replace(/[^a-z0-9_]/g, ""); // Remove non-alphanumeric characters except underscores
  }
  function generateSlug2(text) {
    return text
      .toLowerCase() // Convert text to lowercase
      .replace(/\s+/g, "-") // Replace spaces with hyphens
      .replace(/[^a-z0-9-]/g, ""); // Remove non-alphanumeric characters except hyphens
  }
  const getSkills = () => {
    //if (projectDetails && projectDetails.property_bhks && projectDetails.property_bhks.bhks.length > 0) {
    if (data.length > 0) {
      return data.map((data) => ({
        label: data.name,
        value: data.name,
        id: data.id,
        name: data.name,
      }));
    }
    return [];
  };
  const updateProject = async (propertyx) => {
    // navigate("/dashboard/assets/asset_resell_update", {
    //   state: { projectDetails: propertyx },
    // });
  };

  useEffect(() => {
    if (job) {
      setData((prevData) => ({
        ...prevData,
        ...job,
        // official_notification:JSON.parse(job.official_notification
      }));

      // if (job && job.cover_image) {
      //   handleRentalData(
      //     "official_notification",
      //     JSON.stringify(job.official_notification)
      //   );
      // }

      const sk = JSON.parse(job.skills);
      console.log(sk.skills);

      if (job && sk && sk.skills.length > 0) {
        handleSkills(sk.skills);
        //getAmenitiesOptions(sk.skill);
      }
    }
  }, [job]);

  const handleSkills = (selectedOptions) => {
    handleAddMultipleAmenities(selectedOptions);
  };

  const handleAddMultipleAmenities = (newItems) => {
    setSkills(newItems);

    if (newItems.length > 0) {
      const newndata = newItems.map((option, index) => ({
        label: option,
        value: option,
        id: index,
        name: option,
      }));

      setSkillsx(newndata);
    }
  };

  const handleRemoveImage = async (idx, list, indexxxxx, filename) => {
    try {
      const queryParams =
        data.job_title !== ""
          ? {
              filePath: `upload/${generateSlug(data.job_title)}/${filename}`,
            }
          : { filePath: `upload/default/${filename}` };

      const response = await fetch(
        `${BASE_URL}/delete-file?${new URLSearchParams(queryParams)}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      if (response.status === 200) {
        if (idx === 1) {
          handleData("official_notification", JSON.stringify({}));

          // handleData("master_plan", );
        }
      } else if (response.status === 404) {
        handleData("official_notification", JSON.stringify({}));
      } else {
        // toast.error("Couldn't upload media(s), Try again later");
        console.log(response.status);
      }
    } catch (e) {
      console.log(e);
      // toast.error("Couldn't upload media(s), Try again later");
    }
  };

  function checkIfJsonIsEmpty(jsonObject) {
    // Check if the JSON object is empty
    return jsonObject && Object.keys(jsonObject).length === 0;
  }
  const availableFilters = filtersssss;

  return (
    <div
      style={{
        padding: "50px",
      }}
      className="w-full max-w-7xl mx-auto "
    >
      <ToastContainer position="top-right" />

      <form onSubmit={handleSubmit}>
        <div className="space-y-12">
          <div className="border-b border-gray-900/10 pb-12">
            <h2 className="text-base/7 font-semibold text-gray-900">
              Basic Information
            </h2>

            <p className="mt-1 text-sm/6 text-gray-600 max-w-2xl">
              "Please provide your basic details to proceed with the job
              application. This section includes essential information and key
              identifiers required for the hiring process."
            </p>

            <div className="mt-10 flex flex-col gap-6">
              <div className="">
                <label className="font-bold py-2">Job Title</label>
                <CreatableSelect
                  // isMulti
                  className="w-full mt-2"
                  value={{ label: data.job_title, value: data.job_title }}
                  styles={{ flex: 1, color: "black" }}
                  placeholder="Select job title....."
                  onChange={(e) => handleData("job_title", e.value)}
                  options={jobs.map((option) => ({
                    label: option.name,
                    value: option.name,
                  }))}
                />
                {/* <label
                  htmlFor="first-name"
                  className="block text-sm font-medium text-gray-900"
                >
                  Job Title:-
                </label>
                <input
                  id="job-title"
                  name="job-title"
                  type="text"
                  placeholder="DGM Sales"
                  className="block w-full mt-2 rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                /> */}
              </div>
              <div className="">
                <label className="font-semibold text-sm">Job Category:-</label>

                <div>
                  <div className="font-bold py-2">Category</div>
                  <div
                    style={{
                      display: "flex",
                      gap: 10,
                      flexWrap: "wrap",
                      fontSize: 12,
                    }}
                  >
                    {availableFilters.category.map((item, index) => (
                      <div
                        style={{
                          backgroundColor:
                            data.category === item.name ? "#B9D7D2" : "white",
                          color:
                            data.category === item.name ? "white" : "black",
                          borderRadius: 4,
                          border:
                            data.category === item.name
                              ? "0px solid #d8d0d0"
                              : ".5px solid #d8d0d0",
                          paddingLeft: 5,
                          paddingRight: 10,
                          display: "flex",
                          justifyItems: "center",
                          alignItems: "center",
                          cursor: "pointer",
                        }}
                        onClick={() => handleData("category", item.name)}
                      >
                        <IconButton size="small" type="submit" edge="start">
                          {data.category === item.name ? (
                            <MdOutlineAddTask />
                          ) : (
                            <MdAdd color="grey" />
                          )}
                        </IconButton>
                        {item.name}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className=" ">
                <label className="font-bold py-2">Salary Range</label>

                <div className="mt-2 flex items-center gap-4">
                  <div className="w-[30vw] md:w-[10vw]">
                    <input
                      type="number"
                      id="min-salary"
                      name="min-salary"
                      placeholder="Minimum"
                      value={data.min_pay}
                      onChange={(e) => handleData("min_pay", e.target.value)}
                      className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm"
                    />
                  </div>
                  <span className="text-gray-500">to</span>
                  <div className="w-[30vw] md:w-[10vw]">
                    <input
                      type="number"
                      id="max-salary"
                      value={data.max_pay}
                      onChange={(e) => handleData("max_pay", e.target.value)}
                      name="max-salary"
                      placeholder="Maximum"
                      className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm"
                    />
                  </div>
                </div>
              </div>
              <div>
                <div className="font-bold py-2">Work Mode</div>
                <div
                  style={{
                    display: "flex",
                    gap: 10,
                    flexWrap: "wrap",
                    fontSize: 12,
                  }}
                >
                  {availableFilters.work_mode.map((item, index) => (
                    <div
                      style={{
                        backgroundColor:
                          data.work_mode === item.name ? "#B9D7D2" : "white",
                        color: data.work_mode === item.name ? "white" : "black",
                        borderRadius: 4,
                        border:
                          data.work_mode === item.name
                            ? "0px solid #d8d0d0"
                            : ".5px solid #d8d0d0",
                        paddingLeft: 5,
                        paddingRight: 10,
                        display: "flex",
                        justifyItems: "center",
                        alignItems: "center",
                        cursor: "pointer",
                      }}
                      onClick={() => handleData("work_mode", item.name)}
                    >
                      <IconButton size="small" type="submit" edge="start">
                        {data.work_mode === item.name ? (
                          <MdOutlineAddTask />
                        ) : (
                          <MdAdd color="grey" />
                        )}
                      </IconButton>
                      {item.name}
                    </div>
                  ))}
                </div>
              </div>
              {/* <div className=" ">
                <label className="font-semibold text-sm">
                  Employement Type
                </label>

                <div className="mt-2">
                  <Provider>
                    <SegmentedControl
                      value={data.emp_type}
                      onValueChange={(e) => handleData("emp_type", e.value)}
                      items={["Full Time", "Part Time"]}
                    />
                  </Provider>{" "}
                </div>
              </div> */}
              <div>
                <div className="font-bold py-2">Employement Type</div>
                <div
                  style={{
                    display: "flex",
                    gap: 10,
                    flexWrap: "wrap",
                    fontSize: 12,
                  }}
                >
                  {availableFilters.emp_type.map((item, index) => (
                    <div
                      style={{
                        backgroundColor:
                          data.emp_type === item.name ? "#B9D7D2" : "white",
                        color: data.emp_type === item.name ? "white" : "black",
                        borderRadius: 4,
                        border:
                          data.emp_type === item.name
                            ? "0px solid #d8d0d0"
                            : ".5px solid #d8d0d0",
                        paddingLeft: 5,
                        paddingRight: 10,
                        display: "flex",
                        justifyItems: "center",
                        alignItems: "center",
                        cursor: "pointer",
                      }}
                      onClick={() => handleData("emp_type", item.name)}
                    >
                      <IconButton size="small" type="submit" edge="start">
                        {data.emp_type === item.name ? (
                          <MdOutlineAddTask />
                        ) : (
                          <MdAdd color="grey" />
                        )}
                      </IconButton>
                      {item.name}
                    </div>
                  ))}
                </div>
              </div>
              {/* <div className=" ">
                <label
                  htmlFor="email"
                  className="block text-sm/6 font-medium text-gray-900"
                >
                  Preffered type:-
                </label>
                <div>
                  <Provider>
                    <SegmentedControl
                      value={value}
                      onValueChange={(e) => handleData("emp_type", e.value)}
                      items={["Day", "Night"]}
                    />
                  </Provider>
                </div>
              </div> */}
              <div className="font-semibold text-sm">Job Type:-</div>
              <div className="flex flex-row gap-4">
                <div className="w-full gap-2">
                  <label className="font-bold py-2">Required Experience</label>
                  <CreatableSelect
                    // isMulti
                    className="w-full mt-2"
                    value={{
                      label: data.experience_level,
                      value: data.experience_level,
                    }}
                    styles={{ flex: 1, color: "black" }}
                    placeholder="Select level....."
                    onChange={(e) => handleData("experience_level", e.value)}
                    options={[
                      {
                        id: 1,
                        name: "Fresher",
                      },
                      {
                        id: 2,
                        name: "Experienced",
                      },
                    ].map((option) => ({
                      label: option.name,
                      value: option.name,
                    }))}
                  />
                </div>
                <div className="w-full gap-2">
                  <label className="font-bold py-2">
                    Choose Years of Experience
                  </label>
                  <CreatableSelect
                    // isMulti
                    className="w-full mt-2"
                    value={{
                      label:
                        data.years_of_experience +
                        `${
                          data.years_of_experience === 1 ? " Year" : " Years"
                        }`,
                      value:
                        data.years_of_experience +
                        `${
                          data.years_of_experience === 1 ? " Year" : " Years"
                        }`,
                    }}
                    styles={{ flex: 1, color: "black" }}
                    placeholder="Select level....."
                    onChange={(e) => handleData("years_of_experience", e.value)}
                    options={[
                      {
                        id: 1,
                        name: "1 Year",
                        value: 1,
                      },
                      {
                        id: 2,
                        name: "2 Years",
                        value: 2,
                      },
                      {
                        id: 3,
                        name: "3 Years",
                        value: 3,
                      },
                      {
                        id: 4,
                        name: "4 Years",
                        value: 4,
                      },
                      {
                        id: 5,
                        name: "5 Years",
                        value: 5,
                      },
                    ].map((option) => ({
                      label: option.name,
                      value: option.value,
                    }))}
                  />
                </div>
              </div>
              <div className=" ">
                <label className="font-bold py-2">Job Description</label>
                <div>
                  <textarea
                    className="w-full md:w-[60vw] mt-2 lg:w-[40vw] border-1 rounded-lg"
                    name=""
                    id=""
                    value={data.jd}
                    onChange={(e) => handleData("jd", e.target.value)}
                    rows={4}
                  ></textarea>
                </div>
              </div>
              <div className=" ">
                <label className="font-bold py-2">Job Benifits</label>
                <div>
                  <textarea
                    className="w-full md:w-[60vw] mt-2 lg:w-[40vw] border-1 rounded-lg"
                    name=""
                    value={data.benifits}
                    onChange={(e) => handleData("benifits", e.target.value)}
                    id=""
                    rows={4}
                  ></textarea>
                </div>
              </div>
              <div style={{ flex: 1, marginRight: "10px" }}>
                <label className="font-bold py-2">Required Skills</label>

                <CreatableSelect
                  isMulti
                  styles={{ flex: 1 }}
                  className="mt-2"
                  value={skillsx}
                  placeholder="Select Skills....."
                  onChange={handleSelecSkills} // Call handleChange when selection changes
                  options={[
                    { id: 1, name: "Public Speaking" },
                    { id: 2, name: "Negotiation" },
                    { id: 3, name: "Customer Service" },
                    { id: 4, name: "Time Management" },
                    { id: 5, name: "Emotional Intelligence" },
                    { id: 6, name: "Problem-Solving" },
                    { id: 7, name: "Networking & Relationship Building" },
                    { id: 8, name: "Adaptability" },
                    {
                      id: 9,
                      name: "SEO (Search Engine Optimization)",
                    },
                    {
                      id: 10,
                      name: "SEM & Paid Advertising",
                    },
                    {
                      id: 11,
                      name: "Content Marketing & Copywriting",
                    },
                    {
                      id: 12,
                      name: "Web Design & Development Basics",
                    },
                    {
                      id: 13,
                      name: "CRM & Lead Generation",
                    },
                    {
                      id: 14,
                      name: "SEO (Search Engine Optimization)",
                    },
                  ].map((option) => ({
                    label: option.name,
                    value: option.name,
                    id: option.id,
                    name: option.name,
                  }))}
                />
              </div>
              <div className=" ">
                <label className="font-bold py-2"> Official Notification</label>
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap", // Added to enable wrapping
                    marginTop: 15,
                    justifyContent: "start",
                    alignItems: "start",
                    maxWidth: "40vw",
                    overflowX: "auto",
                  }}
                >
                  {!checkIfJsonIsEmpty(
                    JSON.parse(data.official_notification)
                  ) ? (
                    <div
                      style={{
                        margin: "0 5px",
                        padding: "8px",
                        backgroundColor: "black",
                        color: "white",
                        display: "flex",
                        flexDirection: "row",

                        borderRadius: "8px",
                        marginBottom: 15,
                        border: "1px solid #ccc",
                      }}
                    >
                      <label>
                        {JSON.parse(data.official_notification).filename}
                      </label>
                      <div
                        style={{
                          marginLeft: 10,
                        }}
                      >
                        <MdOutlineCancel
                          onClick={() =>
                            handleRemoveImage(
                              66,
                              [JSON.parse(data.official_notification)],
                              0,
                              JSON.parse(data.official_notification).filename
                            )
                          }
                          style={{
                            cursor: "pointer",
                          }}
                        />
                      </div>
                    </div>
                  ) : null}
                </div>
                <ReorderableImageList
                  className="mt-2"
                  idx={1}
                  name="Job Annoucement"
                  isMultiple={false}
                  folder={
                    data.job_title !== ""
                      ? generateSlug(data.job_title)
                      : "default"
                  }
                  accept=".pdf"
                  onDataReceived={handleDataReceived}
                />
              </div>
              <div className="">
                <div className="border-none border-gray-900/10">
                  <h2 className="text-base/7 font-semibold text-gray-900">
                    Enter Location Information
                  </h2>
                  <p className="mt-1 text-sm/6 text-gray-600">
                    "Kindly fill in your corporate office address, ensuring it
                    includes the full location details such as street, city,
                    state, and postal code."
                  </p>
                            
                </div>
                <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                  <div className=" ">
                    <label className="font-bold py-2">Enter City</label>
                    <div className="mt-2">
                      <input
                        id="city"
                        name="city"
                        type="text"
                        value={data.city}
                        onChange={(e) => handleData("city", e.target.value)}
                        placeholder="Bengaluru"
                        autoComplete="address-level2"
                        className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                      />
                    </div>
                  </div>

                  <div className=" ">
                    <label className="font-bold py-2">Enter State</label>
                    <div className="mt-2">
                      <input
                        id="region"
                        name="region"
                        value={data.state}
                        onChange={(e) => handleData("state", e.target.value)}
                        type="text"
                        placeholder="Karnataka"
                        autoComplete="address-level1"
                        className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                      />
                    </div>
                  </div>

                  <div className=" ">
                    <label className="font-bold py-2">Enter Country </label>
                    <div className="mt-2">
                      <input
                        id="postal-code"
                        name="postal-code"
                        value={data.country}
                        onChange={(e) => handleData("country", e.target.value)}
                        type="text"
                        placeholder="India"
                        autoComplete="postal-code"
                        className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                      />
                    </div>
                  </div>
                  <div className=" ">
                    <label className="font-bold py-2">Enter Address</label>
                    <div className="mt-2">
                      <input
                        id="city"
                        value={data.address}
                        onChange={(e) => handleData("address", e.target.value)}
                        name="city"
                        type="text"
                        placeholder="koramongala, Bengaluru, India"
                        autoComplete="address-level2"
                        className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                      />
                    </div>
                  </div>

                  <div className=" ">
                    <label className="font-bold py-2">Enter Latitude</label>
                    <div className="mt-2">
                      <input
                        onChange={(e) => handleData("latitude", e.target.value)}
                        type="number"
                        value={data.latitude}
                        placeholder="12.345677"
                        className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                      />
                    </div>
                  </div>

                  <div className=" ">
                    <label className="font-bold py-2">Enter Longitude</label>
                    <div className="mt-2">
                      <input
                        onChange={(e) =>
                          handleData("longitude", e.target.value)
                        }
                        type="number"
                        placeholder="72.565548"
                        value={data.longitude}
                        className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-end gap-x-6">
          <button
            type="button"
            className="text-sm/6 font-semibold text-gray-900"
          >
            Cancel
          </button>

          {/* <button
            onClick={() => handleCreateJob()}
            className="rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
          >
            Save
          </button> */}

          <button
            onClick={() => handleUpdateJob()}
            className="rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
          >
            Update
          </button>
        </div>
      </form>
    </div>
  );
};

export default UpdateJob;
