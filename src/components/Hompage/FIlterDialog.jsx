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
import { MdAdd } from "react-icons/md";
import { IconButton } from "@mui/material";
import { MdOutlineAddTask } from "react-icons/md";
import { useState } from "react";
import { IoFilter } from "react-icons/io5";
import { Provider } from "../ui/provider";
import { ChevronUp, ChevronDown } from "lucide-react";
import filtersssss from "../../assets/filters.json";
import { Slider } from "../ui/slider";

const FilterDialogx = ({ onClose }) => {
  const availableFilters = filtersssss;

  const [citys, setCityies] = useState([]);

  const [states, setStates] = useState([]);

  const [category, setCategory] = useState([]);

  const [emp_type, setEmp_type] = useState([]);

  const [work_mode, setWork_mode] = useState([]);

  const [experience_level, setExperience_level] = useState([]);

  const [showAll, setShowAll] = useState(false);

  const handleShow = () => {
    setShowAll(!showAll);
  };
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);

  const handleShowAdvancedFilters = () => {
    setShowAdvancedFilters(!showAdvancedFilters);
  };

  const handleValuePrice = (val) => {
    setData((prevItem) => ({
      ...prevItem,
      min_pay: val[0] * 100,
      max_pay: val[1] * 100,
    }));
  };

  const [data, setData] = useState({
    min_pay: 200000,
    max_pay: 2000000,
  });

  const handleStates = (element) => {
    const arr = toggleElement(states, element);
    setStates(arr);
  };

  const handleCities = (element) => {
    const arr = toggleElement(citys, element);
    setCityies(arr);
  };

  const handleCategory = (element) => {
    const arr = toggleElement(category, element);
    setCategory(arr);
  };

  const handleEmpType = (element) => {
    const arr = toggleElement(emp_type, element);
    setEmp_type(arr);
  };

  const handleWorkMode = (element) => {
    const arr = toggleElement(work_mode, element);
    setWork_mode(arr);
  };

  const handleExpLevel = (element) => {
    const arr = toggleElement(experience_level, element);
    setExperience_level(arr);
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

  const handleData = (key, value) => {
    setData((prevItem) => ({
      ...prevItem,
      [key]: value,
    }));
  };

  const closeDrawer = (save = false) => {
    setOpen(false);
    if (save) {
      onClose({
        category: category,
        emp_type: emp_type,
        work_mode: work_mode,
        experience_level: experience_level,
        city: citys,
        state: states, 
        job_title: "",

        min_pay: data.min_pay,
        max_pay: data.max_pay,
      });
    } else {
      onClose(null); // Indicate the drawer was closed without saving
    }
  };

  const [searchTerm, setSearchTerm] = useState("");
  // const [selectedLocalities, setSelectedLocalities] = useState([]);

  // Function to select a locality
  const selectLocality = (locality) => {
    // if (!selectedLocalities.some(item => item.id === locality.id)) {
    //   setSelectedLocalities(prev => [locality, ...prev]); // Add selected locality at the beginning
    // }

    setSearchTerm(""); // Reset search after selection
  };

  return (
    <Provider>
      <DialogRoot size="lg" open={open} onOpenChange={(e) => setOpen(e.open)}>
        <DialogTrigger asChild>
          <Button colorPalette="teal" variant="solid">
            <IoFilter color="gray" />
          </Button>
        </DialogTrigger>

        <DialogContent className="lg:p-6">
          <DialogHeader>
            <DialogTitle className="font-bold text-lg">
              Apply your filters
            </DialogTitle>
          </DialogHeader>

          <DialogBody className="py-4">
            <div>
              <div className="font-bold py-2">State</div>
              <div
                style={{
                  display: "flex",
                  gap: 10,
                  flexWrap: "wrap",
                  fontSize: 12,
                }}
              >
                {availableFilters.state.map((item, index) => (
                  <div
                    style={{
                      backgroundColor: states.includes(item.name)
                        ? "#B9D7D2"
                        : "white",
                      color: states.includes(item.name) ? "white" : "black",
                      borderRadius: 4,
                      border: states.includes(item.name)
                        ? "0px solid #d8d0d0"
                        : ".5px solid #d8d0d0",
                      paddingLeft: 5,
                      paddingRight: 10,
                      display: "flex",
                      justifyItems: "center",
                      alignItems: "center",
                      cursor: "pointer",
                    }}
                    onClick={() => handleStates(item.name)}
                  >
                    <IconButton size="small" type="submit" edge="start">
                      {states.includes(item.name) ? (
                        <MdOutlineAddTask />
                      ) : (
                        <MdAdd color="grey" />
                      )}
                    </IconButton>
                    {item.name}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="font-bold py-2">City</div>
              <div
                style={{
                  display: "flex",
                  gap: 10,
                  flexWrap: "wrap",
                  fontSize: 12,
                }}
              >
                {availableFilters.city.map((item, index) => (
                  <div
                    style={{
                      backgroundColor: citys.includes(item.name)
                        ? "#B9D7D2"
                        : "white",
                      color: citys.includes(item.name) ? "white" : "black",
                      borderRadius: 4,
                      border: citys.includes(item.name)
                        ? "0px solid #d8d0d0"
                        : ".5px solid #d8d0d0",
                      paddingLeft: 5,
                      paddingRight: 10,
                      display: "flex",
                      justifyItems: "center",
                      alignItems: "center",
                      cursor: "pointer",
                    }}
                    onClick={() => handleCities(item.name)}
                  >
                    <IconButton size="small" type="submit" edge="start">
                      {citys.includes(item.name) ? (
                        <MdOutlineAddTask />
                      ) : (
                        <MdAdd color="grey" />
                      )}
                    </IconButton>
                    {item.name}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="font-bold py-2">Category</div>
              <div
                style={{
                  display: "flex",
                  gap: 10,
                  flexWrap: "wrap",
                  fontSize: 12,
                }}
              >
                {availableFilters.category.map((item, index) => (
                  <div
                    style={{
                      backgroundColor: category.includes(item.name)
                        ? "#B9D7D2"
                        : "white",
                      color: category.includes(item.name) ? "white" : "black",
                      borderRadius: 4,
                      border: category.includes(item.name)
                        ? "0px solid #d8d0d0"
                        : ".5px solid #d8d0d0",
                      paddingLeft: 5,
                      paddingRight: 10,
                      display: "flex",
                      justifyItems: "center",
                      alignItems: "center",
                      cursor: "pointer",
                    }}
                    onClick={() => handleCategory(item.name)}
                  >
                    <IconButton size="small" type="submit" edge="start">
                      {category.includes(item.name) ? (
                        <MdOutlineAddTask />
                      ) : (
                        <MdAdd color="grey" />
                      )}
                    </IconButton>
                    {item.name}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="font-bold py-2">Emp Type</div>
              <div
                style={{
                  display: "flex",
                  gap: 10,
                  flexWrap: "wrap",
                  fontSize: 12,
                }}
              >
                {availableFilters.emp_type.map((item, index) => (
                  <div
                    style={{
                      backgroundColor: emp_type.includes(item.name)
                        ? "#B9D7D2"
                        : "white",
                      color: emp_type.includes(item.name) ? "white" : "black",
                      borderRadius: 4,
                      border: emp_type.includes(item.name)
                        ? "0px solid #d8d0d0"
                        : ".5px solid #d8d0d0",
                      paddingLeft: 5,
                      paddingRight: 10,
                      display: "flex",
                      justifyItems: "center",
                      alignItems: "center",
                      cursor: "pointer",
                    }}
                    onClick={() => handleEmpType(item.name)}
                  >
                    <IconButton size="small" type="submit" edge="start">
                      {emp_type.includes(item.name) ? (
                        <MdOutlineAddTask />
                      ) : (
                        <MdAdd color="grey" />
                      )}
                    </IconButton>
                    {item.name}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="font-bold py-2">Work Mode</div>
              <div
                style={{
                  display: "flex",
                  gap: 10,
                  flexWrap: "wrap",
                  fontSize: 12,
                }}
              >
                {availableFilters.work_mode.map((item, index) => (
                  <div
                    style={{
                      backgroundColor: work_mode.includes(item.name)
                        ? "#B9D7D2"
                        : "white",
                      color: work_mode.includes(item.name) ? "white" : "black",
                      borderRadius: 4,
                      border: work_mode.includes(item.name)
                        ? "0px solid #d8d0d0"
                        : ".5px solid #d8d0d0",
                      paddingLeft: 5,
                      paddingRight: 10,
                      display: "flex",
                      justifyItems: "center",
                      alignItems: "center",
                      cursor: "pointer",
                    }}
                    onClick={() => handleWorkMode(item.name)}
                  >
                    <IconButton size="small" type="submit" edge="start">
                      {work_mode.includes(item.name) ? (
                        <MdOutlineAddTask />
                      ) : (
                        <MdAdd color="grey" />
                      )}
                    </IconButton>
                    {item.name}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="font-bold py-2">Experience Level</div>
              <div
                style={{
                  display: "flex",
                  gap: 10,
                  flexWrap: "wrap",
                  fontSize: 12,
                }}
              >
                {availableFilters.experience_level.map((item, index) => (
                  <div
                    style={{
                      backgroundColor: experience_level.includes(item.name)
                        ? "#B9D7D2"
                        : "white",
                      color: experience_level.includes(item.name)
                        ? "white"
                        : "black",
                      borderRadius: 4,
                      border: experience_level.includes(item.name)
                        ? "0px solid #d8d0d0"
                        : ".5px solid #d8d0d0",
                      paddingLeft: 5,
                      paddingRight: 10,
                      display: "flex",
                      justifyItems: "center",
                      alignItems: "center",
                      cursor: "pointer",
                    }}
                    onClick={() => handleExpLevel(item.name)}
                  >
                    <IconButton size="small" type="submit" edge="start">
                      {experience_level.includes(item.name) ? (
                        <MdOutlineAddTask />
                      ) : (
                        <MdAdd color="grey" />
                      )}
                    </IconButton>
                    {item.name}
                  </div>
                ))}
              </div>
            </div>

            <div style={{ marginTop: 10, marginBottom: 30 }}>
              <div className="font-bold py-2">Price Range</div>
              <Provider>
                <Slider
                  // value={value}
                  step={2000}
                  // onValueChange={(e) => setValue(e.value)}
                  onValueChange={(e) => handleValuePrice(e.value)}
                  width="100%"
                  defaultValue={[2000, 20000]}
                  size="md"
                  min={2000}
                  max={100000}
                  colorPalette="pink"
                  marks={[
                    { value: 2000, label: "2L" },

                    { value: 20000, label: "20L" },
                    { value: 40000, label: "40L" },
                    { value: 60000, label: "60L" },
                    { value: 80000, label: "80L" },
                    { value: 100000, label: "1Cr" },
                  ]}
                />
              </Provider>
              <label className="mt-4">{data.max_pay}</label>
            </div>
          </DialogBody>
          <DialogFooter>
            <DialogActionTrigger asChild>
              <Button className=" text-red bg-transparent px-4 py-2">
                Cancel
              </Button> 
            </DialogActionTrigger>
            <DialogActionTrigger asChild>
              <Button
                onClick={() => closeDrawer(true)}
                className="border-2 border-black text-black bg-transparent px-4 py-2 rounded-md hover:bg-black hover:text-white transition duration-300"
              >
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
