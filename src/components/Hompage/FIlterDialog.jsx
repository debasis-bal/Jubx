"use client";

import { Button } from "../ui/button";
import {
  DialogActionTrigger,
  DialogBody,
  DialogCloseTrigger,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogRoot,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { useState } from "react";
import { IoFilter } from "react-icons/io5";
import { Provider } from "../../components/ui/provider";
 import states_cities from "../../assets/images/states_cities.json";

const FilterDialogx = () => {
  const [status, setStatus] = useState([]);
  const [subscription, setSubscription] = useState([]);
  const [kyc, setKyc] = useState([]);

  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);

  const statesx = Object.keys(states_cities); // Get all state keys
  const firstState =
    states.length > 0 ? states[0] : Object.keys(states_cities)[0]; // Choose the first state

  const [showAllStates, setShowAllStates] = useState(false);
  const [showAllCities, setShowAllCities] = useState(false);
  const handleClick = () => {
    setShowAllStates(!showAllStates);
  };
  const handleClick2 = () => {
    setShowAllCities(!showAllCities);
  };
  const handleConfirm = () => {};

  const handleStatus = (element) => {
    const arr = toggleElement(status, element);
    setStatus(arr);
  };
  const handleSubscription = (element) => {
    const arr = toggleElement(subscription, element);
    setSubscription(arr);
  };

  const handleStates = (element) => {
    //const arr = toggleElement(states, element);
    setStates([element]);
  };
  const handleCities = (element) => {
    const arr = toggleElement(cities, element);
    setCities(arr);
  };

  const handleKyc = (element) => {
    const arr = toggleElement(kyc, element);
    setKyc(arr);
  };
  function toggleElement(array, element) {
    const index = array.indexOf(element);

    if (index === -1) {
      // Element is not present, so insert it
      array.push(element);
    } else {
      // Element is present, so remove it
      array.splice(index, 1);
    }

    return [...array]; // Make sure to return a new array to trigger re-render
  }
  const [open, setOpen] = useState(false);

  return (
    <Provider>
      <DialogRoot lazyMount open={open} onOpenChange={(e) => setOpen(e.open)}>
        <DialogTrigger asChild>
          <Button colorPalette="teal" variant="solid" color="black">
            <IoFilter />
          </Button>
        </DialogTrigger>

        <DialogContent className="p-6">
          <DialogHeader>
            <DialogTitle className="font-bold text-lg">
              Apply your filters
            </DialogTitle>
          </DialogHeader>

          <DialogBody className="py-4">
            <div style={{ marginTop: 10 }}>
              <div className="font-bold py-2">All States</div>

              <div style={{ display: "flex", flexWrap: "wrap" }}>
                {Object.keys(states_cities) !== null &&
                Object.keys(states_cities).length > 0
                  ? Object.keys(states_cities)
                      .slice(
                        0,
                        showAllStates ? Object.keys(states_cities).length : 10
                      )
                      .map((item) => (
                        <div
                          key={item}
                          style={{
                            backgroundColor: states.includes(item)
                              ? "black"
                              : "white",
                            color: states.includes(item) ? "white" : "black",
                            borderRadius: 5,
                            fontSize: 12,

                            border: states.includes(item)
                              ? "0px solid #d8d0d0"
                              : ".5px solid #d8d0d0",
                            padding: "2px 10px",
                            margin: "5px 10px",
                            cursor: "pointer",
                          }}
                          onClick={() => handleStates(item)}
                        >
                          {item}
                        </div>
                      ))
                  : null}

                {!showAllStates &&
                  Object.keys(states_cities) !== null &&
                  Object.keys(states_cities).length > 10 && (
                    <button
                      onClick={handleClick}
                      style={{
                        fontSize: 12,
                        color: "#9379B8",
                        marginLeft: 15,
                        fontWeight: 600,
                      }}
                    >
                      Show All {Object.keys(states_cities).length} states
                    </button>
                  )}
                {showAllStates && (
                  <button
                    onClick={handleClick}
                    style={{
                      fontSize: 12,
                      color: "#9379B8",
                      marginLeft: 15,
                      fontWeight: 600,
                    }}
                  >
                    Show Less
                  </button>
                )}
              </div>
            </div>

            {states.length > 0 ? (
              <div style={{ marginTop: 10 }}>
                <div className="font-bold py-2">All Cities</div>

                <div style={{ display: "flex", flexWrap: "wrap" }}>
                  {states.length > 0 && states_cities[states[0]]?.length > 0
                    ? states_cities[states[0]]
                        .slice(
                          0,
                          showAllCities ? states_cities[states[0]].length : 10
                        )
                        .map((item) => (
                          <div
                            key={item}
                            style={{
                              backgroundColor: cities.includes(item)
                                ? "black"
                                : "white",
                              color: cities.includes(item) ? "white" : "black",
                              borderRadius: 5,
                              fontSize: 12,
                              border: cities.includes(item)
                                ? "0px solid #d8d0d0"
                                : ".5px solid #d8d0d0",
                              padding: "2px 10px",
                              margin: "5px 10px",
                              cursor: "pointer",
                            }}
                            onClick={() => handleCities(item)}
                          >
                            {item}
                          </div>
                        ))
                    : null}
                  {!showAllCities && states_cities[states[0]].length > 10 && (
                    <button
                      onClick={handleClick2}
                      style={{
                        fontSize: 12,
                        color: "#9379B8",
                        marginLeft: 15,
                        fontWeight: 600,
                      }}
                    >
                      Show All {states_cities[states[0]].length} cities
                    </button>
                  )}
                  {showAllCities && (
                    <button
                      onClick={handleClick2}
                      style={{
                        fontSize: 12,
                        color: "#9379B8",
                        marginLeft: 15,
                        fontWeight: 600,
                      }}
                    >
                      Show Less
                    </button>
                  )}
                </div>
              </div>
            ) : null}

            <div>
              <div className="font-bold py-2">Job Status</div>
              <div style={{ display: "flex", fontSize: 15 }}>
                <div
                  style={{
                    backgroundColor: status.includes("1") ? "black" : "white",
                    color: status.includes("1") ? "white" : "black",
                    borderRadius: 5,
                    fontSize: 12,
                    border: status.includes("1")
                      ? "0px solid #d8d0d0"
                      : ".5px solid #d8d0d0",
                    padding: "2px 10px",
                    margin: "5px 10px",
                    cursor: "pointer",
                  }}
                  onClick={() => handleStatus("1")}
                >
                  Open
                </div>
                <div
                  style={{
                    backgroundColor: status.includes("0") ? "black" : "white",
                    color: status.includes("0") ? "white" : "black",
                    borderRadius: 5,
                    fontSize: 12,
                    border: status.includes("0")
                      ? "0px solid #d8d0d0"
                      : ".5px solid #d8d0d0",
                    padding: "2px 10px",
                    margin: "5px 10px",
                    cursor: "pointer",
                  }}
                  onClick={() => handleStatus("0")}
                >
                  Closed
                </div>
              </div>
            </div>
          </DialogBody>
          <DialogFooter>
            <DialogActionTrigger asChild>
              <Button className=" text-red bg-transparent px-4 py-2">
                Cancel
              </Button>
            </DialogActionTrigger>
            <DialogActionTrigger asChild>
              <Button className="border-2 border-black text-black bg-transparent px-4 py-2 rounded-md hover:bg-black hover:text-white transition duration-300">
                Search
              </Button>
            </DialogActionTrigger>
          </DialogFooter>
          <DialogCloseTrigger />
        </DialogContent>
      </DialogRoot>
    </Provider>
  );
};
export default FilterDialogx;

// <HStack>
// <For each={["xs", "sm", "md", "lg"]}>
//   {(size) => (
//     <DialogRoot key={size} size={size}>
//       <DialogTrigger asChild>
//         <Button variant="outline" size={size}>
//           Open ({size})
//         </Button>
//       </DialogTrigger>
//       <DialogContent>
//         <DialogHeader>
//           <DialogTitle>Dialog Title</DialogTitle>
//         </DialogHeader>
//         <DialogBody>
//           <p>
//             Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
//             do eiusmod tempor incididunt ut labore et dolore magna aliqua.
//           </p>
//         </DialogBody>
//         <DialogFooter>
//           <DialogActionTrigger asChild>
//             <Button variant="outline">Cancel</Button>
//           </DialogActionTrigger>
//           <Button>Save</Button>
//         </DialogFooter>
//         <DialogCloseTrigger />
//       </DialogContent>
//     </DialogRoot>
//   )}
// </For>
// </HStack>
