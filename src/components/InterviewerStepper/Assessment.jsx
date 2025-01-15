import React, { useState } from "react";
import AssessmentStepper from "./AssessmentStepper";

const questions = [
  {
    id: 1,
    question: "What is the primary purpose of a job portal?",
    options: [
      "To connect job seekers with educational institutions",
      "To provide a platform for job seekers and employers to connect",
      "To host online meetings and events",
      "To create social media connections",
    ],
    answer: "To provide a platform for job seekers and employers to connect",
  },
  {
    id: 2,
    question: "What information do job seekers provide on a job portal?",
    options: [
      "Personal blogs and hobbies",
      "Travel history and preferences",
      "Name, contact details, education, work experience, and skills",
      "Details of their family members",
    ],
    answer: "Name, contact details, education, work experience, and skills",
  },
  {
    id: 3,
    question: "How do job portals match candidates with job openings?",
    options: [
      "Random selection of resumes",
      "Manual review by employers",
      "Algorithms that analyze profiles and job requirements",
      "Referrals from other users",
    ],
    answer: "Algorithms that analyze profiles and job requirements",
  },
  {
    id: 4,
    question: "What has revolutionized the employment landscape?",
    options: [
      "Job portals",
      "Traditional newspapers",
      "Networking events",
      "Government regulations",
    ],
    answer: "Job portals",
  },
  {
    id: 5,
    question: "What is a common challenge for job portals?",
    options: [
      "Overabundance of resumes",
      "Fraudulent job postings",
      "Lack of job listings",
      "Expensive subscription fees",
    ],
    answer: "Fraudulent job postings",
  },
  {
    id: 6,
    question: "What do job portals provide to enhance employability?",
    options: [
      "Entertainment videos",
      "Career resources and tips",
      "Travel guides",
      "Health services",
    ],
    answer: "Career resources and tips",
  },
];

const AssessmentPage = () => {
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [score, setScore] = useState(0);

  const handleOptionChange = (questionId, option) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionId]: option,
    }));
  };

  const handleSubmit = () => {
    let calculatedScore = 0;
    questions.forEach((question) => {
      if (selectedAnswers[question.id] === question.answer) {
        calculatedScore++;
      }
    });
    setScore(calculatedScore);
    setShowResults(true);
  };

  const resetQuiz = () => {
    setSelectedAnswers({});
    setShowResults(false);
    setScore(0);
  };

  return (
    <div style={{
      display:"flex",
      flexDirection:"row"
    }}>
      <div>
        <AssessmentStepper />
      </div>
    </div>
  );
};

export default AssessmentPage;
