import React, { useState } from "react";
import Select from "react-select";

// Predefined skill options
const skillOptions = [
  { value: "JavaScript", label: "JavaScript" },
  { value: "React", label: "React" },
  { value: "Node.js", label: "Node.js" },
  { value: "Python", label: "Python" },
  { value: "Data Analysis", label: "Data Analysis" },
  { value: "Project Management", label: "Project Management" },
  { value: "Communication", label: "Communication" },
];

const EmployeeSkillsPage = () => {
  const [skillsData, setSkillsData] = useState([]);
  const [formData, setFormData] = useState({
    selectedSkills: [],
    proficiency: "",
    yearsOfExperience: "",
    certification: "",
  });

  // Handle multi-select skill selection
  const handleMultiSelectChange = (selectedOptions) => {
    setFormData((prevData) => ({
      ...prevData,
      selectedSkills: selectedOptions || [],
    }));
  };

  // Handle input changes for other form fields
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };

  // Submit form to add skill data
  const handleSubmit = (e) => {
    e.preventDefault();
    setSkillsData((prevData) => [...prevData, formData]);
    setFormData({
      selectedSkills: [],
      proficiency: "",
      yearsOfExperience: "",
      certification: "",
    });
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1>Employee Skills Page</h1>
      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <div style={{ marginBottom: "10px" }}>
          <label>
            Select Skills:
            <Select
              options={skillOptions}
              isMulti
              value={formData.selectedSkills}
              onChange={handleMultiSelectChange}
              placeholder="Select skills..."
            />
          </label>
        </div>
        <div style={{ marginBottom: "10px" }}>
          <label>
            Proficiency Level:
            <select
              name="proficiency"
              value={formData.proficiency}
              onChange={handleChange}
              required
            >
              <option value="">Select</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
              <option value="Expert">Expert</option>
            </select>
          </label>
        </div>
        <div style={{ marginBottom: "10px" }}>
          <label>
            Years of Experience:
            <input
              type="number"
              name="yearsOfExperience"
              value={formData.yearsOfExperience}
              onChange={handleChange}
              required
            />
          </label>
        </div>
        <div style={{ marginBottom: "10px" }}>
          <label>
            Certification (if any):
            <input
              type="text"
              name="certification"
              value={formData.certification}
              onChange={handleChange}
            />
          </label>
        </div>
        <button type="submit">Add Skill</button>
      </form>

      <h2>Employee Skills List</h2>
      {skillsData.length > 0 ? (
        <table border="1" cellPadding="10" style={{ width: "100%" }}>
          <thead>
            <tr>
              <th>Skills</th>
              <th>Proficiency</th>
              <th>Years of Experience</th>
              <th>Certification</th>
            </tr>
          </thead>
          <tbody>
            {skillsData.map((skill, index) => (
              <tr key={index}>
                <td>{skill.selectedSkills.map((s) => s.label).join(", ")}</td>
                <td>{skill.proficiency}</td>
                <td>{skill.yearsOfExperience}</td>
                <td>{skill.certification || "N/A"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No skills added yet.</p>
      )}
    </div>
  );
};

export default EmployeeSkillsPage;
