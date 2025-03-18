import React, { useState, useEffect, useContext } from "react";
import * as Tabs from "@radix-ui/react-tabs";

import { SegmentedControl } from "../../ui/segmented-control";

import { Provider } from "../../ui/provider";

import {
  Avatar,
  Button,
  Card,
  CardBody,
  CardHeader,
  Typography,
} from "@material-tailwind/react";

import { BASE_URL, IMAGE_PATH } from "../../../constant";
import { toast, ToastContainer } from "react-toastify";

import "react-toastify/dist/ReactToastify.css";

import adminContext from "../../../context/AdminContext/AdminContext";

import ImgCrop from "antd-img-crop";
import { message, Upload } from "antd";
import { Mail, UserRound } from "lucide-react";

import ReorderableImageList from "../../ImagesProv.jsx";

import { IoAddCircle } from "react-icons/io5";
import { IoMdArrowDropdown } from "react-icons/io";
import { SpinnerDotted } from "spinners-react";
import { IconButton } from "@mui/material";

import { MdOutlineExpandMore } from "react-icons/md";
import { AiTwotoneDelete } from "react-icons/ai";
import CreatableSelect from "react-select/creatable";
import { useLocation, useNavigate } from "react-router-dom";
import { MdOutlineCancel } from "react-icons/md";

