import React, { useState } from "react";
import AssessmentStepper from "./AssessmentStepper";
import { PRIMARY_COLOR } from "../../constant";

const questions = [
  {
    id: 1,
    question:
      "What type of dressing is recommended for candidates during video interviews?",
    options: [
      "Casual clothing",
      "Business or business-casual attire",
      "Pajamas",
      "Sportswear",
    ],
    answer: "Business or business-casual attire",
  },
  {
    id: 2,
    question:
      "What should be the ideal background image for a candidate during a video interview?",
    options: [
      "A cluttered living room",
      "A neutral or professional background, like an office space",
      "A beach or vacation photo",
      "A dark, empty space",
    ],
    answer: "A neutral or professional background, like an office space",
  },
  {
    id: 3,
    question:
      "Why is background noise filtering important in a video interview?",
    options: [
      "To make the interview more casual",
      "To remove distractions and ensure clear communication",
      "To create a lively atmosphere",
      "To add background music during the interview",
    ],
    answer: "To remove distractions and ensure clear communication",
  },
  {
    id: 4,
    question:
      "Which of the following is NOT a suitable background image for a video interview?",
    options: [
      "A simple, clean office background",
      "A party scene",
      "A bookshelf with professional books",
      "A plain, neutral wall",
    ],
    answer: "A party scene",
  },
  {
    id: 5,
    question:
      "Why should candidates avoid using a cluttered background during a video interview?",
    options: [
      "It creates a relaxed interview environment",
      "It can distract the interviewer and reduce professionalism",
      "It makes the interview less formal",
      "It adds personality to the conversation",
    ],
    answer: "It can distract the interviewer and reduce professionalism",
  },
  {
    id: 6,
    question:
      "What is the best way to avoid interruptions during a video interview?",
    options: [
      "Keep your phone on loud and ignore calls",
      "Enable “Do Not Disturb” mode or mute notifications",
      "Switch off your phone completely",
      "Answer calls between interview questions",
    ],
    answer: "Enable “Do Not Disturb” mode or mute notifications",
  },
];

const CommunityRound = () => {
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
    <div>
      <div>
        <div
          style={{
            backgroundColor: "#f4f6f9",
            fontFamily: "Arial, sans-serif",
            padding: "40px 20px",
            color: "#333",
            minHeight: "100vh",
          }}
        >
          <div style={{
            marginBottom:"20px"
          }}>
            <h1
              style={{
                color: PRIMARY_COLOR,
              }}
            >
              * This assessment consists of 6 questions,please click on submit
              after you have completed
            </h1>
          </div>
          <div
            style={{
              maxWidth: "900px",
              margin: "0 auto",
              
              backgroundColor: "#ffffff",
              padding: "40px",
              borderRadius: "16px",
              boxShadow: "0 4px 15px rgba(0, 0, 0, 0.1)",
            }}
          >
            <h2
              style={{
                textAlign: "center",
                fontSize: "32px",
                color: "#3498db",
               }}
            >
              Community Section
            </h2>
            <p
              style={{
                fontSize: "18px",
                lineHeight: "1.6",
                color: "#555",
                marginTop: "20px",
              }}
            >
              A job portal community designed for video interviews must
              prioritize seamless communication and efficient hiring processes
              while maintaining a professional atmosphere. Employers and
              candidates should dress in business or business-casual attire to
              ensure a professional appearance during the interview. The
              community should offer video conferencing integration, allowing
              video calls to take place smoothly, with the option for candidates
              to customize their background images to add a touch of personality
              without distracting from the interview. A neutral or professional
              background image, such as an office space or clean, simple design,
              helps set the right tone. Additionally, the platform must provide
              tools for reducing noise, ensuring clear communication during the
              interview. Background noise filtering can help remove
              distractions, creating a more focused and productive interview
              environment. The community should also offer features like
              scheduling, candidate profile management, and collaborative
              feedback options, making the remote recruitment process smooth and
              efficient for both employers and job seekers.
            </p>
          </div>

          <div style={{ marginTop: "40px" }}>
            {!showResults ? (
              <div>
                {questions.map((q, index) => (
                  <div
                    key={q.id}
                    style={{
                      backgroundColor: "#ffffff",
                      padding: "20px",
                      marginBottom: "20px",
                      borderRadius: "8px",
                      border: "1px solid #ddd",
                      boxShadow: "0 2px 5px rgba(0, 0, 0, 0.1)",
                    }}
                  >
                    <h3
                      style={{
                        fontSize: "18px",
                        marginBottom: "10px",
                        fontWeight: "bold",
                      }}
                    >
                      {`Q ${index + 1}: ${q.question}`}
                    </h3>
                    {q.options.map((option, i) => (
                      <div
                        key={i}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          marginBottom: "12px",
                        }}
                      >
                        <input
                          type="radio"
                          name={`question-${q.id}`}
                          value={option}
                          checked={selectedAnswers[q.id] === option}
                          onChange={() => handleOptionChange(q.id, option)}
                          style={{
                            marginRight: "12px",
                            width: "20px",
                            height: "20px",
                            accentColor: "#3498db",
                          }}
                        />
                        <label
                          style={{
                            fontSize: "16px",
                            color: "#555",
                            cursor: "pointer",
                          }}
                        >
                          {option}
                        </label>
                      </div>
                    ))}
                  </div>
                ))}
                <button
                  onClick={handleSubmit}
                  style={{
                    backgroundColor: "#3498db",
                    color: "white",
                    padding: "12px 30px",
                    border: "none",
                    borderRadius: "8px",
                    cursor: "pointer",
                    fontSize: "16px",
                    fontWeight: "bold",
                    marginTop: "20px",
                    transition: "background-color 0.3s ease",
                  }}
                >
                  Submit
                </button>
              </div>
            ) : (
              <div style={{ textAlign: "center" }}>
                <h2
                  style={{
                    fontSize: "24px",
                    color: "#27ae60",
                    marginBottom: "20px",
                  }}
                >
                  Your Score: {score} / {questions.length}
                </h2>
                <button
                  onClick={resetQuiz}
                  style={{
                    backgroundColor: "#e74c3c",
                    color: "white",
                    padding: "12px 30px",
                    border: "none",
                    borderRadius: "8px",
                    cursor: "pointer",
                    fontSize: "16px",
                    fontWeight: "bold",
                    marginTop: "20px",
                    transition: "background-color 0.3s ease",
                  }}
                >
                  Retake Quiz
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommunityRound;
