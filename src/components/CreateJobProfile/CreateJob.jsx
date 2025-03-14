"use client";
import React from "react";
import { ChevronDownIcon } from "@heroicons/react/16/solid";
import { Tabs } from "@chakra-ui/react";

import Demo1 from "./Jobtype";
import Demo2 from "./Employementtype";
import Demo3 from "./Prefferedtype";

import jubsContext from "../../context/JUBSContext/JUBSContext";

import { SegmentedControl } from "../ui/segmented-control";
import { useState, useContext } from "react";
import { Provider } from "../ui/provider";
const CreateJob = () => {
  const context = useContext(jubsContext);
  const { addJub } = context;

  const [data, setData] = useState({
    name: "",
    phone: "",
    email: "",
    image: "",
    age: 0,
    gender: "",
    address: "",
    language: "",
    experience: 0,

    mid: 13,
    job_title: "",
    category: "",
    jd: "",
    benifits: "",
    address: "",
    latitude: 0.0,
    longitude: 0.0,
    min_pay: 0,
    max_pay: 0,
    skills: '',
    official_notification: '{"data": []}',
    emp_type: "",
    work_mode: "",
    experience_level: "",
    years_of_experience: 0,
    city: "",
    state: "",
    country: "",
    applicants: "{}",
  });

  const handleData = (key, value) => {
    setData((prevItem) => ({
      ...prevItem,
      [key]: value,
    }));
  };

  const updateUserX = async () => {
    try {
      await addJub({
        data: data,
      });
    } catch (error) {
      // Perform operations based on rejected error
    }
  };
  const handleSubmit = (event) => {
    event.preventDefault();
  };

  return (
    <div
      style={{
        padding: "50px",
      }}
      className="w-full max-w-7xl mx-auto "
    >
      <form>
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
                <label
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
                />
              </div>

              <div className="">
                <label
                  htmlFor="email"
                  className="block text-sm/6 font-medium text-gray-900"
                >
                  Job category:-
                </label>
                <div>


                  <Provider>
                    <SegmentedControl
                      value={data.language}
                     // onValueChange={(e) => setValue(e.value)}
                      items={["Sales", "Digital marketing"]}
                    />
                  </Provider>
                  
                </div>
              </div>

              <div className=" ">
                <label
                  htmlFor="salary-range"
                  className="block text-sm/6 font-medium text-gray-900"
                >
                  Salary range:-
                </label>
                <div className="mt-2 flex items-center gap-4">
                  <div className="w-[30vw] md:w-[10vw]">
                    <input
                      type="number"
                      id="min-salary"
                      name="min-salary"
                      placeholder="Minimum"
                      className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm"
                    />
                  </div>
                  <span className="text-gray-500">to</span>
                  <div className="w-[30vw] md:w-[10vw]">
                    <input
                      type="number"
                      id="max-salary"
                      name="max-salary"
                      placeholder="Maximum"
                      className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm"
                    />
                  </div>
                </div>
              </div>

              <div className=" ">
                <label
                  htmlFor="email"
                  className="block text-sm/6 font-medium text-gray-900"
                >
                  Job type:-
                </label>
                <div>
                  <Demo1 />
                </div>
              </div>

              <div className=" ">
                <label
                  htmlFor="email"
                  className="block text-sm/6 font-medium text-gray-900"
                >
                  Employement type:-
                </label>
                <div>
                  <Demo2 />
                </div>
              </div>

              <div className=" ">
                <label
                  htmlFor="email"
                  className="block text-sm/6 font-medium text-gray-900"
                >
                  Preffered type:-
                </label>
                <div>
                  <Demo3 />
                </div>
              </div>

              <div className="  ">
                <label
                  htmlFor="experience"
                  className="block text-sm font-medium text-gray-900"
                >
                  Experience:-
                </label>
                <div className="mt-2 grid grid-cols-1 w-[25vw] md:w-[20vw] lg:w-[15vw] xl:w-[7vw]">
                  <select
                    id="experience"
                    name="experience"
                    autoComplete="experience-name"
                    className="col-start-1 row-start-1 w-full appearance-none rounded-md bg-white py-1.5 pl-3 pr-8 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm"
                  >
                    <option>1 Year</option>
                    <option>2 Year</option>
                    <option>2.5 Year</option>
                    <option>3 Year</option>
                  </select>
                  <ChevronDownIcon
                    aria-hidden="true"
                    className="pointer-events-none col-start-1 row-start-1 mr-2 size-5 self-center justify-self-end text-gray-500 sm:size-4"
                  />
                </div>
              </div>

              <div className=" ">
                <label
                  htmlFor="country"
                  className="block text-sm/6 font-medium text-gray-900"
                >
                  Job description:-
                </label>
                <div>
                  <textarea
                    className="w-full md:w-[60vw] lg:w-[40vw] border-1 rounded-lg"
                    name=""
                    id=""
                    rows={4}
                  ></textarea>
                </div>
              </div>

              <div className=" ">
                <label
                  htmlFor="country"
                  className="block text-sm/6 font-medium text-gray-900"
                >
                  Benifits:-
                </label>
                <div>
                  <textarea
                    className="w-full md:w-[60vw] lg:w-[40vw] border-1 rounded-lg"
                    name=""
                    id=""
                    rows={4}
                  ></textarea>
                </div>
              </div>

              <div className=" ">
                <label
                  htmlFor="official-notification"
                  className="block text-sm font-medium text-gray-900"
                >
                  Official Notification:-
                </label>
                <div className="mt-2">
                  <input
                    type="file"
                    id="official-notification"
                    name="official-notification"
                    accept=".pdf"
                    className="w-full md:w-[60vw] lg:w-[30vw] border-2 rounded-lg py-2 px-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-green"
                  />
                </div>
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
                    <label
                      htmlFor="city"
                      className="block text-sm/6 font-medium text-gray-900"
                    >
                      Enter City
                    </label>
                    <div className="mt-2">
                      <input
                        id="city"
                        name="city"
                        type="text"
                        placeholder="Bengaluru"
                        autoComplete="address-level2"
                        className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                      />
                    </div>
                  </div>

                  <div className=" ">
                    <label
                      htmlFor="region"
                      className="block text-sm/6 font-medium text-gray-900"
                    >
                      Enter State
                    </label>
                    <div className="mt-2">
                      <input
                        id="region"
                        name="region"
                        type="text"
                        placeholder="Karnataka"
                        autoComplete="address-level1"
                        className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                      />
                    </div>
                  </div>

                  <div className=" ">
                    <label
                      htmlFor="postal-code"
                      className="block text-sm/6 font-medium text-gray-900"
                    >
                      Enter Country
                    </label>
                    <div className="mt-2">
                      <input
                        id="postal-code"
                        name="postal-code"
                        type="text"
                        placeholder="India"
                        autoComplete="postal-code"
                        className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                      />
                    </div>
                  </div>
                  <div className=" ">
                    <label
                      htmlFor="city"
                      className="block text-sm/6 font-medium text-gray-900"
                    >
                      Enter Address
                    </label>
                    <div className="mt-2">
                      <input
                        id="city"
                        name="city"
                        type="text"
                        placeholder="koramongala, Bengaluru, India"
                        autoComplete="address-level2"
                        className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                      />
                    </div>
                  </div>

                  <div className=" ">
                    <label
                      htmlFor="region"
                      className="block text-sm/6 font-medium text-gray-900"
                    >
                      Enter Latitude
                    </label>
                    <div className="mt-2">
                      <input
                        id="region"
                        name="region"
                        type="number"
                        placeholder="12.345677"
                        autoComplete="address-level1"
                        className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                      />
                    </div>
                  </div>

                  <div className=" ">
                    <label
                      htmlFor="postal-code"
                      className="block text-sm/6 font-medium text-gray-900"
                    >
                      Enter Longitude
                    </label>
                    <div className="mt-2">
                      <input
                        id="postal-code"
                        name="postal-code"
                        type="number"
                        placeholder="72.565548"
                        autoComplete="postal-code"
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
          <button
            type="submit"
            className="rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
          >
            Save
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateJob;
