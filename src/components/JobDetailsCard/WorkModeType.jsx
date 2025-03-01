"use client";

import { SegmentedControl } from "../ui/segmented-control";
import { useState } from "react";
import { Provider } from "../ui/provider";

const WorkModeType = () => {
  const [value, setValue] = useState("React");
  return (
    <Provider>
      
      <SegmentedControl
        value={value}
        onValueChange={(e) => setValue(e.value)}
        items={["Full Time", "Part Time"]}
      />
    </Provider>
  );
};
export default WorkModeType;
