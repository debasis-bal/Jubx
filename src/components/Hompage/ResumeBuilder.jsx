import React, { useState } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { Upload, message } from "antd";
import ImgCrop from "antd-img-crop";
import { PlusOutlined } from "@ant-design/icons";
import IconButton from "@mui/material/IconButton";
import { MdOutlineAddTask, MdAdd } from "react-icons/md";
import { Mail, Phone, MapPin } from "lucide-react";
import { FaMale, FaFemale } from "react-icons/fa";
import { MdDelete } from "react-icons/md";

const ResumeBuilder = () => {
  const [resumeData, setResumeData] = useState({
    fullName: "",
    email: "",
    phone: "",
    summary: "",
    profileImage: null,
    address: "",
    experience: [{ title: "", company: "", duration: "", description: "" }],
    education: [{ degree: "", institution: "", year: "" }],
    skills: [""],
    language: [""],
    interests: [""],
    declaration: "",
    signature: "",
  });
  const [fileList, setFileList] = useState([]);
  const [selectedGender, setSelectedGender] = useState("");

  const GenderList = [
    { name: "Male", icon: <FaMale size={16} /> },
    { name: "Female", icon: <FaFemale size={16} /> },
  ];

  // Handle input changes for top-level fields
  const handleChange = (e) => {
    const { name, value } = e.target;
    setResumeData((prevData) => ({ ...prevData, [name]: value }));
  };

  // Handle changes for array fields (experience, education, skills)
  const handleArrayChange = (index, field, value, arrayName) => {
    setResumeData((prevData) => {
      const newArray = [...prevData[arrayName]];
      if (arrayName === "skills") {
        newArray[index] = value;
      } else {
        newArray[index] = { ...newArray[index], [field]: value };
      }
      return { ...prevData, [arrayName]: newArray };
    });
  };

  const handleArrayLanguage = (index, field, value, arrayName) => {
    setResumeData((prevData) => {
      const newArray = [...prevData[arrayName]];
      if (arrayName === "language") {
        newArray[index] = value;
      } else {
        newArray[index] = { ...newArray[index], [field]: value };
      }
      return { ...prevData, [arrayName]: newArray };
    });
  };

  const handleArrayInterests = (index, field, value, arrayName) => {
    setResumeData((prevData) => {
      const newArray = [...prevData[arrayName]];
      if (arrayName === "interests") {
        newArray[index] = value;
      } else {
        newArray[index] = { ...newArray[index], [field]: value };
      }
      return { ...prevData, [arrayName]: newArray };
    });
  };

  // Add a new entry to an array field
  const addEntry = (arrayName, defaultEntry) => {
    setResumeData((prevData) => ({
      ...prevData,
      [arrayName]: [...prevData[arrayName], defaultEntry],
    }));
  };

  // Remove an entry from an array field
  const removeEntry = (index, arrayName) => {
    setResumeData((prevData) => ({
      ...prevData,
      [arrayName]: prevData[arrayName].filter((_, i) => i !== index),
    }));
  };

  // Handle gender selection
  const handleGender = (name) => {
    setSelectedGender(selectedGender === name ? "" : name);
  };

  // Enhance resume with AI
  const enhanceWithAI = async () => {
    const updatedData = { ...resumeData };
    if (updatedData.summary) {
      updatedData.summary =
        updatedData.summary
          .replace(/worked/gi, "excelled")
          .replace(/good/gi, "exceptional") +
        ' [AI Tip: Add a specific achievement, e.g., "Boosted sales by 30%"].';
    }

    updatedData.experience = updatedData.experience.map((exp) => {
      if (exp.description) {
        return {
          ...exp,
          description:
            exp.description
              .replace(/did/gi, "executed")
              .replace(/stuff/gi, "strategic initiatives")
              .replace(/managed/gi, "orchestrated") +
            " [AI Tip: Quantify results where possible].",
        };
      }
      return exp;
    });

    setResumeData(updatedData);
    message.success("Resume enhanced with AI!");
  };

  // Download resume as PDF
  // const downloadPDF = () => {
  //   const element = document.getElementById("resume-preview");
  //   if (!element) {
  //     message.error("Preview not ready yet!");
  //     return;
  //   }

  //   html2canvas(element, { scale: 2, useCORS: true, logging: true })
  //     .then((canvas) => {
  //       const imgData = canvas.toDataURL("image/jpeg", 0.98);
  //       const pdf = new jsPDF({
  //         orientation: "portrait",
  //         unit: "pt",
  //         format: [480, 842], // Width reduced from 595 to 400
  //       });

  //       const pageWidth = pdf.internal.pageSize.getWidth(); // 595 pt
  //       const pageHeight = pdf.internal.pageSize.getHeight(); // 842 pt
  //       const margin = 20; // 0.5 inch = 36 pt
  //       const availableWidth = pageWidth - 2 * margin; // 523 pt
  //       const availableHeight = pageHeight - 2 * margin; // 770 pt

  //       const canvasWidth = canvas.width;
  //       const canvasHeight = canvas.height;
  //       const aspectRatio = canvasHeight / canvasWidth;

  //       let imgWidth, imgHeight;
  //       if (aspectRatio <= availableHeight / availableWidth) {
  //         imgWidth = availableWidth;
  //         imgHeight = imgWidth * aspectRatio;
  //       } else {
  //         imgHeight = availableHeight;
  //         imgWidth = imgHeight / aspectRatio;
  //       }

  //       pdf.addImage(imgData, "JPEG", margin, margin, imgWidth, imgHeight);
  //       pdf.save(`${resumeData.fullName || "resume"}.pdf`);
  //     })
  //     .catch((error) => {
  //       console.error("PDF generation failed:", error);
  //       message.error("Failed to generate PDF. Check console for details.");
  //     });
  // };
  const downloadPDF = () => {
    const element = document.getElementById("resume-preview");
    if (!element) {
      message.error("Preview not ready yet!");
      return;
    }

    html2canvas(element, { scale: 2, useCORS: true, logging: true })
      .then((canvas) => {
        const imgData = canvas.toDataURL("image/jpeg", 0.98);
        const pdf = new jsPDF({
          orientation: "portrait",
          unit: "pt",
          format: [400, 842], // Width reduced from 595 to 400
        });

        const pageWidth = pdf.internal.pageSize.getWidth(); // 595 pt
        const pageHeight = pdf.internal.pageSize.getHeight(); // 842 pt
        const margin = 20; // 0.5 inch = 36 pt
        const availableWidth = pageWidth - 2 * margin; // 555 pt
        const availableHeight = pageHeight - 2 * margin; // 802 pt

        const canvasWidth = canvas.width;
        const canvasHeight = canvas.height;
        const aspectRatio = canvasHeight / canvasWidth;

        let imgWidth, imgHeight;
        if (aspectRatio <= availableHeight / availableWidth) {
          imgWidth = availableWidth;
          imgHeight = imgWidth * aspectRatio;
        } else {
          imgHeight = availableHeight;
          imgWidth = imgHeight / aspectRatio;
        }

        pdf.addImage(imgData, "JPEG", margin, margin, imgWidth, imgHeight);
        pdf.save(`${resumeData.fullName || "resume"}.pdf`);
      })
      .catch((error) => {
        console.error("PDF generation failed:", error);
        message.error("Failed to generate PDF. Check console for details.");
      });
  };

  // Custom upload handler for profile image
  const customUpload = ({ file, onSuccess, onError }) => {
    const reader = new FileReader();
    reader.onload = () => {
      setResumeData((prevData) => ({
        ...prevData,
        profileImage: reader.result,
      }));
      setFileList([
        { uid: file.uid, name: file.name, status: "done", url: reader.result },
      ]);
      onSuccess("ok");
    };
    reader.onerror = () => onError("Upload failed");
    reader.readAsDataURL(file);
  };

  // Handle upload change
  const handleUploadChange = ({ fileList: newFileList }) => {
    setFileList(newFileList);
  };

  // Preview uploaded image
  const handlePreview = async (file) => {
    let src = file.url || file.thumbUrl;
    if (!src && file.originFileObj) {
      src = await new Promise((resolve) => {
        const reader = new FileReader();
        reader.readAsDataURL(file.originFileObj);
        reader.onload = () => resolve(reader.result);
      });
    }
    const imgWindow = window.open(src);
    if (imgWindow) {
      imgWindow.document.write(`<img src="${src}" style="max-width: 100%;" />`);
    }
  };

  // Remove uploaded image
  const handleRemove = () => {
    setFileList([]);
    setResumeData((prevData) => ({
      ...prevData,
      profileImage: null,
    }));
    message.success("Profile image removed");
  };

  // Get selected gender icon
  const selectedGenderIcon = GenderList.find(
    (gender) => gender.name === selectedGender
  )?.icon;

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Form Section */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold mb-6 text-gray-900">
            Build Your Resume
          </h2>

          {/* Profile Image Upload */}
          <div className="mt-4 flex flex-col items-center bg-white p-6 rounded-lg shadow-md">
            <label className="text-lg font-semibold mb-3">Profile Image</label>
            <ImgCrop rotationSlider>
              <Upload
                customRequest={customUpload}
                listType="picture-card"
                fileList={fileList}
                onChange={handleUploadChange}
                onPreview={handlePreview}
                onRemove={handleRemove}
                maxCount={1}
                accept="image/*"
              >
                {fileList.length < 1 && (
                  <div>
                    <PlusOutlined />
                    <div className="mt-2">Upload</div>
                  </div>
                )}
              </Upload>
            </ImgCrop>
          </div>

          {/* Personal Information */}
          <div className="space-y-4 mb-6">
            <input
              type="text"
              name="fullName"
              value={resumeData.fullName}
              onChange={handleChange}
              placeholder="Full Name"
              className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="email"
              name="email"
              value={resumeData.email}
              onChange={handleChange}
              placeholder="Email"
              className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="tel"
              name="phone"
              value={resumeData.phone}
              onChange={handleChange}
              placeholder="Phone"
              className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <div>
              <label className="font-bold py-2 block">Address</label>
              <textarea
                name="address"
                value={resumeData.address}
                onChange={handleChange}
                placeholder="City, State, ZIP Code"
                className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows="2"
              />
            </div>

            {/* Gender Selection */}
            <div>
              <label className="font-bold py-2 block">Gender</label>
              <div className="flex gap-2 flex-wrap text-sm">
                {GenderList.map((item, index) => (
                  <div
                    key={index}
                    className={`rounded-md px-2 py-1 flex items-center cursor-pointer border ${
                      selectedGender === item.name
                        ? "bg-teal-100 border-none text-teal-800"
                        : "bg-white text-black border-gray-300"
                    }`}
                    onClick={() => handleGender(item.name)}
                  >
                    <IconButton size="small" edge="start">
                      {selectedGender === item.name ? (
                        <MdOutlineAddTask className="text-teal-600" />
                      ) : (
                        <MdAdd className="text-gray-500" />
                      )}
                    </IconButton>
                    {item.name}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <label className="font-bold py-2 block">
                Professional Summary
              </label>
              <textarea
                name="summary"
                value={resumeData.summary}
                onChange={handleChange}
                placeholder="Professional Summary"
                className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows="3"
              />
            </div>
          </div>

          {/* Experience Section */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-2">Experience</h3>
            {resumeData.experience.map((exp, index) => (
              <div key={`exp-${index}`} className="mb-4 p-4 border rounded-md">
                <input
                  type="text"
                  value={exp.title}
                  onChange={(e) =>
                    handleArrayChange(
                      index,
                      "title",
                      e.target.value,
                      "experience"
                    )
                  }
                  placeholder="Job Title"
                  className="w-full p-2 border rounded-md mb-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="text"
                  value={exp.company}
                  onChange={(e) =>
                    handleArrayChange(
                      index,
                      "company",
                      e.target.value,
                      "experience"
                    )
                  }
                  placeholder="Company"
                  className="w-full p-2 border rounded-md mb-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="text"
                  value={exp.duration}
                  onChange={(e) =>
                    handleArrayChange(
                      index,
                      "duration",
                      e.target.value,
                      "experience"
                    )
                  }
                  placeholder="Duration (e.g., Jan 2020 - Present)"
                  className="w-full p-2 border rounded-md mb-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <textarea
                  value={exp.description}
                  onChange={(e) =>
                    handleArrayChange(
                      index,
                      "description",
                      e.target.value,
                      "experience"
                    )
                  }
                  placeholder="Description"
                  className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows="2"
                />
                {resumeData.experience.length > 1 && (
                  <button
                    onClick={() => removeEntry(index, "experience")}
                    className="mt-2 text-red-500 hover:underline"
                  >
                    Remove
                  </button>
                )}
              </div>
            ))}
            <button
              onClick={() =>
                addEntry("experience", {
                  title: "",
                  company: "",
                  duration: "",
                  description: "",
                })
              }
              className="text-blue-500 hover:underline"
            >
              + Add Experience
            </button>
          </div>

          {/* Education Section */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-2">Education</h3>
            {resumeData.education.map((edu, index) => (
              <div key={`edu-${index}`} className="mb-4 p-4 border rounded-md">
                <input
                  type="text"
                  value={edu.degree}
                  onChange={(e) =>
                    handleArrayChange(
                      index,
                      "degree",
                      e.target.value,
                      "education"
                    )
                  }
                  placeholder="Degree"
                  className="w-full p-2 border rounded-md mb-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="text"
                  value={edu.institution}
                  onChange={(e) =>
                    handleArrayChange(
                      index,
                      "institution",
                      e.target.value,
                      "education"
                    )
                  }
                  placeholder="Institution"
                  className="w-full p-2 border rounded-md mb-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="text"
                  value={edu.year}
                  onChange={(e) =>
                    handleArrayChange(
                      index,
                      "year",
                      e.target.value,
                      "education"
                    )
                  }
                  placeholder="Year (e.g., 2020)"
                  className="w-full p-2 border rounded-md mb-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                {resumeData.education.length > 1 && (
                  <button
                    onClick={() => removeEntry(index, "education")}
                    className="mt-2 text-red-500 hover:underline"
                  >
                    Remove
                  </button>
                )}
              </div>
            ))}
            <button
              onClick={() =>
                addEntry("education", { degree: "", institution: "", year: "" })
              }
              className="text-blue-500 hover:underline"
            >
              + Add Education
            </button>
          </div>

          {/* Skills Section */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-2">Skills</h3>
            {resumeData.skills.map((skill, index) => (
              <div key={`skill-${index}`} className="flex mb-2 items-center">
                <input
                  type="text"
                  value={skill}
                  onChange={(e) =>
                    handleArrayChange(index, "", e.target.value, "skills")
                  }
                  placeholder="Skill"
                  className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                {resumeData.skills.length > 1 && (
                  <button
                    onClick={() => removeEntry(index, "skills")}
                    className="ml-2 text-red-500 hover:underline"
                  >
                    <MdDelete size={22} />
                  </button>
                )}
              </div>
            ))}
            <button
              onClick={() => addEntry("skills", "")}
              className="text-blue-500 hover:underline"
            >
              + Add Skill
            </button>
          </div>

          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-2">Language</h3>
            {resumeData.language.map((lan, index) => (
              <div key={`lan-${index}`} className="flex mb-2 items-center">
                <input
                  type="text"
                  value={lan}
                  onChange={(e) =>
                    handleArrayLanguage(index, "", e.target.value, "language")
                  }
                  placeholder="Language"
                  className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                {resumeData.language.length > 1 && (
                  <button
                    onClick={() => removeEntry(index, "language")}
                    className="ml-2 text-red-500 hover:underline"
                  >
                    <MdDelete size={22} />
                  </button>
                )}
              </div>
            ))}
            <button
              onClick={() => addEntry("language", "")}
              className="text-blue-500 hover:underline"
            >
              + Add Language
            </button>
          </div>

          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-2">Interests</h3>
            {resumeData.interests.map((int, index) => (
              <div key={`int-${index}`} className="flex mb-2 items-center">
                <input
                  type="text"
                  value={int}
                  onChange={(e) =>
                    handleArrayInterests(index, "", e.target.value, "interests")
                  }
                  placeholder="Interests"
                  className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                {resumeData.interests.length > 1 && (
                  <button
                    onClick={() => removeEntry(index, "interests")}
                    className="ml-2 text-red-500 hover:underline"
                  >
                    <MdDelete size={22} />
                  </button>
                )}
              </div>
            ))}
            <button
              onClick={() => addEntry("interests", "")}
              className="text-blue-500 hover:underline"
            >
              + Add Interests
            </button>
          </div>

          <div>
            <label className="font-bold py-2 block">Declaration</label>
            <textarea
              name="declaration"
              value={resumeData.declaration}
              onChange={handleChange}
              placeholder="Write declaration"
              className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows="2"
            />
          </div>

          <div>
            <label className="font-bold py-2 block">Signature</label>
            <textarea
              name="signature"
              value={resumeData.signature}
              onChange={handleChange}
              placeholder="Signature"
              className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows="1"
            />
          </div>

          <button
            onClick={enhanceWithAI}
            className="mt-6 w-full p-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            Enhance with AI
          </button>
        </div>

        {/* Preview Section */}
        <div className="bg-white p-6 w-full rounded-lg shadow-md">
          <div className="flex justify-end items-center">
            <button
              onClick={downloadPDF}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
            >
              Download PDF
            </button>
          </div>

          <div id="resume-preview" className="p-4 text-sm">
            <div className="flex flex-row gap-3 justify-between items-center">
              <div className=" text-start">
                <h3 className="text-xl font-semibold">
                  {resumeData.fullName || "Your Name"}
                </h3>

                <div className="text-gray-600 mt-2 flex flex-col justify-start gap-1">
                  <div className="flex items-center gap-1">
                    <div><Mail size={16} /></div>
                    <span>{resumeData.email || "email@example.com"}</span>
                  </div>

                  <div className="flex items-center gap-1">
                 <div>   <Phone size={16} /></div>
                    <span>{resumeData.phone || "123-456-7890"}</span>
                  </div>

                  <div className="flex items-center gap-1">
                    <MapPin size={16} />
                    <span>{resumeData.address || "City, State, ZIP Code"}</span>
                  </div>

                  {selectedGender && (
                    <div className="flex items-center gap-1">
                      {selectedGenderIcon}
                      <span>{selectedGender}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex justify-start mb-6">
                {resumeData.profileImage ? (
                  <img
                    src={resumeData.profileImage}
                    alt="Profile"
                    className="w-32 h-32 rounded-full object-cover border-2 border-gray-300"
                  />
                ) : (
                  <div className="w-32 h-32 rounded-full bg-gray-200 flex items-center justify-center">
                    <span className="text-gray-500">No Image</span>
                  </div>
                )}
              </div>
            </div>

            {resumeData.summary && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold border-b pb-1">
                  Professional Summary
                </h3>
                <p className="mt-2 text-gray-600 whitespace-pre-wrap">
                  {resumeData.summary}
                </p>
              </div>
            )}

            {resumeData.experience.some((exp) => exp.title || exp.company) && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold border-b pb-1">
                  Experience
                </h3>
                {resumeData.experience.map(
                  (exp, index) =>
                    (exp.title || exp.company) && (
                      <div key={`preview-exp-${index}`} className="mt-2">
                        <p className="font-medium">
                          {exp.title || "Job Title"} {exp.company && " - "}{" "}
                          {exp.company || ""}
                        </p>
                        {exp.duration && (
                          <p className="text-gray-600 text-sm">
                            {exp.duration}
                          </p>
                        )}
                        {exp.description && (
                          <p className="text-gray-600 whitespace-pre-wrap">
                            {exp.description}
                          </p>
                        )}
                      </div>
                    )
                )}
              </div>
            )}

            {resumeData.education.some(
              (edu) => edu.degree || edu.institution
            ) && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold border-b pb-1">
                  Education
                </h3>
                {resumeData.education.map(
                  (edu, index) =>
                    (edu.degree || edu.institution) && (
                      <div key={`preview-edu-${index}`} className="mt-2">
                        <p className="font-medium">{edu.degree || "Degree"}</p>
                        <p className="text-gray-600">
                          {edu.institution || "Institution"}
                          {edu.year && ` - ${edu.year}`}
                        </p>
                      </div>
                    )
                )}
              </div>
            )}

            {resumeData.skills.some((skill) => skill) && (
              <div>
                <h3 className="text-lg font-semibold border-b pb-1">Skills</h3>
                <ul className="mt-2 list-disc list-inside grid grid-cols-3">
                  {resumeData.skills.map(
                    (skill, index) =>
                      skill && (
                        <li
                          key={`preview-skill-${index}`}
                          className="text-gray-600"
                        >
                          {skill}
                        </li>
                      )
                  )}
                </ul>
              </div>
            )}

            {resumeData.language.some((lan) => lan) && (
              <div>
                <h3 className="text-lg font-semibold border-b pb-1">
                  Language
                </h3>
                <ul className="mt-2 list-disc list-inside columns-2">
                  {resumeData.language.map(
                    (lan, index) =>
                      lan && (
                        <li
                          key={`preview-lan-${index}`}
                          className="text-gray-600"
                        >
                          {lan}
                        </li>
                      )
                  )}
                </ul>
              </div>
            )}

            {resumeData.interests.some((int) => int) && (
              <div>
                <h3 className="text-lg font-semibold border-b pb-1">
                  Interests
                </h3>
                <ul className="mt-2 list-disc list-inside columns-2">
                  {resumeData.interests.map(
                    (int, index) =>
                      int && (
                        <li
                          key={`preview-int-${index}`}
                          className="text-gray-600"
                        >
                          {int}
                        </li>
                      )
                  )}
                </ul>
              </div>
            )}

            <div className="mt-6">
              <h3 className="text-lg font-semibold border-b pb-1">
                Declaration
              </h3>
              <p className="mt-2 text-gray-600 whitespace-pre-wrap">
                {resumeData.declaration}
              </p>
              <div className="flex justify-end">
                <p className="text-xl">
                  <u>{resumeData.signature}</u>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeBuilder;