const CandidateDetails = () => {
  const [activeTab, setActivetab] = useState("Personal Details");
  const context = useContext(adminContext);
  const { UpdateUser } = context;

  const tabItems = [
    "Personal Details",
    "Qualification and Experience",
    "Other Details",
  ];

  const handleTabClick = (name) => {
    setActivetab(name);
  };

  const [previewUrl, setPreviewUrl] = useState(null);

  const props = {
    name: "file",
    multiple: false,
    action: `${BASE_URL}/upload`, // Replace with your actual API
    // headers: {
    //   authorization: "Bearer your-token", // If needed
    // },
    onChange(info) {
      const { status, response } = info.file;

      if (status === "uploading") {
        console.log("Uploading...");
      }

      if (status === "done") {
        message.success(`${info.file.name} uploaded successfully!`);
        setFileList([...fileList, info.file]);

        // Show preview if backend returns a file URL
        if (response?.url) {
          setPreviewUrl(response.url);
        }
      } else if (status === "error") {
        message.error(`${info.file.name} upload failed.`);
      }
    },
    onDrop(e) {
      console.log("Dropped files", e.dataTransfer.files);
    },
    onRemove(file) {
      setFileList(fileList.filter((item) => item.uid !== file.uid));
      if (previewUrl === file.url) {
        setPreviewUrl(null);
      }
    },
  };

  useEffect(() => {
    if (localStorage.getItem("token")) {
      const data = JSON.parse(localStorage.getItem("me"));

     

      setData((prevData) => ({
        ...prevData,
        ...data,
      }));

      if (data.image !== "") {
        loadImage(data.image);
      }
      if (data && JSON.parse(data.bg_banner)) {
        loadImageBanner(JSON.parse(data.bg_banner));
      }

      if (
        data &&
        data.languages &&
        JSON.parse(data.languages).languages.length > 0
      ) {
        const lang = JSON.parse(data.languages).languages;
        handleLng(lang);
        getLngOptions(lang);
      }

      if (data && data.skills && JSON.parse(data.skills).skills.length > 0) {
        const skills = JSON.parse(data.skills).skills;
        handleSkills(skills);
      }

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

  const handleSubmit = (event) => {
    event.preventDefault();
  };

  const [skills, setSkills] = useState([]);

  const [skillsx, setSkillsx] = useState([]);

  const [qualifications_experiences, setQualificationsExperiences] = useState(
    []
  );
  const [languages, setLanguages] = useState([]);
  const [languagesx, setLanguagesx] = useState([]);

  const [data, setData] = useState({
    id: 0,
    name: "",
    email: "",
    phone: "",
    image: "",
    is_manager: 0,
    age: 0,
    gender: "",
    address: "",
    about: "",
    last_name: "",
    user_name: "",

    total_exp: 0,
    languages: JSON.stringify({}),
    skills: JSON.stringify({}),
    bg_banner: JSON.stringify({}),

    qualifications_experiences: JSON.stringify({}),
    p_role: "",
    p_location: "",
    p_work_mode: "",
    p_employment_type: "",
    p_lpa: 0,
  });

  const setAllJSON = () => {
    setData((prevItem) => ({
      ...prevItem,
      skills: JSON.stringify({ skills: skills }),
      languages: JSON.stringify({ languages: languages }),
      qualifications_experiences: JSON.stringify({
        qualifications_experiences: qualifications_experiences,
      }),
    }));
  };

  useEffect(() => {
    setAllJSON();
    // eslint-disable-next-line
  }, [skills, languages, qualifications_experiences]);

  const handleData = (key, value) => {
    
    setData((prevItem) => ({
      ...prevItem,
      [key]: value,
    }));
  };

  const skillls = [
    { id: 1, name: "Public Speaking" },
    { id: 2, name: "Negotiation" },
    { id: 3, name: "Customer Service" },
    { id: 4, name: "Time Management" },
    { id: 5, name: "Emotional Intelligence" },
    { id: 6, name: "Problem-Solving" },
    { id: 7, name: "Networking & Relationship Building" },
    { id: 8, name: "Adaptability" },
  ];

  const jobs = [
    { id: 1, value: "", name: "Asst Sales manager", like: "200+ jobs" },
    { id: 2, value: "", name: "Sales manager", like: "100+ jobs" },
    { id: 3, value: "", name: "Sr sales manager", like: "50+ jobs" },
    { id: 4, value: "", name: "Team leader Sales", like: "350+ jobs" },
    { id: 5, value: "", name: "AGM - Sales", like: "100+ jobs" },
    { id: 6, value: "", name: "DGM - Sales", like: "100+ jobs" },
    { id: 7, value: "", name: "AVP - Sales", like: "100+ jobs" },
    { id: 8, value: "", name: "VP - Sales", like: "50+ jobs" },
    { id: 9, value: "", name: "Director - Sales", like: "50+ jobs" },
    { id: 10, value: "", name: "Manager CRM", like: "200+ jobs" },
    { id: 11, value: "", name: "Operations Head", like: "300+ jobs" },
    { id: 12, value: "", name: "Digital Marketing", like: "500+ jobs" },
    {
      id: 13,
      value: "",
      name: "Digital Marketing - Manager",
      like: "100+ jobs",
    },
    {
      id: 14,
      value: "",
      name: "Digital Marketing - Sr Executive",
      like: "300+ jobs",
    },
    { id: 15, value: "", name: "Digital Marketing - Head", like: "200+ jobs" },
    { id: 16, value: "", name: "Chief Marketing Officer", like: "500+ jobs" },
    { id: 17, value: "", name: "Executive - CRM", like: "300+ jobs" },
    { id: 18, value: "", name: "Manager - CRM", like: "100+ jobs" },
    { id: 19, value: "", name: "Operation Head", like: "100+ jobs" },
    { id: 20, value: "", name: "Chief Operations Officer", like: "200+ jobs" },
    { id: 21, value: "", name: "Manager", like: "100 jobs" },
  ];

  const allLang = [
    { id: 1, name: "Telugu" },
    { id: 2, name: "English" },
    { id: 3, name: "Assamese" },
    { id: 4, name: "Hindi" },
    { id: 5, name: "Konkani" },
    { id: 6, name: "Gujarati" },
    { id: 7, name: "Kannada" },
    { id: 8, name: "Malayalam" },
    { id: 9, name: "Marathi" },
    { id: 10, name: "Meitei (Manipuri)" },
    { id: 11, name: "Mizo" },
    { id: 12, name: "Nepali" },
    { id: 13, name: "Punjabi" },
    { id: 14, name: "Odia" },
    { id: 15, name: "Tamil" },
    { id: 16, name: "Bengali" },
  ];

  const [fileList, setFileList] = useState([]);
  const [fileList2, setFileList2] = useState([]);

  const onChange = ({ fileList: newFileList }) => {
    setFileList(newFileList);
     
  };

  const loadImage = (imageUrl) => {
    setFileList([
      {
        uid: "xxxxxxxx",
        name: "Profileimage",
        status: "done",
        url: IMAGE_PATH + imageUrl, // URL from your backend
      },
    ]);
  };
  const loadImageBanner = (image) => {
    if (image) {
      const url = image.fieldname + "/" + image.filename;
       
      setFileList2([
        {
          uid: "xxxxxxxxx",
          name: "Profileimagex",
          status: "done",
          url: IMAGE_PATH + url, // URL from your backend
        },
      ]);
    }
  };

  const onPreview = async (file) => {
    let src = file.url;
    if (!src) {
      src = await new Promise((resolve) => {
        const reader = new FileReader();
        reader.readAsDataURL(file.originFileObj);
        reader.onload = () => resolve(reader.result);
      });
    }
    const image = new Image();
    image.src = src;
    const imgWindow = window.open(src);
    imgWindow?.document.write(image.outerHTML);
  };

  const customUpload = async ({ file, onSuccess, onError }) => {
    try {
      const formData = new FormData();
      formData.append("profile", file); // 'profile' is the key for the uploaded file
      const response = await fetch(`${BASE_URL}/upload`, {
        method: "POST",
        body: formData,
      });
      if (response.status === 200) {
        const json = await response.json();
        const data = json.data;

        const imageUrl = IMAGE_PATH + data.fieldname + "/" + data.filename;
        
        onSuccess();
        // Add file URL to the fileList so it can be previewed
        setFileList((prev) => [
          ...prev,
          {
            uid: file.uid,
            name: file.name,
            status: "done",
            url: imageUrl, // URL from your backend
          },
        ]);
        const responsex = await fetch(`${BASE_URL}/users/update_image`, {
          method: "PATCH",
          body: JSON.stringify({
            image: data.fieldname + "/" + data.filename,
          }),
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });
        if (responsex.status === 200) {
          const json = await responsex.json();

          const jsonString = JSON.stringify(json.data[0]);
          localStorage.setItem("me", jsonString);

          toast.success("Profile picture updated");
        }
      } else {
        onError(new Error("Upload failed"));
      }
    } catch (error) {
      onError(error);
    }
  };
  const customUpload2 = async ({ file, onSuccess, onError }) => {
    try {
      const formData = new FormData();
      formData.append("profile", file); // 'profile' is the key for the uploaded file
      const response = await fetch(`${BASE_URL}/upload`, {
        method: "POST",
        body: formData,
      });
      if (response.status === 200) {
        const json = await response.json();
        const data = json.data;

        const imageUrl = IMAGE_PATH + data.fieldname + "/" + data.filename;

        onSuccess();
        // Add file URL to the fileList so it can be previewed
        setFileList2((prev) => [
          ...prev,
          {
            uid: file.uid,
            name: file.name,
            status: "done",
            url: imageUrl, // URL from your backend
          },
        ]);
        setData((prevItem) => ({
          ...prevItem,
          bg_banner: JSON.stringify(data),
        }));

        const responsex = await fetch(`${BASE_URL}/users/update_bg_image`, {
          method: "PATCH",
          body: JSON.stringify({
            bg_banner: data,
          }),
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });
     
        if (responsex.status === 200) {
          const json = await responsex.json();
          const jsonString = JSON.stringify(json.data[0]);
          localStorage.setItem("me", jsonString);
          toast.success("Banner picture updated");
        }
      } else {
        onError(new Error("Upload failed"));
      }
    } catch (error) {
      onError(error);
    }
  };

  const onDelete = (file) => {
    setFileList((prevFileList) =>
      prevFileList.filter((item) => item.uid !== file.uid)
    );
  };
  const onDelete2 = (file) => {
    setFileList2((prevFileList) =>
      prevFileList.filter((item) => item.uid !== file.uid)
    );
  };

  const [spinnerStatus, SetSpinnerStatus] = useState(false);
  const location = useLocation();
  let navigate = useNavigate();
  const { projectDetails } = location.state || {};

  const [expandedItems1, setExpandedItems1] = useState({});

  const toggleExpand1 = (index) => {
    setExpandedItems1({
      ...expandedItems1,
      [index]: !expandedItems1[index],
    });
  };

  const [expandedItems2, setExpandedItems2] = useState({});

  const toggleExpand2 = (index) => {
    setExpandedItems2({
      ...expandedItems2,
      [index]: !expandedItems2[index],
    });
  };
  const [expandedItems3, setExpandedItems3] = useState({});

  const toggleExpand3 = (index) => {
    setExpandedItems3({
      ...expandedItems3,
      [index]: !expandedItems3[index],
    });
  };
  const [expandedItems4, setExpandedItems4] = useState({});

  const toggleExpand4 = (index) => {
    setExpandedItems4({
      ...expandedItems4,
      [index]: !expandedItems4[index],
    });
  };

  const deleteByIndex = (id) => {
    setQualificationsExperiences((oldValues) =>
      oldValues.filter((item) => item.id !== id)
    );

 
  };

  const handleFloor = (type) => {
    let x = Math.floor(Math.random() * 100 + 1);
    const ok = {
      id: x,
      institute_name: "",
      qualification_name: "",
      stream: "",
      start_date: "",
      end_date: "",
      grade: "",
      document: null,
      doc_type: type,
    };
    setQualificationsExperiences(qualifications_experiences.concat(ok));
  };

  const handleFloorPlanChange = async (id, key, value) => {
    setQualificationsExperiences((prevList) =>
      prevList.map((item) =>
        item.id === id ? { ...item, [key]: value } : item
      )
    );
  };

  const handleDataReceivedRR = (data) => {
    if (data.data.length > 0) {
      setQualificationsExperiences((prevList) =>
        prevList.map((item) =>
          item.id === data.id ? { ...item, document: data.data[0] } : item
        )
      );
      //  handleRentalData("brochure", JSON.stringify(data.data[0]));
    }
  };

  // useEffect(() => {
  //   if (projectDetails) {
  //     setQualificationsExperiences((prevData) => ({
  //       ...prevData,
  //       ...projectDetails,
  //     }));

  //   }
  // }, [projectDetails]);
  const handleLng = (selectedOptions) => {
    handleAddMultipleLang(selectedOptions);
  };

  const handleAddMultipleLang = (newItems) => {
    setLanguages(newItems);
  };

  const getLngOptions = (allLang) => {
    //if (projectDetails && projectDetails.property_bhks && projectDetails.property_bhks.bhks.length > 0) {
    if (allLang.length > 0) {
      const newdata = allLang.map((option, index) => ({
        label: option,
        value: option,
        id: index,
        name: option,
      }));
      setLanguagesx(newdata);
    }
    // return [];
  };

  const handleLangx = (selectedOptions) => {
    const newItems = selectedOptions.map((option) => ({
      id: option.id,

      institute_name: option.institute_name,
      qualification_name: option.qualification_name,
      stream: option.stream,
      start_date: option.start_date,
      end_date: option.end_date,
      grade: option.grade,
      document: option.document,
      doc_type: option.doc_type,
    }));
    handleAddMultipleFloorPlansItems(newItems);
  };

  const handleAddMultipleFloorPlansItems = (newItems) => {
    setQualificationsExperiences(newItems);
  };

  const handleSelecSkills = (newValue, actionMeta) => {
    // Check the action performed
    if (actionMeta.action === "select-option") {
      setSkills((prevItems) => [...prevItems, actionMeta.option.value]);

      setSkillsx((prevItems) => [
        ...prevItems,
        {
          label: actionMeta.option.value,
          value: actionMeta.option.value,
          id: actionMeta.option.id,
          name: actionMeta.option.value,
        },
      ]);
    } else if (actionMeta.action === "remove-value") {
      setSkills(skills.filter((item) => item !== actionMeta.removedValue.name));

      setSkillsx(
        skillsx.filter((item) => item.name !== actionMeta.removedValue.name)
      );
    }
    // You can access all selected information from the newValue array
  };
  const handleSkills = (selectedOptions) => {
    handleAddMultipleSKills(selectedOptions);
  };
  const handleQualifications_experiences = (selectedOptions) => {
    handleAddMultipleQualifications_experiences(selectedOptions);
  };

  const handleAddMultipleQualifications_experiences = (newItems) => {
    setQualificationsExperiences(newItems);

    // if (newItems.length > 0) {
    //   const newndata = newItems.map((option, index) => ({
    //     label: option,
    //     value: option,
    //     id: index,
    //     name: option,
    //   }));

    //   setSkillsx(newndata);
    // }
  };

  const handleAddMultipleSKills = (newItems) => {
    setSkills(newItems);

    if (newItems.length > 0) {
      const newndata = newItems.map((option, index) => ({
        label: option,
        value: option,
        id: index,
        name: option,
      }));

      setSkillsx(newndata);
    }
  };

  const handleSelectLanguages = (newValue, actionMeta) => {
    // Check the action performed
    if (actionMeta.action === "select-option") {
      setLanguages((prevItems) => [...prevItems, actionMeta.option.value]);

      setLanguagesx((prevItems) => [
        ...prevItems,
        {
          id: actionMeta.option.id,
          label: actionMeta.option.name,
          value: actionMeta.option.name,
          name: actionMeta.option.name,
        },
      ]);
    } else if (actionMeta.action === "remove-value") {
      setLanguages(
        languages.filter((item) => item !== actionMeta.removedValue.name)
      );

      setLanguagesx(
        languagesx.filter((item) => item.name !== actionMeta.removedValue.name)
      );
  
    }
    // You can access all selected information from the newValue array
  };

  const handleCreateJob = async (data) => {
    try {
      const result = await UpdateUser({ data: data });
      // Promise resolved
  
    } catch (error) {
      // Promise rejected

      console.error("Promise rejected:", error);
      // Perform operations based on rejected error
    }
  };

  return (
    <div className="max-w-7xl mx-auto my-10 p-6">
      <ToastContainer position="top-right" />
      <SpinnerDotted
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          zIndex: 1,
          transform: "translate(-50%, -50%)",
        }}
        size={70}
        thickness={140}
        speed={140}
        color="#36ad47"
        enabled={spinnerStatus}
      />
      <form onSubmit={handleSubmit}>
        <section className="container mx-auto px-8 py-10">
          <Card shadow={false} className="border border-gray-300 rounded-2xl">
            <CardHeader shadow={false} className="h-60 !rounded-lg">
              {JSON.parse(JSON.parse(localStorage.getItem("me")).bg_banner)? (
                <img
                  src={
                    IMAGE_PATH + JSON.parse(JSON.parse(localStorage.getItem("me")).bg_banner).fieldname+"/"+JSON.parse(JSON.parse(localStorage.getItem("me")).bg_banner).filename
                  }
                  alt="dark"
                  height={1024}
                  width={1024}
                  className="w-full h-full object-center"
                />
              ) : null}
            </CardHeader>
            <CardBody>
              <div className="flex lg:gap-0 gap-6 flex-wrap justify-between items-center">
                <div className="flex items-center gap-3">
                  {JSON.parse(localStorage.getItem("me")).image !== "" ? (
                    <Avatar
                      src={
                        IMAGE_PATH +
                        JSON.parse(localStorage.getItem("me")).image
                      }
                      alt="avatar"
                      variant="rounded"
                    />
                  ) : null}
                  <div>
                    <Typography color="blue-gray" variant="h6">
                      {JSON.parse(localStorage.getItem("me")).name}
                    </Typography>
                    <Typography
                      variant="small"
                      className="font-normal text-gray-600"
                    >
                      {JSON.parse(localStorage.getItem("me")).email}
                    </Typography>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    variant="outlined"
                    className="border-gray-300 flex items-center gap-2"
                  >
                    <i className="fa fa-github text-base" />
                    LinkedIn
                  </Button>
                  <Button
                    variant="outlined"
                    className="border-gray-300 flex items-center gap-2"
                  >
                    <i className="fa-brands fa-twitter" />
                    Twitter
                  </Button>
                </div>
              </div>
              <Typography
                variant="small"
                className="font-normal text-gray-600 mt-6"
              >
                {JSON.parse(localStorage.getItem("me")).about}
              </Typography>
            </CardBody>
          </Card>
        </section>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            backgroundColor: "white",
            alignItems: "center",
            paddingRight: 20,
          }}
          className="sticky top-28 z-30 sm:w-[70vw]"
        >
          <Tabs.Root
            defaultValue="Personal Details"
            className="px-4 md:px-8  py-4"
          >
            <Tabs.List className="w-full flex flex-wrap items-start gap-x-3 overflow-x-auto text-sm sticky top-16   z-30   justify-start ">
              {tabItems.map((item, idx) => (
                <Tabs.Trigger
                  key={idx}
                  className="group outline-none py-1.5 border-b-2 border-transparent text-gray-500 data-[state=active]:border-blue-600 data-[state=active]:text-blue-600"
                  value={item}
                  onClick={() => handleTabClick(item)}
                >
                  <div className="py-1.5 px-3 rounded-lg duration-150 group-hover:text-indigo-600 group-hover:bg-gray-50 group-active:bg-gray-100 font-medium">
                    {item}
                  </div>
                </Tabs.Trigger>
              ))}
            </Tabs.List>
          </Tabs.Root>

          {/* <a
          href="/contact"
          className="hidden sm:flex my-4 items-center justify-center gap-x-1 mx-0 sm:mx-8  py-2 px-4 text-white font-medium bg-gray-800 hover:bg-gray-700 active:bg-gray-900 border-2 border-black  rounded-md md:inline-flex"
        >
          Book a site visit
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
            className="w-5 h-5"
          >
            <path
              fillRule="evenodd"
              d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z"
              clipRule="evenodd"
            />
          </svg>
        </a> */}
        </div>

        {activeTab === "Personal Details" ? (
          <div>
            <div className="space-y-12">
              <div className="border-b border-gray-900/10 pb-12">
                <h2 className="text-base/7 font-semibold text-gray-900">
                  Profile
                </h2>
                <p className="mt-1 text-sm/6 text-gray-600">
                  This information will be displayed publicly so be careful what
                  you share.
                </p>

                <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
                  <div className="sm:col-span-4">
                    <label
                      htmlFor="username"
                      className="block text-sm/6 font-medium text-gray-900"
                    >
                      Username
                    </label>
                    <div className="mt-2">
                      <div className="flex items-center rounded-md bg-white pl-3 outline outline-1 -outline-offset-1 outline-gray-300 focus-within:outline focus-within:outline-2 focus-within:-outline-offset-2 focus-within:outline-blue-600">
                        <div className="shrink-0 select-none text-base text-gray-500 sm:text-sm/6 px-2">
                          jubs.in/
                        </div>
                        <input
                          id="username"
                          name="username"
                          type="text"
                          placeholder="janesmith"
                          readOnly
                          value={data.user_name}
                          // onChange={(e) => handleData("email", e.target.value)}
                          className="block min-w-0 grow py-1.5 pl-1 pr-3 text-base text-gray-900 placeholder:text-gray-400 focus:outline focus:outline-0 sm:text-sm/6"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="col-span-full">
                    <label
                      htmlFor="about"
                      className="block text-sm/6 font-medium text-gray-900"
                    >
                      About
                    </label>
                    <div className="mt-2">
                      <textarea
                        id="about"
                        name="about"
                        rows={3}
                        value={data.about}
                        onChange={(e) => handleData("about", e.target.value)}
                        className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-blue-600 sm:text-sm/6"
                        defaultValue={""}
                      />
                    </div>
                    <p className="mt-3 text-sm/6 text-gray-600">
                      Write a few sentences about yourself.
                    </p>
                  </div>

                  <div className="col-span-full">
                    <label
                      htmlFor="photo"
                      className="block text-sm/6 font-medium text-gray-900"
                    >
                      Photo
                    </label>

                    <div className="mt-2 flex items-center gap-x-3">
                      <ImgCrop rotationSlider>
                        <Upload
                          customRequest={customUpload}
                          listType="picture-card"
                          fileList={fileList}
                          // onChange={onChange}
                          onPreview={onPreview}
                          maxCount={1}
                          onRemove={onDelete2}
                        >
                          {fileList.length < 1 && "+ Upload"}
                        </Upload>
                      </ImgCrop>
                    </div>
                  </div>

                  <div className="col-span-full">
                    <label
                      htmlFor="cover-photo"
                      className="block text-sm/6 font-medium text-gray-900"
                    >
                      Banner Image
                    </label>

                    <div className="mt-2 flex items-center gap-x-3">
                      
                        <Upload
                          customRequest={customUpload2}
                          listType="picture-card"
                          fileList={fileList2}
                          // onChange={onChange}
                          onPreview={onPreview}
                          maxCount={1}
                          onRemove={onDelete2}
                        >
                          {fileList2.length < 1 && "+ Upload"}
                        </Upload>
                    
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-b border-gray-900/10 py-8">
                <h2 className="text-base/7 font-semibold text-gray-900">
                  Personal Information
                </h2>
                <p className="mt-1 text-sm/6 text-gray-600">
                  Use a permanent address where you can receive mail.
                </p>

                <div className="grid xl:gap-6 grid-cols-1 md:grid-cols-2 xl:grid-cols-3 ">
                  <div className="mt-6">
                    <label className="font-medium">Phone</label>

                    <div className="mt-2.5">
                      <div className="flex rounded-md bg-white outline outline-1 -outline-offset-1 outline-gray-300 has-[input:focus-within]:outline has-[input:focus-within]:outline-2 has-[input:focus-within]:-outline-offset-2 has-[input:focus-within]:outline-blue-600">
                        <div className="flex justify-center items-center px-4">
                          +91
                        </div>
                        <input
                          id="phone-number"
                          name="phone-number"
                          type="text"
                          readOnly
                          value={data.phone}
                          onChange={(e) => handleData("phone", e.target.value)}
                          placeholder="123-456-7890"
                          className="block min-w-0 grow py-2 pl-1 pr-3 text-base text-gray-900 placeholder:text-gray-400  sm:text-sm/6 outline-none border-none focus:outline-none focus:border-none focus:ring-0 focus:shadow-none"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="mt-6">
                    <label className="font-medium">Email</label>

                    <div className="mt-2.5">
                      <div className="flex px-2 rounded-md bg-white outline outline-1 -outline-offset-1 outline-gray-300 has-[input:focus-within]:outline has-[input:focus-within]:outline-2 has-[input:focus-within]:-outline-offset-2 has-[input:focus-within]:outline-blue-600">
                        <div className="flex justify-center items-center px-2">
                          <Mail color="grey" />
                        </div>
                        <input
                          type="email"
                          readOnly
                          value={data.email}
                          placeholder="your-name@company.com"
                          onChange={(e) => handleData("email", e.target.value)}
                          className="block min-w-0 grow py-2 pl-1 pr-3 text-base text-gray-900 placeholder:text-gray-400  sm:text-sm/6 outline-none border-none focus:outline-none focus:border-none focus:ring-0 focus:shadow-none"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="mt-6">
                    <label className="font-medium">First Name</label>

                    <div className="mt-2.5">
                      <div className="flex   rounded-md bg-white outline outline-1 -outline-offset-1 outline-gray-300 has-[input:focus-within]:outline has-[input:focus-within]:outline-2 has-[input:focus-within]:-outline-offset-2 has-[input:focus-within]:outline-blue-600">
                        <div className="flex justify-center items-center px-2">
                          <UserRound color="grey" />
                        </div>
                        <input
                          type="text"
                          value={data.name}
                          placeholder="your-name"
                          onChange={(e) => handleData("name", e.target.value)}
                          className="block min-w-0 grow py-2 pl-1 pr-3 text-base text-gray-900 placeholder:text-gray-400  sm:text-sm/6 outline-none border-none focus:outline-none focus:border-none focus:ring-0 focus:shadow-none"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="mt-6">
                    <label className="font-medium">Last Name</label>

                    <div className="mt-2.5">
                      <div className="flex   rounded-md bg-white outline outline-1 -outline-offset-1 outline-gray-300 has-[input:focus-within]:outline has-[input:focus-within]:outline-2 has-[input:focus-within]:-outline-offset-2 has-[input:focus-within]:outline-blue-600">
                        <div className="flex justify-center items-center px-2">
                          <UserRound color="grey" />
                        </div>
                        <input
                          type="text"
                          value={data.last_name}
                          placeholder="your-name"
                          onChange={(e) =>
                            handleData("last_name", e.target.value)
                          }
                          className="block min-w-0 grow py-2 pl-1 pr-3 text-base text-gray-900 placeholder:text-gray-400  sm:text-sm/6 outline-none border-none focus:outline-none focus:border-none focus:ring-0 focus:shadow-none"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="  border-gray-900/10 py-8">
                  <h2 className="text-base/7 font-semibold text-gray-900">
                    Additional Information
                  </h2>
                  <p className="mt-1 text-sm/6 text-gray-600">
                    Update Gender, Experience, Address, Age, Languages.
                  </p>

                  <div className="grid xl:gap-6 grid-cols-1 md:grid-cols-2 xl:grid-cols-3 ">
                    <div className="mt-6">
                      <label className="font-medium">Gender</label>

                      <div className="mt-2.5">
                        <div className="flex px-2 rounded-md bg-white outline outline-1 -outline-offset-1 outline-gray-300 has-[input:focus-within]:outline has-[input:focus-within]:outline-2 has-[input:focus-within]:-outline-offset-2 has-[input:focus-within]:outline-blue-600">
                          <input
                            name="male"
                            value={data.gender}
                            type="text"
                            onChange={(e) =>
                              handleData("gender", e.target.value)
                            }
                            placeholder="male/female"
                            className="block min-w-0 grow py-2 pl-1 pr-3 text-base text-gray-900 placeholder:text-gray-400  sm:text-sm/6 outline-none border-none focus:outline-none focus:border-none focus:ring-0 focus:shadow-none"
                          />
                        </div>
                      </div>
                    </div>

                    {/* <div className="mt-6">
                      <label className="font-medium">Experience</label>

                      <div className="mt-2.5">
                        <div className="flex  px-2  rounded-md bg-white outline outline-1 -outline-offset-1 outline-gray-300 has-[input:focus-within]:outline has-[input:focus-within]:outline-2 has-[input:focus-within]:-outline-offset-2 has-[input:focus-within]:outline-blue-600">
                          <input
                            type="number"
                            value={data.experience}
                            placeholder="3 years"
                            onChange={(e) =>
                              handleData("experience", e.target.value)
                            }
                            className="block min-w-0 grow py-2 pl-1 pr-3 text-base text-gray-900 placeholder:text-gray-400  sm:text-sm/6 outline-none border-none focus:outline-none focus:border-none focus:ring-0 focus:shadow-none"
                          />
                        </div>
                      </div>
                    </div> */}

                    <div className="mt-6">
                      <label className="font-medium">Address</label>

                      <div className="mt-2.5">
                        <div className="flex px-2 rounded-md bg-white outline outline-1 -outline-offset-1 outline-gray-300 has-[input:focus-within]:outline has-[input:focus-within]:outline-2 has-[input:focus-within]:-outline-offset-2 has-[input:focus-within]:outline-blue-600">
                          <input
                            type="text"
                            value={data.address}
                            placeholder="Bengalore, Karnataka, India"
                            onChange={(e) =>
                              handleData("address", e.target.value)
                            }
                            className="block min-w-0 grow py-2 pl-1 pr-3 text-base text-gray-900 placeholder:text-gray-400  sm:text-sm/6 outline-none border-none focus:outline-none focus:border-none focus:ring-0 focus:shadow-none"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="mt-6">
                      <label className="font-medium">Age</label>

                      <div className="mt-2.5">
                        <div className="flex px-2 rounded-md bg-white outline outline-1 -outline-offset-1 outline-gray-300 has-[input:focus-within]:outline has-[input:focus-within]:outline-2 has-[input:focus-within]:-outline-offset-2 has-[input:focus-within]:outline-blue-600">
                          <input
                            type="number"
                            placeholder="35"
                            value={data.age}
                            onChange={(e) => handleData("age", e.target.value)}
                            className="block min-w-0 grow py-2 pl-1 pr-3 text-base text-gray-900 placeholder:text-gray-400  sm:text-sm/6 outline-none border-none focus:outline-none focus:border-none focus:ring-0 focus:shadow-none"
                          />
                        </div>
                      </div>
                    </div>
                    {/* 
                    <div className="mt-6">
                      <label className="font-medium">Language</label>

                      <div className="mt-2.5">
                        <div className="flex px-2 rounded-md bg-white outline outline-1 -outline-offset-1 outline-gray-300 has-[input:focus-within]:outline has-[input:focus-within]:outline-2 has-[input:focus-within]:-outline-offset-2 has-[input:focus-within]:outline-blue-600">
                          <input
                            type="text"
                            value={data.language}
                            placeholder="English, Hindi, Kannada"
                            onChange={(e) =>
                              handleData("language", e.target.value)
                            }
                            className="block min-w-0 grow py-2 pl-1 pr-3 text-base text-gray-900 placeholder:text-gray-400  sm:text-sm/6 outline-none border-none focus:outline-none focus:border-none focus:ring-0 focus:shadow-none"
                          />
                        </div>
                      </div>
                    </div> */}
                  </div>
                </div>
              </div>

              <div className="border-b border-gray-900/10 pb-12">
                <h2 className="text-base/7 font-semibold text-gray-900">
                  Notifications
                </h2>
                <p className="mt-1 text-sm/6 text-gray-600">
                  We'll always let you know about important changes, but you
                  pick what else you want to hear about.
                </p>

                <div className="mt-10 space-y-10">
                  <fieldset>
                    <legend className="text-sm/6 font-semibold text-gray-900">
                      By email
                    </legend>
                    <div className="mt-6 space-y-6">
                      <div className="flex gap-3">
                        <div className="flex h-6 shrink-0 items-center">
                          <div className="group grid size-4 grid-cols-1">
                            <input
                              defaultChecked
                              id="comments"
                              name="comments"
                              type="checkbox"
                              checked={true}
                              aria-describedby="comments-description"
                              className="col-start-1 row-start-1 appearance-none rounded border border-gray-300 bg-white checked:border-blue-600 checked:bg-blue-600 indeterminate:border-blue-600 indeterminate:bg-blue-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:border-gray-300 disabled:bg-gray-100 disabled:checked:bg-gray-100 forced-colors:appearance-auto"
                            />
                            <svg
                              fill="none"
                              viewBox="0 0 14 14"
                              className="pointer-events-none col-start-1 row-start-1 size-3.5 self-center justify-self-center stroke-white group-has-[:disabled]:stroke-gray-950/25"
                            >
                              <path
                                d="M3 8L6 11L11 3.5"
                                strokeWidth={2}
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="opacity-0 group-has-[:checked]:opacity-100"
                              />
                              <path
                                d="M3 7H11"
                                strokeWidth={2}
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="opacity-0 group-has-[:indeterminate]:opacity-100"
                              />
                            </svg>
                          </div>
                        </div>
                        <div className="text-sm/6">
                          <label
                            htmlFor="comments"
                            className="font-medium text-gray-900"
                          >
                            Comments
                          </label>
                          <p
                            id="comments-description"
                            className="text-gray-500"
                          >
                            Get notified when someones posts a comment on a
                            posting.
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-3">
                        <div className="flex h-6 shrink-0 items-center">
                          <div className="group grid size-4 grid-cols-1">
                            <input
                              id="candidates"
                              name="candidates"
                              type="checkbox"
                              checked={true}
                              aria-describedby="candidates-description"
                              className="col-start-1 row-start-1 appearance-none rounded border border-gray-300 bg-white checked:border-blue-600 checked:bg-blue-600 indeterminate:border-blue-600 indeterminate:bg-blue-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:border-gray-300 disabled:bg-gray-100 disabled:checked:bg-gray-100 forced-colors:appearance-auto"
                            />
                            <svg
                              fill="none"
                              viewBox="0 0 14 14"
                              className="pointer-events-none col-start-1 row-start-1 size-3.5 self-center justify-self-center stroke-white group-has-[:disabled]:stroke-gray-950/25"
                            >
                              <path
                                d="M3 8L6 11L11 3.5"
                                strokeWidth={2}
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="opacity-0 group-has-[:checked]:opacity-100"
                              />
                              <path
                                d="M3 7H11"
                                strokeWidth={2}
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="opacity-0 group-has-[:indeterminate]:opacity-100"
                              />
                            </svg>
                          </div>
                        </div>
                        <div className="text-sm/6">
                          <label
                            htmlFor="candidates"
                            className="font-medium text-gray-900"
                          >
                            Candidates
                          </label>
                          <p
                            id="candidates-description"
                            className="text-gray-500"
                          >
                            Get notified when a candidate applies for a job.
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-3">
                        <div className="flex h-6 shrink-0 items-center">
                          <div className="group grid size-4 grid-cols-1">
                            <input
                              id="offers"
                              name="offers"
                              type="checkbox"
                              checked={true}
                              aria-describedby="offers-description"
                              className="col-start-1 row-start-1 appearance-none rounded border border-gray-300 bg-white checked:border-blue-600 checked:bg-blue-600 indeterminate:border-blue-600 indeterminate:bg-blue-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:border-gray-300 disabled:bg-gray-100 disabled:checked:bg-gray-100 forced-colors:appearance-auto"
                            />
                            <svg
                              fill="none"
                              viewBox="0 0 14 14"
                              className="pointer-events-none col-start-1 row-start-1 size-3.5 self-center justify-self-center stroke-white group-has-[:disabled]:stroke-gray-950/25"
                            >
                              <path
                                d="M3 8L6 11L11 3.5"
                                strokeWidth={2}
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="opacity-0 group-has-[:checked]:opacity-100"
                              />
                              <path
                                d="M3 7H11"
                                strokeWidth={2}
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="opacity-0 group-has-[:indeterminate]:opacity-100"
                              />
                            </svg>
                          </div>
                        </div>
                        <div className="text-sm/6">
                          <label
                            htmlFor="offers"
                            className="font-medium text-gray-900"
                          >
                            Offers
                          </label>
                          <p id="offers-description" className="text-gray-500">
                            Get notified when a candidate accepts or rejects an
                            offer.
                          </p>
                        </div>
                      </div>
                    </div>
                  </fieldset>

                  <fieldset>
                    <legend className="text-sm/6 font-semibold text-gray-900">
                      Push notifications
                    </legend>
                    <p className="mt-1 text-sm/6 text-gray-600">
                      These are delivered via SMS to your mobile phone.
                    </p>
                    <div className="mt-6 space-y-6">
                      <div className="flex items-center gap-x-3">
                        <input
                          defaultChecked
                          id="push-everything"
                          name="push-notifications"
                          type="radio"
                          checked={true}
                          className="relative size-4 appearance-none rounded-full border border-gray-300 bg-white before:absolute before:inset-1 before:rounded-full before:bg-white checked:border-blue-600 checked:bg-blue-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:border-gray-300 disabled:bg-gray-100 disabled:before:bg-gray-400 forced-colors:appearance-auto forced-colors:before:hidden [&:not(:checked)]:before:hidden"
                        />
                        <label
                          htmlFor="push-everything"
                          className="block text-sm/6 font-medium text-gray-900"
                        >
                          Everything
                        </label>
                      </div>
                      <div className="flex items-center gap-x-3">
                        <input
                          id="push-email"
                          name="push-notifications"
                          type="radio"
                          checked={false}
                          className="relative size-4 appearance-none rounded-full border border-gray-300 bg-white before:absolute before:inset-1 before:rounded-full before:bg-white checked:border-blue-600 checked:bg-blue-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:border-gray-300 disabled:bg-gray-100 disabled:before:bg-gray-400 forced-colors:appearance-auto forced-colors:before:hidden [&:not(:checked)]:before:hidden"
                        />
                        <label
                          htmlFor="push-email"
                          className="block text-sm/6 font-medium text-gray-900"
                        >
                          Same as email
                        </label>
                      </div>
                      <div className="flex items-center gap-x-3">
                        <input
                          id="push-nothing"
                          name="push-notifications"
                          type="radio"
                          checked={false}
                          className="relative size-4 appearance-none rounded-full border border-gray-300 bg-white before:absolute before:inset-1 before:rounded-full before:bg-white checked:border-blue-600 checked:bg-blue-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:border-gray-300 disabled:bg-gray-100 disabled:before:bg-gray-400 forced-colors:appearance-auto forced-colors:before:hidden [&:not(:checked)]:before:hidden"
                        />
                        <label
                          htmlFor="push-nothing"
                          className="block text-sm/6 font-medium text-gray-900"
                        >
                          No push notifications
                        </label>
                      </div>
                    </div>
                  </fieldset>
                </div>
              </div>
            </div>
          </div>
        ) : activeTab === "Qualification and Experience" ? (
          <div>
            <h2 className="text-base/7 font-semibold text-gray-900">
              Career Data
            </h2>
            <p className="mt-1 text-sm/6 text-gray-600">
              Provide your educational qualification, experiences and other
              career supported documents
            </p>
            <div className="grid grid-cols-1 my-6 2xl:grid-cols-2 gap-10">
              <div
                style={{
                  flex: 1,
                  borderRadius: "8px",
                  border: "1px solid #ccc",
                  backgroundColor: "white",

                  paddingTop: 8,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    backgroundColor: "#ffffff",
                    padding: 15,
                  }}
                >
                  <label style={{ flex: 1, marginTop: 10 }}>
                    Add Qualifications
                  </label>
                  <IconButton onClick={() => handleFloor(1)}>
                    <IoAddCircle size={30} />
                  </IconButton>
                </div>

                <ol>
                  {qualifications_experiences
                    .filter((item) => item.doc_type === 1)
                    .map((floor, index) => (
                      <li key={index}>
                        <IconButton onClick={() => deleteByIndex(floor.id)}>
                          <AiTwotoneDelete />
                        </IconButton>

                        <IconButton onClick={() => toggleExpand1(index)}>
                          {expandedItems1[index] ? (
                            <IoMdArrowDropdown />
                          ) : (
                            <MdOutlineExpandMore />
                          )}
                        </IconButton>
                        <label>{floor.qualification_name} </label>
                        {expandedItems1[index] && (
                          <div
                            key={floor.id}
                            style={{
                              display: "flex",
                              justifyContent: "space-around",
                              backgroundColor: "white",
                              border: "1px solid lightgrey",
                              borderRadius: "5px",
                              margin: 5,
                            }}
                          >
                            <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow-md sm:p-8 md:max-w-3xl lg:max-w-4xl">
                              <div className="space-y-4">
                                <input
                                  type="text"
                                  name="institute_name"
                                  placeholder="Institute Name"
                                  value={floor.institute_name}
                                  onChange={(e) =>
                                    handleFloorPlanChange(
                                      floor.id,
                                      "institute_name",
                                      e.target.value
                                    )
                                  }
                                  className="w-full p-3 border rounded md:p-4"
                                />
                                <input
                                  type="text"
                                  name="qualification_name"
                                  placeholder="Qualification Name"
                                  value={floor.qualification_name}
                                  onChange={(e) =>
                                    handleFloorPlanChange(
                                      floor.id,
                                      "qualification_name",
                                      e.target.value
                                    )
                                  }
                                  className="w-full p-3 border rounded md:p-4"
                                />
                                <input
                                  type="text"
                                  name="stream"
                                  placeholder="Stream"
                                  value={floor.stream}
                                  onChange={(e) =>
                                    handleFloorPlanChange(
                                      floor.id,
                                      "stream",
                                      e.target.value
                                    )
                                  }
                                  className="w-full p-3 border rounded md:p-4"
                                />
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                  <input
                                    type="date"
                                    name="start_date"
                                    value={floor.start_date}
                                    onChange={(e) =>
                                      handleFloorPlanChange(
                                        floor.id,
                                        "start_date",
                                        e.target.value
                                      )
                                    }
                                    className="w-full p-3 border rounded md:p-4"
                                  />
                                  <input
                                    type="date"
                                    name="end_date"
                                    value={floor.end_date}
                                    onChange={(e) =>
                                      handleFloorPlanChange(
                                        floor.id,
                                        "end_date",
                                        e.target.value
                                      )
                                    }
                                    className="w-full p-3 border rounded md:p-4"
                                  />
                                </div>
                                <input
                                  type="text"
                                  name="grade"
                                  placeholder="Grade"
                                  value={floor.grade}
                                  onChange={(e) =>
                                    handleFloorPlanChange(
                                      floor.id,
                                      "grade",
                                      e.target.value
                                    )
                                  }
                                  className="w-full p-3 border rounded md:p-4"
                                />
                                {floor.document ? (
                                  <div
                                    style={{
                                      display: "flex",
                                      flexWrap: "wrap", // Added to enable wrapping
                                      marginTop: 15,
                                      justifyContent: "start",
                                      alignItems: "start",
                                      maxWidth: "40vw",
                                      overflowX: "auto",
                                    }}
                                  >
                                    <div
                                      style={{
                                        margin: "0 5px",
                                        padding: "8px",
                                        backgroundColor: "black",
                                        color: "white",
                                        display: "flex",
                                        flexDirection: "row",

                                        borderRadius: "8px",
                                        marginBottom: 15,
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
                                        {floor.document.filename}
                                      </a>
                                      <div
                                        style={{
                                          marginLeft: 10,
                                        }}
                                      >
                                        <MdOutlineCancel
                                          style={{
                                            cursor: "pointer",
                                          }}
                                        />
                                      </div>
                                    </div>
                                  </div>
                                ) : null}

                                <ReorderableImageList
                                  idx={floor.id}
                                  name="Certification"
                                  isMultiple={false}
                                  folder="default"
                                  accept=".pdf"
                                  onDataReceived={handleDataReceivedRR}
                                />
                              </div>
                            </div>
                          </div>
                        )}
                      </li>
                    ))}
                </ol>
              </div>
            </div>

            <div className="grid grid-cols-1 my-6 2xl:grid-cols-2 gap-10">
              <div
                style={{
                  flex: 1,
                  borderRadius: "8px",
                  border: "1px solid #ccc",
                  backgroundColor: "white",

                  paddingTop: 8,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    backgroundColor: "#ffffff",
                    padding: 15,
                  }}
                >
                  <label style={{ flex: 1, marginTop: 10 }}>
                    Add Experiences
                  </label>
                  <IconButton onClick={() => handleFloor(2)}>
                    <IoAddCircle size={30} />
                  </IconButton>
                </div>

                <ol>
                  {qualifications_experiences
                    .filter((item) => item.doc_type === 2)
                    .map((floor, index) => (
                      <li key={index}>
                        <IconButton onClick={() => deleteByIndex(floor.id)}>
                          <AiTwotoneDelete />
                        </IconButton>

                        <IconButton onClick={() => toggleExpand2(index)}>
                          {expandedItems2[index] ? (
                            <IoMdArrowDropdown />
                          ) : (
                            <MdOutlineExpandMore />
                          )}
                        </IconButton>
                        <label>{floor.qualification_name} </label>
                        {expandedItems2[index] && (
                          <div
                            key={floor.id}
                            style={{
                              display: "flex",
                              justifyContent: "space-around",
                              backgroundColor: "white",
                              border: "1px solid lightgrey",
                              borderRadius: "5px",
                              margin: 5,
                            }}
                          >
                            <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow-md sm:p-8 md:max-w-3xl lg:max-w-4xl">
                              <div className="space-y-4">
                                <input
                                  type="text"
                                  placeholder="Oracle INC"
                                  value={floor.institute_name}
                                  onChange={(e) =>
                                    handleFloorPlanChange(
                                      floor.id,
                                      "institute_name",
                                      e.target.value
                                    )
                                  }
                                  className="w-full p-3 border rounded md:p-4"
                                />
                                <input
                                  type="text"
                                  placeholder="Sales Head"
                                  value={floor.qualification_name}
                                  onChange={(e) =>
                                    handleFloorPlanChange(
                                      floor.id,
                                      "qualification_name",
                                      e.target.value
                                    )
                                  }
                                  className="w-full p-3 border rounded md:p-4"
                                />
                                <input
                                  type="text"
                                  placeholder="Sales and Operation"
                                  value={floor.stream}
                                  onChange={(e) =>
                                    handleFloorPlanChange(
                                      floor.id,
                                      "stream",
                                      e.target.value
                                    )
                                  }
                                  className="w-full p-3 border rounded md:p-4"
                                />
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                  <input
                                    type="date"
                                    value={floor.start_date}
                                    onChange={(e) =>
                                      handleFloorPlanChange(
                                        floor.id,
                                        "start_date",
                                        e.target.value
                                      )
                                    }
                                    className="w-full p-3 border rounded md:p-4"
                                  />
                                  <input
                                    type="date"
                                    value={floor.end_date}
                                    onChange={(e) =>
                                      handleFloorPlanChange(
                                        floor.id,
                                        "end_date",
                                        e.target.value
                                      )
                                    }
                                    className="w-full p-3 border rounded md:p-4"
                                  />
                                </div>

                                {floor.document ? (
                                  <div
                                    style={{
                                      display: "flex",
                                      flexWrap: "wrap", // Added to enable wrapping
                                      marginTop: 15,
                                      justifyContent: "start",
                                      alignItems: "start",
                                      maxWidth: "40vw",
                                      overflowX: "auto",
                                    }}
                                  >
                                    <div
                                      style={{
                                        margin: "0 5px",
                                        padding: "8px",
                                        backgroundColor: "black",
                                        color: "white",
                                        display: "flex",
                                        flexDirection: "row",

                                        borderRadius: "8px",
                                        marginBottom: 15,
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
                                        {floor.document.filename}
                                      </a>
                                      <div
                                        style={{
                                          marginLeft: 10,
                                        }}
                                      >
                                        <MdOutlineCancel
                                          style={{
                                            cursor: "pointer",
                                          }}
                                        />
                                      </div>
                                    </div>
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

            <div className="grid grid-cols-1 my-6 2xl:grid-cols-2 gap-10">
              <div
                style={{
                  flex: 1,
                  borderRadius: "8px",
                  border: "1px solid #ccc",
                  backgroundColor: "white",

                  paddingTop: 8,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    backgroundColor: "#ffffff",
                    padding: 15,
                  }}
                >
                  <label style={{ flex: 1, marginTop: 10 }}>
                    Add Skill Development Program
                  </label>
                  <IconButton onClick={() => handleFloor(3)}>
                    <IoAddCircle size={30} />
                  </IconButton>
                </div>

                <ol>
                  {qualifications_experiences
                    .filter((item) => item.doc_type === 3)
                    .map((floor, index) => (
                      <li key={index}>
                        <IconButton onClick={() => deleteByIndex(floor.id)}>
                          <AiTwotoneDelete />
                        </IconButton>

                        <IconButton onClick={() => toggleExpand3(index)}>
                          {expandedItems3[index] ? (
                            <IoMdArrowDropdown />
                          ) : (
                            <MdOutlineExpandMore />
                          )}
                        </IconButton>
                        <label>{floor.qualification_name} </label>
                        {expandedItems3[index] && (
                          <div
                            key={floor.id}
                            style={{
                              display: "flex",
                              justifyContent: "space-around",
                              backgroundColor: "white",
                              border: "1px solid lightgrey",
                              borderRadius: "5px",
                              margin: 5,
                            }}
                          >
                            <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow-md sm:p-8 md:max-w-3xl lg:max-w-4xl">
                              <div className="space-y-4">
                                <input
                                  type="text"
                                  name="qualification_name"
                                  placeholder="Communication skill development program"
                                  value={floor.qualification_name}
                                  onChange={(e) =>
                                    handleFloorPlanChange(
                                      floor.id,
                                      "qualification_name",
                                      e.target.value
                                    )
                                  }
                                  className="w-full p-3 border rounded md:p-4"
                                />

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                  <input
                                    type="date"
                                    name="start_date"
                                    value={floor.start_date}
                                    onChange={(e) =>
                                      handleFloorPlanChange(
                                        floor.id,
                                        "start_date",
                                        e.target.value
                                      )
                                    }
                                    className="w-full p-3 border rounded md:p-4"
                                  />
                                  <input
                                    type="date"
                                    name="end_date"
                                    value={floor.end_date}
                                    onChange={(e) =>
                                      handleFloorPlanChange(
                                        floor.id,
                                        "end_date",
                                        e.target.value
                                      )
                                    }
                                    className="w-full p-3 border rounded md:p-4"
                                  />
                                </div>
                                <input
                                  type="text"
                                  name="grade"
                                  placeholder="Grade"
                                  value={floor.grade}
                                  onChange={(e) =>
                                    handleFloorPlanChange(
                                      floor.id,
                                      "grade",
                                      e.target.value
                                    )
                                  }
                                  className="w-full p-3 border rounded md:p-4"
                                />
                                {floor.document ? (
                                  <div
                                    style={{
                                      display: "flex",
                                      flexWrap: "wrap", // Added to enable wrapping
                                      marginTop: 15,
                                      justifyContent: "start",
                                      alignItems: "start",
                                      maxWidth: "40vw",
                                      overflowX: "auto",
                                    }}
                                  >
                                    <div
                                      style={{
                                        margin: "0 5px",
                                        padding: "8px",
                                        backgroundColor: "black",
                                        color: "white",
                                        display: "flex",
                                        flexDirection: "row",

                                        borderRadius: "8px",
                                        marginBottom: 15,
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
                                        {floor.document.filename}
                                      </a>
                                      <div
                                        style={{
                                          marginLeft: 10,
                                        }}
                                      >
                                        <MdOutlineCancel
                                          style={{
                                            cursor: "pointer",
                                          }}
                                        />
                                      </div>
                                    </div>
                                  </div>
                                ) : null}

                                <ReorderableImageList
                                  idx={floor.id}
                                  name="Certification"
                                  isMultiple={false}
                                  folder="default"
                                  accept=".pdf"
                                  onDataReceived={handleDataReceivedRR}
                                />
                              </div>
                            </div>
                          </div>
                        )}
                      </li>
                    ))}
                </ol>
              </div>
            </div>

            <div className="grid grid-cols-1 my-6 2xl:grid-cols-2 gap-10">
              <div
                style={{
                  flex: 1,
                  borderRadius: "8px",
                  border: "1px solid #ccc",
                  backgroundColor: "white",

                  paddingTop: 8,
                }}
              >
                <div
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
                </div>

                <ol>
                  {qualifications_experiences
                    .filter((item) => item.doc_type === 4)
                    .map((floor, index) => (
                      <li key={index}>
                        <IconButton onClick={() => deleteByIndex(floor.id)}>
                          <AiTwotoneDelete />
                        </IconButton>

                        <IconButton onClick={() => toggleExpand4(index)}>
                          {expandedItems4[index] ? (
                            <IoMdArrowDropdown />
                          ) : (
                            <MdOutlineExpandMore />
                          )}
                        </IconButton>
                        <label>{floor.qualification_name} </label>
                        {expandedItems4[index] && (
                          <div
                            key={floor.id}
                            style={{
                              display: "flex",
                              justifyContent: "space-around",
                              backgroundColor: "white",
                              border: "1px solid lightgrey",
                              borderRadius: "5px",
                              margin: 5,
                            }}
                          >
                            <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow-md sm:p-8 md:max-w-3xl lg:max-w-4xl">
                              <div className="space-y-4">
                                <input
                                  type="text"
                                  name="qualification_name"
                                  placeholder="Document Name(CV for sales)"
                                  value={floor.qualification_name}
                                  onChange={(e) =>
                                    handleFloorPlanChange(
                                      floor.id,
                                      "qualification_name",
                                      e.target.value
                                    )
                                  }
                                  className="w-full p-3 border rounded md:p-4"
                                />

                                {floor.document ? (
                                  <div
                                    style={{
                                      display: "flex",
                                      flexWrap: "wrap", // Added to enable wrapping
                                      marginTop: 15,
                                      justifyContent: "start",
                                      alignItems: "start",
                                      maxWidth: "40vw",
                                      overflowX: "auto",
                                    }}
                                  >
                                    <div
                                      style={{
                                        margin: "0 5px",
                                        padding: "8px",
                                        backgroundColor: "black",
                                        color: "white",
                                        display: "flex",
                                        flexDirection: "row",

                                        borderRadius: "8px",
                                        marginBottom: 15,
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
                                        {floor.document.filename}
                                      </a>
                                      <div
                                        style={{
                                          marginLeft: 10,
                                        }}
                                      >
                                        <MdOutlineCancel
                                          style={{
                                            cursor: "pointer",
                                          }}
                                        />
                                      </div>
                                    </div>
                                  </div>
                                ) : null}

                                <ReorderableImageList
                                  idx={floor.id}
                                  name="CV, Resume or Cover Letter"
                                  isMultiple={false}
                                  folder="default"
                                  accept=".pdf"
                                  onDataReceived={handleDataReceivedRR}
                                />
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
        ) : activeTab === "Other Details" ? (
          <div className="space-y-12">
            <div className="border-b border-gray-900/10 pb-12">
              <h2 className="text-base/7 font-semibold text-gray-900">
                Experince and Preferred job
              </h2>
              <p className="mt-1 text-sm/6 text-gray-600">
                Provide your educational qualification, experiences and other
                career supported documents
              </p>

              <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2">
                <div className=" ">
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-gray-900"
                  >
                    Total Experience:-
                  </label>
                  <div className="mt-2.5">
                    <input
                      type="number"
                      value={data.total_exp}
                      autoComplete="number"
                      onChange={(e) => handleData("total_exp", e.target.value)}
                      placeholder="Your experience"
                      className="block w-full rounded-md bg-white px-3.5 py-2 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600"
                    />
                  </div>
                </div>
                <div className="  ">
                  <label className="block text-sm font-semibold text-gray-900">
                    Language known:-
                  </label>
                  <div className="mt-2.5">
                    <CreatableSelect
                      isMulti
                      styles={{ flex: 1 }}
                      className="mt-2"
                      value={languagesx}
                      placeholder="Select language....."
                      onChange={handleSelectLanguages} // Call handleChange when selection changes
                      options={allLang.map((option) => ({
                        label: option.name,
                        value: option.name,
                        id: option.id,
                        name: option.name,
                      }))}
                    />
                    {/* <input
                    placeholder="Hindi,English,Odia"
                    className="block w-full rounded-md bg-white px-3.5 py-2 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600"
                  /> */}
                  </div>
                </div>
                <div style={{ flex: 1, marginRight: "10px" }}>
                  <label className="font-semibold text-sm">Your Skills:-</label>

                  <CreatableSelect
                    isMulti
                    styles={{ flex: 1 }}
                    className="mt-2"
                    value={skillsx}
                    placeholder="Select skills....."
                    onChange={handleSelecSkills} // Call handleChange when selection changes
                    options={skillls.map((option) => ({
                      label: option.name,
                      value: option.name,
                      id: option.id,
                      name: option.name,
                    }))}
                  />
                </div>
              </div>
              <h2 className="text-base/7 my-6 font-semibold text-gray-900">
                Preferred job settings
              </h2>
              <div className=" grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2">
                <div className=" ">
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-gray-900"
                  >
                    Role:-
                  </label>
                  <div className="mt-2.5">
                    <CreatableSelect
                      // isMulti
                      className="w-full mt-2"
                      value={{ label: data.p_role, value: data.p_role }}
                      styles={{ flex: 1, color: "black" }}
                      placeholder="Select level....."
                      onChange={(e) => handleData("p_role", e.value)}
                      options={jobs.map((option) => ({
                        label: option.name,
                        value: option.name,
                      }))}
                    />
                  </div>
                </div>

                <div className=" ">
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-gray-900"
                  >
                    Location:-
                  </label>
                  <div className="mt-2.5">
                    <input
                      value={data.p_location}
                      placeholder="Bengaluru, Bhubaneswar ..."
                      onChange={(e) => handleData("p_location", e.target.value)}
                      className="block w-full rounded-md bg-white px-3.5 py-2 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600"
                    />
                  </div>
                </div>

                <div className=" ">
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-gray-900"
                  >
                    Employement type:-
                  </label>
                  <div className="mt-2.5">
                    <Provider>
                      <SegmentedControl
                        value={data.p_employment_type}
                        onChange={(e) =>
                          handleData("p_employment_type", e.target.value)
                        }
                        items={["Full Time", "Part Time"]}
                      />
                    </Provider>
                  </div>
                </div>

                <div className=" ">
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-gray-900"
                  >
                    Work mode:-
                  </label>
                  <div className="mt-2.5">
                    <Provider>
                      <SegmentedControl
                        value={data.p_work_mode}
                        onChange={(e) =>
                          handleData("p_work_mode", e.target.value)
                        }
                        items={["WFO", "WFH", "Hybrid"]}
                      />
                    </Provider>
                  </div>
                </div>

                <div className=" ">
                  <label
                    htmlFor="salary-range"
                    className="block text-sm font-semibold text-gray-900"
                  >
                    Min Salary:-
                  </label>
                  <div className="mt-2 flex items-center gap-4">
                    <div className="w-[30vw] md:w-[10vw]">
                      <input
                        type="number"
                        id="min-salary"
                        name="min-salary"
                        placeholder="Minimum"
                        value={data.p_lpa}
                        onChange={(e) => handleData("p_lpa", e.target.value)}
                        className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm"
                      />
                    </div>
                    {/* <span className="text-gray-500">to</span>
                  <div className="w-[30vw] md:w-[10vw]">
                    <input
                      type="number"
                      id="max-salary"
                      name="max-salary"
                      placeholder="Maximum"
                      className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm"
                    />
                  </div> */}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : null}

        <button
          onClick={() => handleCreateJob(data)}
          className="px-10 py-3  mt-10 bg-blue-700 text-white rounded-lg hover:bg-green-600 transition"
        >
          Update profile
        </button>
      </form>
    </div>
  );
};

export default CandidateDetails;
