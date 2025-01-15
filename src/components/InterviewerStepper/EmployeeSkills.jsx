import React, { useState } from "react";
import { PRIMARY_COLOR } from "../../constant";

const EmploymentSkills = () => {
  const [skills, setSkills] = useState([
    "Sales executive",
    "Asst sales manager",
    "Sales manager",
    "Sr sales manager",
    "Team leader Sales",
    "AGM-Sales",
    "DGM-Sales",
    "AVP-Sales",
    "VP-Sales",
    "Director-Sales",
    "CEO",
    "Executive-Channel Sales",
    "Manager-Channel Sales",
    "Sr Manager-Channel Sales",
    "AGM-Channel Sales",
    "DGM-Channel Sales",
    "Channel Sales Head",
    "Executive-CRM",
    "Manager-CRM",
    "Operation Head",
    "Digital Marketing-Executive",
    "Digital Marketing-Sr Executive",
    "Digital Marketing-Manager",
    "Digital Marketing-Head",
    "Chief Marketing Officer",

  ]);
  const [selectedSkills, setSelectedSkills] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [showAll, setShowAll] = useState(false);  

  const handleSkillClick = (skill) => {
    if (!selectedSkills.includes(skill)) {
      setSelectedSkills([...selectedSkills, skill]);
    } else {
      setSelectedSkills(selectedSkills.filter((s) => s !== skill)); 
    }
  };

  const handleAddSkill = (e) => {
    if (e.key === "Enter" && e.target.value.trim() !== "") {
      const newSkill = e.target.value.trim();
      if (!skills.includes(newSkill)) {
        setSkills([...skills, newSkill]);
      }
      e.target.value = "";
    }
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value.toLowerCase());
  };

   const filteredSkills = skills.filter((skill) =>
    skill.toLowerCase().includes(searchTerm)
  );

   const visibleSkills = showAll ? filteredSkills : filteredSkills.slice(0, 10);

  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: "20px" }}>
      <h2>Employment Skills</h2>

       <div>
        <input
          type="text"
          placeholder="Search or add a skill..."
          value={searchTerm}
          onChange={handleSearch}
          onKeyDown={handleAddSkill}
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "15px",
            border: "1px solid #ccc",
            borderRadius: "5px",
            boxShadow: "inset 0 1px 3px rgba(0, 0, 0, 0.1)",
          }}
        />
      </div>

       <div>
        <h4>Skills:</h4>
        <div>
          {visibleSkills.map((skill, index) => (
            <span
              key={index}
              onClick={() => handleSkillClick(skill)}
              style={{
                display: "inline-block",
                margin: "5px",
                padding: "8px 12px",
                backgroundColor: selectedSkills.includes(skill)
                  ? "black"
                  : "white",
                color: selectedSkills.includes(skill) ? "white" : "black",
                borderRadius: "20px",
                cursor: "pointer",
                border: "1px solid black",
                boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
              }}
            >
              {skill}
            </span>
          ))}
          {filteredSkills.length === 0 && (
            <p style={{ color: "gray" }}>No skills found</p>
          )}
        </div>

         {filteredSkills.length > 5 && (
          <div style={{ marginTop: "10px" }}>
            <button
              onClick={() => setShowAll(!showAll)}
              style={{
                padding: "8px 16px",
                
                backgroundColor: PRIMARY_COLOR,
                color: "white",
                borderRadius: "10px",
                cursor: "pointer",
              }}
            >
              {showAll ? "Show Less" : "Show More"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default EmploymentSkills;
