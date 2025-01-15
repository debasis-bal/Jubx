import React, { useState } from "react";
import { PRIMARY_COLOR } from "../../constant";

const questions = [
  {
    id: 1,
    question:
      "What is the purpose of a technical assessment in a job portal's evaluation process?",
    options: [
      "To evaluate candidates' proficiency in job-relevant technical skills",
      "To assess communication skills",
      "To test team management capabilities",
      "To assess general knowledge",
    ],
    answer:
      "To evaluate candidates' proficiency in job-relevant technical skills",
  },
  {
    id: 2,
    question: "How are the questions in a technical assessment structured?",
    options: [
      "Questions progress from easy to medium to hard",
      "All questions have the same difficulty level",
      "Questions are randomized without a pattern",
      "Questions only focus on one difficulty level",
    ],
    answer: "Questions progress from easy to medium to hard",
  },
  {
    id: 3,
    question:
      "What types of questions are typically included in the initial stage of the technical assessment?",
    options: [
      "General aptitude and foundational technical knowledge",
      "Advanced algorithmic problems",
      "System design case studies",
      "Scenario-based decision-making tasks",
    ],
    answer: "General aptitude and foundational technical knowledge",
  },
  {
    id: 4,
    question:
      "What is the focus of medium-difficulty questions in a technical assessment?",
    options: [
      "Real-world problem-solving and practical applications",
      "Testing theoretical knowledge without application",
      "Advanced system design and innovation",
      "General workplace etiquette",
    ],
    answer: "Real-world problem-solving and practical applications",
  },
  {
    id: 5,
    question:
      "How does the structure of the technical assessment benefit employers?",
    options: [
      "By identifying the most capable candidates for technical roles",
      "By making the hiring process faster",
      "By eliminating candidates who lack general knowledge",
      "By focusing on non-technical attributes",
    ],
    answer: "By identifying the most capable candidates for technical roles",
  },
  {
    id: 6,
    question:
      "Why are questions of varying difficulty levels included in a technical assessment?",
    options: [
      "To evaluate knowledge, adaptability, and problem-solving skills comprehensively",
      "To make the assessment entertaining",
      "To focus only on theoretical knowledge",
      "To challenge candidates with irrelevant topics",
    ],
    answer:
      "To evaluate knowledge, adaptability, and problem-solving skills comprehensively",
  },
];

const TechnicalRound = () => {
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [score, setScore] = useState(0);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleOptionChange = (questionId, option) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionId]: option,
    }));
  };

  const handleSubmit = () => {
    let calculatedScore = 0;
    let totalAnswered = 0;

    questions.forEach((question) => {
      if (selectedAnswers[question.id]) {
        totalAnswered++;
        if (selectedAnswers[question.id] === question.answer) {
          calculatedScore++;
        }
      }
    });

    setScore(`${calculatedScore} / ${totalAnswered}`);
    setShowResults(true);
    if (calculatedScore === questions.length) {
      setIsSuccess(true);
    }
  };

  const resetQuiz = () => {
    setSelectedAnswers({});
    setShowResults(false);
    setScore(0);
    setIsSuccess(false);
  };

  return (
    <div>
      <div
        style={{
          backgroundColor: "#f4f6f9",
          fontFamily: "Arial, sans-serif",
          padding: "50px 20px",
          color: "#333",
          minHeight: "100vh",
        }}
      >
        <div style={{ marginBottom: "20px" }}>
          <h1
            style={{
              color: PRIMARY_COLOR,
            }}
          >
            * This assessment consists of 6 questions, please click on submit
            after you have completed.
          </h1>
        </div>

        <div
          style={{
            maxWidth: "900px",
            margin: "10px auto",
            backgroundColor: "#ffffff",
            padding: "20px",
            borderRadius: "16px",
            boxShadow: "0 4px 15px rgba(0, 0, 0, 0.1)",
          }}
        >
          <h2
            style={{
              textAlign: "center",
              fontSize: "32px",
              color: "#3498db",
              marginTop: "20px",
            }}
          >
            Technical Section
          </h2>
          <p
            style={{
              fontSize: "18px",
              lineHeight: "1.6",
              color: "#555",
              marginTop: "20px",
            }}
          >
            A technical assessment in the context of a job portal's evaluation
            process is designed to assess candidates' proficiency in skills
            directly related to their chosen roles. The questions in this
            assessment are structured to vary in difficulty—easy, medium, and
            hard—to cater to different expertise levels and ensure a fair
            evaluation. Typically, the assessment begins with easy questions,
            such as general aptitude, basic technical knowledge, or foundational
            principles, which act as an introduction and help candidates ease
            into the process. As the assessment progresses, medium-difficulty
            questions are introduced, often involving real-world scenarios,
            problem-solving tasks, or practical applications of concepts. These
            questions evaluate a candidate's ability to analyze and respond
            effectively to situations they might face in the workplace. The final
            stage includes hard questions that challenge candidates’ critical
            thinking and technical depth. These could involve case studies,
            scenario-based decision-making, or advanced problem-solving exercises
            specific to the job role. This structured approach ensures that the
            assessment comprehensively evaluates a candidate’s skills,
            adaptability, and ability to perform under pressure. It allows job
            portals to provide employers with a robust profile of candidates,
            helping them identify the most capable individuals suited for
            technical roles.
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
                Your Score: {score}
              </h2>
              {isSuccess ? (
                <div>
                  <h3 style={{ color: "green" }}>
                    Congratulations! 100% Score!
                  </h3>
                  <button
                    onClick={() => alert("Navigating to the next section...")}
                    style={{
                      backgroundColor: "#27ae60",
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
                      Next Section
                  </button>
                </div>
              ) : (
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
                  Retake Assessment
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TechnicalRound;
