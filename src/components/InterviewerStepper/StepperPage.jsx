import * as React from "react";
import Box from "@mui/material/Box";
import Stepper from "@mui/material/Stepper";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import InterviewerInfo from "./InterviewerInformation";
import EmplomentExp from "./EmploymentExp";
import { PRIMARY_COLOR } from "../../constant";
import EmployeeSkills from "./EmployeeSkills";
import Assessment from "./Assessment";
const HorizontalLinearStepper = () => {
  const [activeStep, setActiveStep] = React.useState(0);

  const steps = [
    "Employee Information",
    "Employmee Exp",
    "Employee Skills",
    "Assessment",
  ];

  const stepContent = [
    <div>
      <InterviewerInfo />
    </div>,
    <div>
      <EmplomentExp />
    </div>,
    <div>
      <EmployeeSkills />
    </div>,
    <div>
      <Assessment />
    </div>,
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
    <div
      className="w-full max-w-7xl mx-auto "
      style={{
        display: "flex",
        justifyContent: "center",
        marginTop: "40px",
      }}
    >
      <Box sx={{ width: "70%" }}>
        <Stepper activeStep={activeStep}>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>
        {activeStep === steps.length ? (
          <React.Fragment>
            <Typography sx={{ mt: 2, mb: 1 }}>
              All steps completed - you&apos;re finished
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "row", pt: 2 }}>
              <Box sx={{ flex: "1 1 auto" }} />
              <Button onClick={handleReset}>Reset</Button>
            </Box>
          </React.Fragment>
        ) : (
          <React.Fragment>
            <Typography sx={{ mt: 2, mb: 1 }}>{steps[activeStep]}</Typography>
             <div>{stepContent[activeStep]}</div>
            <Box sx={{ display: "flex", flexDirection: "row", pt: 2 }}>
              <Button
                style={{
                  border: `2px solid ${PRIMARY_COLOR}`,
                  padding: "10px 40px",
                  backgroundColor: "white",
                  color: PRIMARY_COLOR,
                  borderRadius: "10px",
                }}
                color="inherit"
                disabled={activeStep === 0}
                onClick={handleBack}
                sx={{ mr: 1 }}
              >
                Save & Back
              </Button>
              <Box sx={{ flex: "1 1 auto" }} />
              <Button
                style={{
                  border: `2px solid ${PRIMARY_COLOR}`,
                  padding: "10px 40px",
                  backgroundColor: PRIMARY_COLOR,
                  color: "white",
                  borderRadius: "10px",
                }}
                onClick={handleNext}
              >
                {activeStep === steps.length - 1 ? "Finish" : "Save & continue"}
              </Button>
            </Box>
          </React.Fragment>
        )}
      </Box>
    </div>
  );
};

export default HorizontalLinearStepper;
