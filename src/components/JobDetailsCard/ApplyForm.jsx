// src/components/ApplicationForm.jsx
import { useState, useEffect, useContext } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import SelectResumeDialog from "./SelectResumeDialog";
import { BASE_URL } from "../../constant";
import jubsContext from "../../context/JUBSContext/JUBSContext";
import { useNavigate, useLocation } from "react-router-dom";

function ApplicationForm({ onBack }) {
  const searchQuery = useLocation();

  const queryParams = new URLSearchParams(searchQuery.search);

  const context = useContext(jubsContext);
  const { applyJub, getJobById, job } = context;

  const [formData, setFormData] = useState({
    name: JSON.parse(localStorage.getItem("me")).name,
    email: JSON.parse(localStorage.getItem("me")).email,
    phone: JSON.parse(localStorage.getItem("me")).phone,
    docs: null,
    linkedin: "",
    portfolio: "",
  });

  useEffect(() => {
    getJobById({
      id: queryParams.get("job_id") ? queryParams.get("job_id") : 1,
    });
  }, []);

  const navigate = useNavigate();

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    handleApplyJob();
    setIsSubmitting(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    console.log(e.target.files);
    // const { name } = e.target;
    // setFormData((prev) => ({
    //   ...prev,
    //   [name]: e.target.files[0],
    // }));
  };

  const [docsx, setDocsx] = useState([]);
  // const [docs, setDocs] = useState([]); // Assuming you need this for extracted docs

  // useEffect to update docs when docsx changes
  useEffect(() => {
    if (docsx.length > 0) {
      const extractedDocs = docsx.map((item) => item.document).filter(Boolean);

      setFormData((prevItem) => ({
        ...prevItem,
        docs: extractedDocs,
      }));
    } else {
      setFormData((prevItem) => ({
        ...prevItem,
        docs: null,
      }));
    }
  }, [docsx]);

  const handleFilters = async (filtersx) => {
    if (filtersx?.docs?.length > 0) {
      setDocsx(filtersx.docs); // Update docsx, which triggers useEffect
    }
  };

  const handleUpload = async (selectedFiles) => {
    try {
      if (selectedFiles.length > 0) {
        const formData = new FormData();

        for (let i = 0; i < selectedFiles.length; i++) {
          formData.append("profilex", selectedFiles[i]);
        }

        const queryParams = { folderName: "default" };

        const response = await fetch(
          `${BASE_URL}/uploadx?${new URLSearchParams(queryParams)}`,
          {
            method: "POST",
            headers: {
              // "Content-Type": "application/json",
              // Accept: "application/json",
            },
            body: formData,
          }
        );

        if (response.status === 200) {
          const json = await response.json();
          console.log(json.data);
          if(formData.docs){
            setFormData((prevItem) => ({
              ...prevItem,
              docs: [...prevItem.docs, ...json.data],
            }));
  
          }else{
            setFormData((prevItem) => ({
              ...prevItem,
              docs: json.data,
            }));
          }

         } else {
          // toast.error("Couldn't upload media(s), Try again later");
          console.log(response.status);
        }
      }
    } catch (e) {
      console.log(e);
      // toast.error("Couldn't upload media(s), Try again later");
    }
  };

  const handleUploadImages = (event) => {
    const files = Array.from(event.target.files);

    handleUpload(files);
  };

  const handleApplyJob = async () => {
    try {
      if (job && job.id > 0) {
 
        await applyJub({
          applicants: job.applicants ,
          data: {
            jub_id: queryParams.get("job_id") ? queryParams.get("job_id") : 1,
            mid: job.mid,

            uid: JSON.parse(localStorage.getItem("me"))
              ? JSON.parse(localStorage.getItem("me")).id
              : 0,
            name: formData.name,
            phone: formData.phone,
            email: formData.email,
            linkedin: formData.linkedin,
            portfolio: formData.portfolio,
            docs: formData.docs ? JSON.stringify(formData.docs) : null,
          },
        });
      }
    } catch (error) {
      // Perform operations based on rejected error
    }
  };
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <ToastContainer position="top-center" />

      <div className="container mx-auto px-4">
        <div className="bg-white shadow-lg rounded-xl p-8 max-w-3xl mx-auto border border-gray-100">
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-gray-800">
              Job Application Form
            </h2>
            <button
              onClick={() => navigate("/job_details")}
              className="text-blue-600 hover:text-blue-800 font-medium transition-colors duration-200"
            >
              ← Back to Job Listing
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Personal Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                  required
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                  required
                  placeholder="john.doe@email.com"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                  required
                  placeholder="+1 (555) 123-4567"
                />
              </div>
            </div>
            {/* <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Address
                </label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  className="w-full px-4 py-6 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                  placeholder="123 Main St, City, Country"
                />
              </div> */}

            {/* Files Upload */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <div className="flex flex-row gap-6 justify-start items-center">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Resume (PDF) *
                  </label>

                  <SelectResumeDialog onClose={handleFilters} />
                </div>

                {formData.docs && formData.docs.length > 0 ? (
                  <label className="block text-sm font-medium text-blue-700 mb-1 flex-wrap">
                    {formData.docs.map((cv) => cv.originalname).join(", ") ||
                      "None"}
                  </label>
                ) : null}

                <input
                  type="file"
                  name="resume"
                  multiple={true}
                  onChange={handleUploadImages}
                  className="w-full px-4 py-2 text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 transition-colors duration-200"
                  accept=".pdf"
                />
              </div>
              {/* <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Cover Letter (PDF)
                </label>
                <input
                  type="file"
                  name="coverLetter"
                  onChange={handleFileChange}
                  className="w-full px-4 py-2 text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 transition-colors duration-200"
                  accept=".pdf"
                />
              </div> */}
            </div>

            {/* Additional Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  LinkedIn Profile
                </label>
                <input
                  type="url"
                  name="linkedin"
                  value={formData.linkedin}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                  placeholder="https://linkedin.com/in/username"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Portfolio Website
                </label>
                <input
                  type="url"
                  name="portfolio"
                  value={formData.portfolio}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                  placeholder="https://yourportfolio.com"
                />
              </div>
            </div>

            <div className="flex justify-end space-x-4 pt-4 border-t border-gray-200">
              <button
                type="button"
                onClick={() => navigate("/job_details")}
                className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors duration-200"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className={`px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center ${
                  isSubmitting ? "opacity-75 cursor-not-allowed" : ""
                }`}
              >
                {isSubmitting ? (
                  <>
                    <svg
                      className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    Submitting...
                  </>
                ) : (
                  "Submit Application"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ApplicationForm;
