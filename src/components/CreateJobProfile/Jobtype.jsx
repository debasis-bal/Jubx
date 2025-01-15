"use client";

import { SegmentedControl } from "../ui/segmented-control";
import { useState } from "react";
import { Provider } from "../ui/provider";

const Demo1 = () => {
  const [value, setValue] = useState("React");
  return (
    <Provider>
      
      <SegmentedControl
        value={value}
        onValueChange={(e) => setValue(e.value)}
        items={["WFO", "WFH","Hybrid"]}
      />
    </Provider>
  );
};
export default Demo1;
