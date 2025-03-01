"use client";

import { SegmentedControl } from "../ui/segmented-control";
import { useState } from "react";
import { Provider } from "../ui/provider";

const JobCategory = () => {
  const [value, setValue] = useState("React");
  return (
    <Provider>
      
      <SegmentedControl
        value={value}
        onValueChange={(e) => setValue(e.value)}
        items={["Sales", "Digital Marketing"]}
      />
    </Provider>
  );
};
export default JobCategory;
