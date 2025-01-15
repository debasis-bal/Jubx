import React, { useState } from "react";
import * as Tabs from "@radix-ui/react-tabs";
import personalDetails from "./PersonalDetails";
import profileImg from "../../assets/images/kiran.png"; // Default image
import { PhoneCall, Send } from "lucide-react";
import Demo1 from "../CreateJobProfile/Jobtype";
import Demo2 from "../CreateJobProfile/Employementtype";

const CandidateProfile = () => {
  const tabItems = [
    "Personal Details",
    "Proffessional Details",
    "Other Details",
  ];

  const [activetab, setActivetab] = useState("Personal Details");

  const candidates = [
    {
      id: 1,
      image: profileImg,
      Name: "Anshuman Das",
      Tittle: "Sales Manager",
      Experience: "2y",
      job: "fulltime",
      location: "Bengaluru",
    },
  ];
  const [content, setContent] = useState("");

  const handleChange = (event) => {
    setContent(event.target.value);
  };

  const changeTabs = (item) => {
    setActivetab(item);
  };

  return (
    <div className="w-full max-w-7xl mx-auto">
      <div
        style={{
          backgroundColor: "#f9f4ff",
        }}
      >
        <section className="text-gray-600 body-font">
          {candidates.map((candidate) => (
            <div
              key={candidate.id}
              className="container mx-auto flex px-5 py-5 md:flex-row flex-col items-center relative"
              style={{ position: "relative" }}
            >
              <div
                style={{
                  position: "absolute",
                  top: "10px",
                  right: "10px",
                  display: "flex",
                  gap: "10px",
                  zIndex: 10,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    cursor: "pointer",
                    backgroundColor: "#fff",
                    padding: "10px",
                    borderRadius: "50px",
                    boxShadow: "0 2px 5px rgba(0, 0, 0, 0.2)",
                  }}
                >
                  <PhoneCall size={24} style={{ marginRight: "5px" }} />
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    cursor: "pointer",
                    backgroundColor: "#fff",
                    padding: "10px",
                    borderRadius: "50px",
                    boxShadow: "0 2px 5px rgba(0, 0, 0, 0.2)",
                  }}
                >
                  <Send size={24} style={{ marginRight: "5px" }} />
                </div>
              </div>

              <div>
                <img
                  style={{
                    height: "300px",
                    width: "250px",
                    objectFit: "cover",
                    borderRadius: "20px",
                  }}
                  src={candidate.image}
                  alt=""
                />
              </div>

              <div className="lg:flex-grow md:w-1/2 lg:pl-24 md:pl-16 flex flex-col md:items-start md:text-left items-center text-center">
                <h1 className="title-font sm:text-4xl text-3xl mb-4 font-medium text-gray-900">
                  {candidate.Name}
                </h1>
                <p className="mb-4 leading-relaxed text-lg">
                  {candidate.Tittle}
                </p>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    gap: "10px",
                  }}
                >
                  <button
                    style={{
                      border: "2px solid black",
                      padding: "5px 20px",
                      borderRadius: "10px",
                    }}
                  >
                    {candidate.Experience}
                  </button>

                  <button
                    style={{
                      border: "2px solid black",
                      padding: "5px 10px",
                      borderRadius: "10px",
                    }}
                  >
                    {candidate.job}
                  </button>

                  <button
                    style={{
                      border: "2px solid black",
                      padding: "5px 10px",
                      borderRadius: "10px",
                    }}
                  >
                    {candidate.location}
                  </button>
                </div>

                <div
                  className="w-[50vw] sm:w-[40vw] md:w-[30vw]"
                  style={{
                    // width: "20vw",
                    textAlign: "center",
                    marginTop: "10px",
                  }}
                >
                  <textarea
                    style={{
                      width: "100%",
                      height: "100px",
                      padding: "10px",
                      border: "1px solid #ccc",
                      borderRadius: "5px",
                      fontSize: "16px",
                      outline: "none",
                    }}
                    placeholder="Write something About you..."
                    value={content}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>
          ))}
        </section>
        <Tabs.Root
          className="max-w-screen-xl mx-auto px-4 md:px-8 mt-20"
          defaultValue="Personal Details"
        >
          <Tabs.List
            className="w-full border-b flex items-center gap-x-3 overflow-x-auto text-sm"
            aria-label="Manage your account"
          >
            {tabItems.map((item, idx) => (
              <Tabs.Trigger
                key={idx}
                className="group outline-none py-1.5 border-b-2 border-white text-gray-500 data-[state=active]:border-indigo-600 data-[state=active]:text-indigo-600"
                value={item}
                onClick={() => changeTabs(item)}
              >
                <div className="py-1.5 px-3 rounded-lg duration-150 group-hover:text-indigo-600 group-hover:bg-gray-50 group-active:bg-gray-100 font-medium">
                  {item}
                </div>
              </Tabs.Trigger>
            ))}
          </Tabs.List>
          {tabItems.map((item, idx) => (
            <Tabs.Content key={idx} className="py-6" value={item}>
              {activetab === "Personal Details" ? (
                <div>
                  <dl class="-my-3 divide-y divide-gray-100 text-sm">
                    <div class="grid grid-cols-1 gap-1 py-3 even:bg-gray-50 sm:grid-cols-1 sm:gap-4">
                      <dt class="font-medium text-gray-900">Name:</dt>
                      <div class="text-gray-700 sm:col-span-2">
                        <input
                          type="text"
                          placeholder="Enter your name"
                          class="w-[50vw] sm:w-[40vw] md:w-[40vw] lg:w-[15vw] px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>
                    </div>
                  </dl>

                  <dl class="-my-3 divide-y divide-gray-100 text-sm">
                    <div class="grid grid-cols-1 gap-1 py-3 even:bg-gray-50 sm:grid-cols-1 sm:gap-4">
                      <dt class="font-medium text-gray-900">Email:</dt>
                      <div class="text-gray-700 sm:col-span-2">
                        <input
                          type="text"
                          placeholder="Enter your Email"
                          class="w-[50vw] sm:w-[40vw] md:w-[40vw] lg:w-[15vw] px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>
                    </div>
                  </dl>

                  <dl class="-my-3 divide-y divide-gray-100 text-sm">
                    <div class="grid grid-cols-1 gap-1 py-3 even:bg-gray-50 sm:grid-cols-1 sm:gap-4">
                      <dt class="font-medium text-gray-900">Contact:</dt>
                      <div class="text-gray-700 sm:col-span-2">
                        <input
                          type="text"
                          placeholder="Enter your Ph_No"
                          class="w-[50vw] sm:w-[40vw] md:w-[40vw] lg:w-[15vw] px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black-500 focus:border-black"
                        />
                      </div>
                    </div>
                  </dl>

                  <dl class="-my-3 divide-y divide-gray-100 text-sm">
                    <div class="grid grid-cols-1 gap-1 py-3 even:bg-gray-50 sm:grid-cols-1 sm:gap-4">
                      <dt class="font-medium text-gray-900">Date of Birth:</dt>
                      <div class="text-gray-700 sm:col-span-2">
                        <input
                          type="date"
                          placeholder="Select your Date of Birth"
                          class="w-[50vw] sm:w-[40vw] md:w-[40vw] lg:w-[15vw] px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black-500 focus:border-black"
                        />
                      </div>
                    </div>
                  </dl>

                  <dl class="-my-3 divide-y divide-gray-100 text-sm">
                    <div class="grid grid-cols-1 gap-1 py-3 even:bg-gray-50 sm:grid-cols-1 sm:gap-4">
                      <dt class="font-medium text-gray-900">
                        Expected Salary:
                      </dt>
                      <div class="text-gray-700 sm:col-span-2">
                        <input
                          type="number"
                          placeholder="Enter your expected salary"
                          class="w-[50vw] sm:w-[40vw] md:w-[40vw] lg:w-[15vw] px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black-500 focus:border-black"
                          min="0"
                        />
                      </div>
                    </div>
                  </dl>

                  <dl class="-my-3 divide-y divide-gray-100 text-sm">
                    <div class="grid grid-cols-1 gap-1 py-3 even:bg-gray-50 sm:grid-cols-1 sm:gap-4">
                      <dt class="font-medium text-gray-900">Gender</dt>
                      <div class="text-gray-700 sm:col-span-2">
                        <label class="inline-flex items-center">
                          <input
                            type="radio"
                            name="title"
                            value="Mr"
                            class="form-radio text-blue-600"
                          />
                          <span class="ml-2">Male</span>
                        </label>
                        <label class="inline-flex items-center ml-4">
                          <input
                            type="radio"
                            name="title"
                            value="Mrs"
                            class="form-radio text-blue-600"
                          />
                          <span class="ml-2">Female</span>
                        </label>
                      </div>
                    </div>
                  </dl>

                  <div class="flex justify-end mt-6">
                    <button
                      type="button"
                      class="px-6 py-2 text-white bg-blue-600 rounded-md shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                    >
                      Save
                    </button>
                  </div>
                </div>
              ) : activetab === "Proffessional Details" ? (
                <div>
                  <dl class="-my-3 divide-y divide-gray-100 text-sm">
                    <div class="grid grid-cols-1 gap-1 py-3 even:bg-gray-50 sm:grid-cols-1 sm:gap-4">
                      <dt class="font-medium text-gray-900">Company Name:</dt>
                      <div class="text-gray-700 sm:col-span-2">
                        <input
                          type="text"
                          placeholder="Enter company name"
                          required
                          class="w-[50vw] sm:w-[40vw] md:w-[40vw] lg:w-[15vw] px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>
                    </div>
                  </dl>

                  <dl class="-my-3 divide-y divide-gray-100 text-sm">
                    <div class="grid grid-cols-1 gap-1 py-3 even:bg-gray-50 sm:grid-cols-1 sm:gap-4">
                      <dt class="font-medium text-gray-900">
                        Current job Title:
                      </dt>
                      <div class="text-gray-700 sm:col-span-2">
                        <input
                          type="text"
                          placeholder="Your job title"
                          class="w-[50vw] sm:w-[40vw] md:w-[40vw] lg:w-[15vw] px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>
                    </div>
                  </dl>

                  <dl class="-my-3 divide-y divide-gray-100 text-sm">
                    <div class="grid grid-cols-1 gap-1 py-3 even:bg-gray-50 sm:grid-cols-1 sm:gap-4">
                      <dt class="font-medium text-gray-900">
                        Total YOE (Years of Experience):
                      </dt>
                      <div class="text-gray-700 sm:col-span-2">
                        <input
                          type="number"
                          placeholder="Enter total years of experience"
                          class="w-[50vw] sm:w-[40vw] md:w-[40vw] lg:w-[15vw] px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black-500 focus:border-black"
                          min="0"
                        />
                      </div>
                    </div>
                  </dl>

                  <div class="flex justify-end mt-6">
                    <button
                      type="button"
                      class="px-6 py-2 text-white bg-blue-600 rounded-md shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                    >
                      Save
                    </button>
                  </div>
                </div>
              ) : (
                <form>
                  <div className="space-y-12">
                    <div className="border-b border-gray-900/10 pb-12">
                      <h2 className="text-base/7 font-semibold text-gray-900">
                        Other Information
                      </h2>

                      <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
                        <div className="sm:col-span-4 w-full md:w-[20vw]">
                          <label
                            htmlFor="email"
                            className="block text-sm font-semibold text-gray-900"
                          >
                            Total Experience:-
                          </label>
                          <div className="mt-2.5">
                            <input
                              id="number"
                              name="number"
                              type="number"
                              autoComplete="number"
                              placeholder="Your experience"
                              className="block w-full rounded-md bg-white px-3.5 py-2 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600"
                            />
                          </div>
                        </div>

                        <div className="sm:col-span-4 w-full md:w-[20vw]">
                          <label
                            htmlFor="email"
                            className="block text-sm font-semibold text-gray-900"
                          >
                            Language known:-
                          </label>
                          <div className="mt-2.5">
                            <input
                              placeholder="Hindi,English,Odia"
                              className="block w-full rounded-md bg-white px-3.5 py-2 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600"
                            />
                          </div>
                        </div>

                        <h2 className="sm:col-span-4  font-semibold text-gray-900">
                          Preferred
                        </h2>
                        <p className="sm:col-span-4">
                           
                          Find your preferred options tailored to your needs,
                          including ideal locations, cities, competitive
                          salaries, and dream job opportunities all in one
                          place!
                        </p>
                        <div className="sm:col-span-4 w-full md:w-[20vw]">
                          <label
                            htmlFor="email"
                            className="block text-sm font-semibold text-gray-900"
                          >
                            Role:-
                          </label>
                          <div className="mt-2.5">
                            <input
                              placeholder="Your role"
                              className="block w-full rounded-md bg-white px-3.5 py-2 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600"
                            />
                          </div>
                        </div>

                        <div className="sm:col-span-4 w-full md:w-[20vw]">
                          <label
                            htmlFor="email"
                            className="block text-sm font-semibold text-gray-900"
                          >
                            Location:-
                          </label>
                          <div className="mt-2.5">
                            <input
                              placeholder="Your location"
                              className="block w-full rounded-md bg-white px-3.5 py-2 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600"
                            />
                          </div>
                        </div>

                        <div className="sm:col-span-4">
                          <label
                            htmlFor="email"
                            className="block text-sm font-semibold text-gray-900"
                          >
                            Employement type:-
                          </label>
                          <div className="mt-2.5">
                            <Demo2 />
                          </div>
                        </div>

                        <div className="sm:col-span-4">
                          <label
                            htmlFor="email"
                            className="block text-sm font-semibold text-gray-900"
                          >
                            Work mode:-
                          </label>
                          <div className="mt-2.5">
                            <Demo1 />
                          </div>
                        </div>

                        <div className="sm:col-span-4">
                          <label
                            htmlFor="salary-range"
                            className="block text-sm font-semibold text-gray-900"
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
              )}
            </Tabs.Content>
          ))}
        </Tabs.Root>
      </div>
    </div>
  );
};

export default CandidateProfile;
