import React, { useState } from "react";

const EmploymentExperience = () => {
  const [experienceData, setExperienceData] = useState([
    {
      jobTitle: "",
      companyName: "",
      location: "",
      startDate: "",
      endDate: "",
      jobDescription: "",
      skills: [""], 
      reasonForLeaving: "",
    },
  ]);

  const handleChange = (e, index, skillIndex) => {
    const { name, value } = e.target;
    const updatedExperience = [...experienceData];
    if (name === "skills") {
      updatedExperience[index][name][skillIndex] = value; 
    } else {
      updatedExperience[index][name] = value;
    }
    setExperienceData(updatedExperience);
  };




  return (
    <div style={{
        backgroundColor:"black"
    }}>
      <div className="isolate bg-white p-8">
        <h2 className="text-3xl font-bold mb-4">Employment Experience</h2>
        <form className="space-y-6">
          {experienceData.map((experience, index) => (
            <div key={index} className="border p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4">Job #{index + 1}</h3>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor={`jobTitle-${index}`}
                    className="block text-sm font-medium text-gray-700"
                  >
                    Job Title
                  </label>
                  <input
                    type="text"
                    id={`jobTitle-${index}`}
                    name="jobTitle"
                    value={experience.jobTitle}
                    onChange={(e) => handleChange(e, index)}
                    className="mt-1 block w-full px-3 py-2 border rounded-md"
                    required
                  />
                </div>
                <div>
                  <label
                    htmlFor={`companyName-${index}`}
                    className="block text-sm font-medium text-gray-700"
                  >
                    Company Name
                  </label>
                  <input
                    type="text"
                    id={`companyName-${index}`}
                    name="companyName"
                    value={experience.companyName}
                    onChange={(e) => handleChange(e, index)}
                    className="mt-1 block w-full px-3 py-2 border rounded-md"
                    required
                  />
                </div>
                <div>
                  <label
                    htmlFor={`location-${index}`}
                    className="block text-sm font-medium text-gray-700"
                  >
                    Designation
                  </label>
                  <input
                    type="text"
                    id={`location-${index}`}
                    name="location"
                    value={experience.location}
                    onChange={(e) => handleChange(e, index)}
                    className="mt-1 block w-full px-3 py-2 border rounded-md"
                  />
                </div>

                <div>
                  <label
                    htmlFor={`location-${index}`}
                    className="block text-sm font-medium text-gray-700"
                  >
                    Location
                  </label>
                  <input
                    type="text"
                    id={`location-${index}`}
                    name="location"
                    value={experience.location}
                    onChange={(e) => handleChange(e, index)}
                    className="mt-1 block w-full px-3 py-2 border rounded-md"
                  />
                </div>
 
 
                <div className="sm:col-span-2">
                  <label
                    htmlFor={`jobDescription-${index}`}
                    className="block text-sm font-medium text-gray-700"
                  >
                    Job Responsibilities
                  </label>
                  <textarea
                    id={`jobDescription-${index}`}
                    name="jobDescription"
                    rows="4"
                    value={experience.jobDescription}
                    onChange={(e) => handleChange(e, index)}
                    className="mt-1 block w-full px-3 py-2 border rounded-md"
                    required
                  />
                </div>
              </div>
            </div>
          ))}

          <div className="mt-6">
            <button
              style={{
                width: "30%",
              }}
              type="submit"
              className="w-full bg-indigo-600 text-white py-2 rounded-md hover:bg-indigo-500"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EmploymentExperience;
