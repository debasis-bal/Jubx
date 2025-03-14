"use client";

import { For, SegmentGroup } from "@chakra-ui/react";
import * as React from "react";

function normalize(items) {
  return items.map((item) => {
    if (typeof item === "string") return { value: item, label: item };
    return item;
  });
}

export const SegmentedControl = React.forwardRef(function SegmentedControl(
  props,
  ref
) {
  const { items, ...rest } = props;
  const data = React.useMemo(() => normalize(items), [items]);

  return (
    <SegmentGroup.Root ref={ref} {...rest}      sx={{
      "[data-state=checked]": {
        backgroundColor: "green.500", // Selected state (active)
        color: "white",
        fontWeight: "bold",
      },
    }}>
      <SegmentGroup.Indicator />
      <For each={data} >
        {(item) => (
          <SegmentGroup.Item        sx={{
            bg: "gray.200", // Default background color
            color: "black", // Default text color
            borderRadius: "md", // Optional: Rounds edges
            transition: "all 0.3s", // Smooth transitions

            _hover: {
              bg: "blue.300", // Background color on hover
              color: "white", // Text color on hover
            },
            _checked: {
              bg: "green.500", // Background color when selected
              color: "white", // Text color when selected
              fontWeight: "bold", // Optional: Make text bold when selected
            },
          }}
            key={item.value}
            value={item.value}
            disabled={item.disabled}
          >
            <SegmentGroup.ItemText >{item.label}</SegmentGroup.ItemText>
            <SegmentGroup.ItemHiddenInput />
          </SegmentGroup.Item>
        )}
      </For>
    </SegmentGroup.Root>
  );
});
