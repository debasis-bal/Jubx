import * as React from "react";
import Box from "@mui/material/Box";
import Stepper from "@mui/material/Stepper";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import LinearProgress from "@mui/material/LinearProgress";
import TechnicalRound from "./TechnicalRound";
import { PRIMARY_COLOR } from "../../constant";
import CommunityRound from "./CommunityRound";
import BehaviouralRound from "./BehaviouralRound";
import CompleteImg from "../../assets/images/completeImg.png";

const AssessmentStepper = () => {
  const [activeStep, setActiveStep] = React.useState(0);
  const [score, setScore] = React.useState(0); // State for score
  const [error, setError] = React.useState(false); // State for showing retake message

  const steps = [
    "Technical section",
    "Community section",
    "Behavioural section",
  ];

  const stepContent = [
    <TechnicalRound setScore={setScore} />,
    <CommunityRound setScore={setScore} />,
    <BehaviouralRound setScore={setScore} />,
  ];

  const handleNext = () => {
    if (score >= 6) {
      // Proceed to the next step if the score is 6 or more
      setError(false);
      setActiveStep((prevActiveStep) => prevActiveStep + 1);
      setScore(0); // Reset score for the next section
    } else {
      // Show retake message if the score is less than 6
      setError(true);
    }
  };

  const handleBack = () => {
    setError(false);
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleReset = () => {
    setError(false);
    setActiveStep(0);
    setScore(0); // Reset score
  };

  const progress = Math.min((activeStep / steps.length) * 100, 100);

  return (
    <div
      className="w-full max-w-7xl mx-auto"
      style={{
        display: "flex",
        justifyContent: "center",
        marginTop: "40px",
      }}
    >
      <Box
        sx={{
          width: "15vw",
          marginRight: "20px",
          backgroundColor: "#f9f9f9",
          borderRadius: "10px",
          padding: "20px",
        }}
      >
        <Box
          sx={{
            position: "relative",
            marginBottom: "20px",
            padding: "10px 0",
          }}
        >
          <LinearProgress
            variant="determinate"
            value={progress}
            sx={{
              height: "10px",
              borderRadius: "5px",
              backgroundColor: "#e0e0e0",
              "& .MuiLinearProgress-bar": {
                background: `linear-gradient(90deg, ${PRIMARY_COLOR}, #ff6a00)`,
              },
            }}
          />
          <Typography
            sx={{
              position: "absolute",
              top: "-25px",
              left: `${progress}%`,
              transform: "translateX(-50%)",
              fontSize: "14px",
              color: PRIMARY_COLOR,
              fontWeight: "bold",
            }}
          >
            {`${Math.round(progress)}%`}
          </Typography>
        </Box>

        <h1>Complete all assessments</h1>
        <Stepper activeStep={activeStep} orientation="vertical">
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>
      </Box>

      <Box
        sx={{
          width: "45vw",
          padding: "20px",
          border: "1px solid #ddd",
          borderRadius: "8px",
          backgroundColor: "#f9f9f9",
        }}
      >
        {activeStep < steps.length ? (
          <React.Fragment>
            {stepContent[activeStep]}
            {error && (
              <Typography
                sx={{
                  color: "red",
                  marginTop: "10px",
                  textAlign: "center",
                }}
              >
                You need a minimum score of 6 to proceed. Please retake this step.
              </Typography>
            )}
          
          </React.Fragment>
        ) : (
          <React.Fragment>
            <Typography variant="h5" sx={{ mb: 2 }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <div
                  style={{
                    height: "30vh",
                    width: "30vw",
                    borderRadius: "20px",
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                  }}
                >
                  <div
                    style={{
                      width: "15vw",
                      height: "30vh",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      textAlign: "center",
                      fontSize: "20px",
                      color: PRIMARY_COLOR,
                      fontWeight: "bold",
                    }}
                  >
                    You have successfully completed all assessments!
                  </div>
                  <img
                    style={{
                      height: "30vh",
                      width: "30vw",
                      borderRadius: "20px",
                      objectFit: "cover",
                    }}
                    src={CompleteImg}
                    alt="Completed"
                  />
                </div>
              </div>
            </Typography>
            <Box sx={{ display: "flex", justifyContent: "center" }}>
              <Button
                style={{
                  border: `2px solid ${PRIMARY_COLOR}`,
                  padding: "10px 20px",
                  backgroundColor: PRIMARY_COLOR,
                  color: "white",
                  borderRadius: "10px",
                }}
                onClick={handleReset}
              >
                Reset Assessment
              </Button>
            </Box>
          </React.Fragment>
        )}
      </Box>
    </div>
  );
};

export default AssessmentStepper;
