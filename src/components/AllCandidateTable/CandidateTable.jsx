import React from "react";
import { ChevronDownIcon } from "@heroicons/react/16/solid";
import Demo1 from "../CreateJobProfile/Jobtype";
import Demo2 from "../CreateJobProfile/Employementtype";
const CandidateTable = () => {
  return (
    <div
      style={{
        padding: "50px",
      }}
    >
      <form>
        <div className="space-y-12">
          <div className="border-b border-gray-900/10 pb-12">
            <h2 className="text-base/7 font-semibold text-gray-900">
              Candidate Information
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

              <div className="sm:col-span-4 w-full md:w-[20vw]">
                <label
                  htmlFor="experience"
                  className="block text-sm font-semibold text-gray-900"
                >
                  Skills:-
                </label>
                <div className="mt-2 grid grid-cols-1 w-[25vw] md:w-[20vw] lg:w-[15vw] xl:w-[20vw]">
                  <select
                    id="experience"
                    name="experience"
                    autoComplete="experience-name"
                    className="px-3.5 py-2 col-start-1 row-start-1 w-full appearance-none rounded-md bg-white py-1.5 pl-3 pr-8 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm"
                  >
                    <option>Skill 1</option>
                    <option>Skill 2</option>
                    <option>Skill 3</option>
                    <option>Skill 4</option>
                  </select>
                  <ChevronDownIcon
                    aria-hidden="true"
                    className="pointer-events-none col-start-1 row-start-1 mr-2 size-5 self-center justify-self-end text-gray-500 sm:size-4"
                  />
                </div>
              </div>

              <h2 className="sm:col-span-4 text-base/7 font-semibold text-gray-900">
                Preferred
              </h2>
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
                <div 
                className="mt-2.5"
                >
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
    </div>
  );
};

export default CandidateTable;
