import * as React from "react";
import Box from "@mui/material/Box";
import Stepper from "@mui/material/Stepper";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import InterviewerInfo from "./InterviewerInformation";
import EmploymentExp from "./EmploymentExp";
import EmployeeSkills from "./EmployeeSkills";
import Assessment from "./Assessment";
import { PRIMARY_COLOR } from "../../constant";

const HorizontalLinearStepper = () => {
  const [activeStep, setActiveStep] = React.useState(0);

  const steps = [
    "Employee Information",
    "Employment Experience",
    "Employee Skills",
    "Assessment",
  ];

  const stepContent = [
    <InterviewerInfo />,
    <EmploymentExp />,
    <EmployeeSkills />,
    <Assessment />,
  ];

  const handleNext = () => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleReset = () => {
    setActiveStep(0);
  };

  return (
    <div className="flex justify-center mt-10 w-full">
      <Box className="w-full max-w-5xl px-4 sm:px-6 lg:px-8">
        <Stepper activeStep={activeStep} alternativeLabel>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>
        <div className="mt-6">
          {activeStep === steps.length ? (
            <>
              <Typography className="text-center text-lg font-semibold">
                All steps completed - you're finished
              </Typography>
              <div className="flex justify-center mt-4">
                <Button
                  className="border border-gray-500 px-6 py-2 rounded-lg"
                  onClick={handleReset}
                >
                  Reset
                </Button>
              </div>
            </>
          ) : (
            <>
              <Typography className="text-center text-lg font-semibold mb-4">
                {steps[activeStep]}
              </Typography>
              <div className="w-full flex justify-center">
                {stepContent[activeStep]}
              </div>
              <div className="flex justify-between mt-6">
                <Button
                  style={{
                    border: "2px solid #2a5297",
                    padding: "8px 24px", // px-6 (24px) and py-2 (8px)
                    backgroundColor: "white", // Assuming you have a CSS variable for primary
                    color: PRIMARY_COLOR,
                    borderRadius: "8px",
                  }}
                  // className="border-2  px-6 py-2 bg-white text-primary rounded-lg"
                  disabled={activeStep === 0}
                  onClick={handleBack}
                >
                  Save & Back
                </Button>
                <Button
                  style={{
                    borderWidth: "2px",
                    borderColor: "#60a5fa", // equivalent to blue-400 in Tailwind
                    padding: "8px 24px", // px-6 (24px) and py-2 (8px)
                    backgroundColor: PRIMARY_COLOR, // Assuming you have a CSS variable for primary
                    color: "white",
                    borderRadius: "8px",
                  }}
                  // className="border-2 border-blue-400 px-6 py-2 bg-primary text-white rounded-lg"
                  onClick={handleNext}
                >
                  {activeStep === steps.length - 1
                    ? "Finish"
                    : "Save & Continue"}
                </Button>
              </div>
            </>
          )}
        </div>
      </Box>
    </div>
  );
};

export default HorizontalLinearStepper;
