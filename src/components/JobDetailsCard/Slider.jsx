import React, { useState } from "react";
import Box from "@mui/material/Box";
import Slider from "@mui/material/Slider";
import autoprefixer from "autoprefixer";

const RangeSlider = () => {
  const [value, setValue] = useState([20, 37]);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const marks = [
    {
      value: 10000,
      label: "20k",
    },
 
    {
      value: 100000,
      label: "1 lakhs",
    },
  ];

  const valuetext = (value) => {
    return `${value}°C`;
  };

  return (
    <Box  >
      <Slider style={{
        height:"10px"
      }}
        getAriaLabel={() => "Price"}
        value={value}
        onChange={handleChange}
        valueLabelDisplay="auto"
        marks={marks}
        step={10000}
        min={5000}
        max={100000}
        getAriaValueText={valuetext}
        sx={{
          "& .MuiSlider-markLabel": {
            color: "black",
          },
        }}
      />
    </Box>
  );
};

export default RangeSlider;
