import React, { useState } from "react";
import AssessmentStepper from "./AssessmentStepper";
import { PRIMARY_COLOR } from "../../constant";

const questions = [
  {
    id: 1,
    question: "What should you avoid during an online video interview?",
    options: [
      "Talking about the company’s mission",   
      "Making eye contact with the interviewer",
      "Checking your phone or multitasking",
      " Asking questions about the role",
    ],
    answer: "Checking your phone or multitasking",
  },
  {
    id: 2,
    question:
      "What is the best way to maintain eye contact in a video interview?",
    options: [
      "Look at your screen the entire time",
      "Focus on the interviewer’s image",
      "Look at the camera to simulate direct eye contact",
      "Look at your notes frequently",
    ],
    answer: "Look at the camera to simulate direct eye contact",
  },
  {
    id: 3,
    question:
      "How should you handle technical issues during a video interview?",
    options: [
      "Ignore them and continue speaking",
      "Hang up immediately",
      "Pause and communicate with the interviewer to resolve the issue",
      "Keep speaking despite the issue",
    ],
    answer: "Pause and communicate with the interviewer to resolve the issue",
  },
  {
    id: 4,
    question:
      "Why is it important to test your technology before an online interview?",
    options: [
      "To impress the interviewer with advanced tech skills",
      "To make the interview more casual",
      "To ensure your camera, microphone, and internet connection are working properly",
      "To waste time before the interview",
    ],
    answer:
      "To ensure your camera, microphone, and internet connection are working properly",
  },
  {
    id: 5,
    question:
      "How can you minimize distractions during an online video interview?",
    options: [
      " Leave all devices on and active",
      "Have background music playing",
      "Turn off your phone, mute notifications, and inform others in your household",
      "Leave the room during the interview",
    ],
    answer:
      "Turn off your phone, mute notifications, and inform others in your household",
  },
  {
    id: 6,
    question: "What should you do if you can’t hear the interviewer clearly?",
    options: [
      "Ignore it and continue",
      "Ask the interviewer to speak louder",
      "Politely ask the interviewer to repeat or clarify the question",
      "Hang up and call back later",
    ],
    answer: "Politely ask the interviewer to repeat or clarify the question",
  },
];

const BehaviouralRound = () => {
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
             Behavioural Section
          </h2>
            <p
              style={{
                fontSize: "18px",
                lineHeight: "1.6",
                color: "#555",
                marginTop: "20px",
              }}
            >
              For an online video call interview, ensure you're in a quiet,
              well-lit space with a neutral background. Dress professionally, as
              you would for an in-person interview, even if it's from the waist
              up. Maintain eye contact by looking at the camera and avoid
              distractions like checking your phone or typing. Speak clearly and
              confidently, giving concise yet thoughtful answers, and actively
              listen to the interviewer. Mute your microphone when you're not
              speaking to reduce background noise. Show enthusiasm for the role
              and company, and remember to thank the interviewer at the end of
              the conversation.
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

export default BehaviouralRound;
