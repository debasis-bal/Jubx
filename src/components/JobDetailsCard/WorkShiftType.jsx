"use client";

import { SegmentedControl } from "../ui/segmented-control";
import { useState } from "react";
import { Provider } from "../ui/provider";

const WorkShiftType = () => {
  const [value, setValue] = useState("React");
  return (
    <Provider>
      
      <SegmentedControl
        value={value}
        onValueChange={(e) => setValue(e.value)}
        items={["Day Shift", "Night Shift"]}
      />
    </Provider>
  );
};
export default WorkShiftType;
