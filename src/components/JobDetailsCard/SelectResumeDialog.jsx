"use client";
import { useState, useEffect } from "react";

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
import { Provider } from "../ui/provider";
import { IoMdArrowDropdown } from "react-icons/io";
import { MdOutlineExpandMore } from "react-icons/md";
import { IMAGE_PATH } from "../../constant";
import { MdOutlineCancel } from "react-icons/md";
import { CirclePlus, CircleCheckBig } from "lucide-react";

const SelectResumeDialog = ({ onClose }) => {
  const [open, setOpen] = useState(false);

  const [qualifications_experiences, setQualificationsExperiences] = useState(
    []
  );
  const [cvs, setCvs] = useState([]);


  const handleCheckboxChange = (floor) => {

    setCvs((prevCvs) => {
      const exists = prevCvs.some((item) => item.id === floor.id);
      const updatedCvs = exists
        ? prevCvs.filter((item) => item.id !== floor.id) // Remove if exists
        : [...prevCvs, floor]; // Add if not exists

       console.log("Updated cvs:", updatedCvs); // Logs correct value
      return updatedCvs;
    });
  };
  
  const [expandedItems4, setExpandedItems4] = useState({});

  const toggleExpand4 = (index) => {
    setExpandedItems4((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const handleFloorPlanChange = async (id, key, value) => {
    setQualificationsExperiences((prevList) =>
      prevList.map((item) =>
        item.id === id ? { ...item, [key]: value } : item
      )
    );
  };

  const closeDrawer = (save = false) => {
    setOpen(false);
    if (save) {
      onClose({
        docs: cvs,
      });
    } else {
      onClose(null); // Indicate the drawer was closed without saving
    }
  };

  useEffect(() => {
    if (localStorage.getItem("token")) {
      const data = JSON.parse(localStorage.getItem("me"));

      if (
        data &&
        data.qualifications_experiences &&
        JSON.parse(data.qualifications_experiences).qualifications_experiences
          .length > 0
      ) {
        const qualifications_experiences = JSON.parse(
          data.qualifications_experiences
        ).qualifications_experiences;
        handleQualifications_experiences(qualifications_experiences);
      }
    }
  }, []);



  const handleQualifications_experiences = (selectedOptions) => {
    setQualificationsExperiences(selectedOptions);
  };

  return (
    <Provider>
      <DialogRoot size="lg" open={open} onOpenChange={(e) => setOpen(e.open)}>
        <DialogTrigger asChild>
          <Button colorPalette="teal" variant="solid">
            <label className="block text-sm font-medium text-blue-700 mb-1 flex-wrap">
              Get from profile {" "}
             </label>
          </Button>
        </DialogTrigger>

        <DialogContent className="lg:p-6">
          <DialogHeader>
            <DialogTitle className="font-bold text-lg">
              Select your Resume or CV
            </DialogTitle>
          </DialogHeader>

          <DialogBody className="py-4">
            <div>
              <div className="font-bold">Select one or many document(s)</div>
              <div className="grid grid-cols-1 my-6 2xl:grid-cols-2 gap-10">
                <div
                  style={{
                    flex: 1,
                    borderRadius: "8px",
                    border: "1px solid #ccc",
                    backgroundColor: "white",
                    paddingLeft: 15,
                  }}
                >
                  {/* <div
                  style={{
                    display: "flex",
                    backgroundColor: "#ffffff",
                    padding: 15,
                  }}
                >
                  <label style={{ flex: 1, marginTop: 10 }}>
                    Add Resume, CV and Cover Letter
                  </label>
                  <IconButton onClick={() => handleFloor(4)}>
                    <IoAddCircle size={30} />
                  </IconButton>
                </div> */}

                  <ol>
                    {qualifications_experiences
                      .filter((item) => item.doc_type === 4)
                      .map((floor, index) => (
                        <li key={index}>
                          <input
                            type="checkbox"
                            checked={cvs.some((item) => item.id === floor.id)}
                            onChange={() => handleCheckboxChange(floor)}
                          />
                          {/* <IconButton
                            onClick={() => toggleExpand4(index, floor)}
                          >
                            {expandedItems4[index] ? (
                              <CircleCheckBig />
                            ) : (
                              <CirclePlus />
                            )}
                          </IconButton> */}

                          <IconButton onClick={() => toggleExpand4(index)}>
                            {expandedItems4[index] ? (
                              <IoMdArrowDropdown />
                            ) : (
                              <MdOutlineExpandMore />
                            )}
                          </IconButton>
                          <label>{floor.qualification_name} </label>
                          {expandedItems4[index] && (
                            <div key={floor.id}>
                              <div className="   bg-white p-6 rounded-lg shadow-md sm:p-8  ">
                                <div className="space-y-4">
                                  {floor.document ? (
                                    <div
                                      style={{
                                        margin: "0 5px",
                                        padding: "8px",
                                        backgroundColor: "black",
                                        color: "white",
                                        display: "flex",
                                        flexDirection: "row",

                                        borderRadius: "8px",

                                        border: "1px solid #ccc",
                                      }}
                                    >
                                      <a
                                        href={
                                          IMAGE_PATH +
                                          floor.document.fieldname +
                                          "/" +
                                          floor.document.filename
                                        }
                                        target="_blank"
                                        rel="noopener noreferrer"
                                      >
                                        {floor.document.originalname.slice(0, 10) +
                                          " ..." +
                                          floor.document.originalname.slice(-6)}
                                      </a>
                                    </div>
                                  ) : null}
                                </div>
                              </div>
                            </div>
                          )}
                        </li>
                      ))}
                  </ol>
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
              <Button
                onClick={() => closeDrawer(true)}
                className="border-2 border-black text-black bg-transparent px-4 py-2 rounded-md hover:bg-black hover:text-white transition duration-300"
              >
                Select
              </Button>
            </DialogActionTrigger>
          </DialogFooter>
          <DialogCloseTrigger />
        </DialogContent>
      </DialogRoot>
    </Provider>
  );
};
export default SelectResumeDialog;
