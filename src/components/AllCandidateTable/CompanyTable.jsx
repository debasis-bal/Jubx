import React, { useState } from "react";
const CompanyTable = () => {
  const [socialLinks, setSocialLinks] = useState({
    linkedin: "",
    twitter: "",
    GitHub: "",
  });
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitted Social Links:", socialLinks);
  };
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
              Company Information
            </h2>

            <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
              <div className="sm:col-span-4 w-full md:w-[20vw]">
                <label
                  htmlFor="email"
                  className="block text-sm font-semibold text-gray-900"
                >
                  Company Name:-
                </label>
                <div className="mt-2.5">
                  <input
                    id="text"
                    name="text"
                    type="text"
                     placeholder="Your company name"
                    className="block w-full rounded-md bg-white px-3.5 py-2 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600"
                  />
                </div>
              </div>

              <div className="sm:col-span-4 w-full md:w-[20vw]">
                <label
                  htmlFor="email"
                  className="block text-sm font-semibold text-gray-900"
                >
                  Position:-
                </label>
                <div className="mt-2.5">
                  <input
                    id="text"
                    name="text"
                    type="text"
                    placeholder="Your position"
                     className="block w-full rounded-md bg-white px-3.5 py-2 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600"
                  />
                </div>
              </div>

              <div className="sm:col-span-4 w-full md:w-[20vw]">
                <label
                  htmlFor="email"
                  className="block text-sm font-semibold text-gray-900"
                >
                  Website:-
                </label>
                <div className="mt-2.5">
                  <input
   
                    placeholder="http://localhost:3000/"
                    className="block w-full rounded-md bg-white px-3.5 py-2 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600"
                  />
                </div>
              </div>

              <div className="sm:col-span-4 w-full md:w-[20vw]">
                <label
                  htmlFor="email"
                  className="block text-sm font-semibold text-gray-900"
                >
                  Total employee:-
                </label>
                <div className="mt-2.5">
                  <input
                    id="number"
                    name="number"
                    type="number"
                    
                     className="block w-full rounded-md bg-white px-3.5 py-2 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600"
                  />
                </div>
              </div>

              <div className="sm:col-span-4">
                <label
                  htmlFor="country"
                  className="block text-sm font-semibold text-gray-900"
                >
                  About Company:-
                </label>
                <div>
                  <textarea
                    className="w-full md:w-[60vw] lg:w-[40vw] border-1 gray rounded-lg mt-2.5"
                    name="ab"
                    id="textarea"
                    placeholder="Write something..."
                    rows={4}
                  ></textarea>
                </div>
              </div>

              <div className="sm:col-span-4">
                <h2 style={{ marginBottom: "20px" }}
                className="text-sm font-semibold text-gray-900"
                >Add Social Links:-</h2>

                {Object.keys(socialLinks).map((platform) => (
                  <div key={platform} style={{ marginBottom: "15px" }}>
                    <label style={{ display: "block", marginBottom: "5px" }}>
                      {platform.charAt(0).toUpperCase() + platform.slice(1)}:
                    </label>
                    <input
                      type="url"
                      name={platform}
                      value={socialLinks[platform]}
                      placeholder={`Enter ${platform} link`}
                      style={{
                        width: "100%",
                        padding: "8px",
                        
                        border: "1px solid #ccc",
                        borderRadius: "4px",
                        backgroundColor: "transparent",
                        outline: "none",
                      }}
                    />
                  </div>
                ))}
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

export default CompanyTable;
