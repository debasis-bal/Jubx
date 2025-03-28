import React, { useState, useEffect, useContext } from "react";

import {
  Avatar,
  Button,
  Card,
  CardBody,
  CardHeader,
  Typography,
} from "@material-tailwind/react";

import { BASE_URL, IMAGE_PATH } from "../../../constant.js";
import { toast, ToastContainer } from "react-toastify";

import "react-toastify/dist/ReactToastify.css";

import adminContext from "../../../context/AdminContext/AdminContext.js";

import ImgCrop from "antd-img-crop";
import { message, Upload } from "antd";
import { Mail, UserRound } from "lucide-react";

import { SpinnerDotted } from "spinners-react";

import { useLocation, useNavigate } from "react-router-dom";

const EmployerDetails = () => {
  const context = useContext(adminContext);
  const { UpdateEmployer } = context;
  const [isExpanded2, setIsExpanded2] = useState(false);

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
    }
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();
  };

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

    company: "",
    position: "",
    company_size: 0,
    website_url: "",

    company_doc: null,
    bg_banner: JSON.stringify({}),
  });

  const handleData = (key, value) => {
    setData((prevItem) => ({
      ...prevItem,
      [key]: value,
    }));
  };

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
    setFileList([]);
  };
  const onDelete2 = (file) => {
    setFileList2([]);
  };

  const [spinnerStatus, SetSpinnerStatus] = useState(false);
  const location = useLocation();
  let navigate = useNavigate();
  const { projectDetails } = location.state || {};

  const handleUpdateEmp = async (data) => {
    try {
      const result = await UpdateEmployer({ data: data });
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
              {JSON.parse(JSON.parse(localStorage.getItem("me")).bg_banner) ? (
                <img
                  src={
                    IMAGE_PATH +
                    JSON.parse(JSON.parse(localStorage.getItem("me")).bg_banner)
                      .fieldname +
                    "/" +
                    JSON.parse(JSON.parse(localStorage.getItem("me")).bg_banner)
                      .filename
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
              <p
                className="whitespace-pre-line font-normal text-gray-600 mt-6"
               
              >
                {isExpanded2
                  ? JSON.parse(localStorage.getItem("me")).about
                  : JSON.parse(localStorage.getItem("me")).about.slice(0, 400) +
                    (JSON.parse(localStorage.getItem("me")).about.length > 400 ? "..." : "")}
                {JSON.parse(localStorage.getItem("me")).about.length > 400 && (
                  <button
                    onClick={() => setIsExpanded2(!isExpanded2)}
                    className="text-blue-500 hover:underline ml-2"
                  >
                    {isExpanded2 ? "Show Less" : "Show More"}
                  </button>
                )}
              </p>
            </CardBody>
          </Card>
        </section>

        <div>
          <div className="space-y-12">
            <div className="border-b border-gray-900/10 pb-12">
              <h2 className="text-base/7 font-semibold text-gray-900">
                Profile
              </h2>
              <p className="mt-1 text-sm/6 text-gray-600">
                This information will be publicly visible. Please ensure that
                you share only what you're comfortable with.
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
                        onRemove={onDelete}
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
                  <label className="font-medium">Name</label>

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
                {/* <div className="mt-6">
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
                </div> */}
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
                          onChange={(e) => handleData("gender", e.target.value)}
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

              <div className="  border-gray-900/10 py-8">
                <h2 className="text-base/7 font-semibold text-gray-900">
                  Company Information
                </h2>
                <p className="mt-1 text-sm/6 text-gray-600">
                  Update whether you are hiring for yourself or on behalf of a
                  company (outsourced).
                </p>

                <div className="grid xl:gap-6 grid-cols-1 md:grid-cols-2 xl:grid-cols-3 ">
                  <div className="mt-6">
                    <label className="font-medium">Company Name</label>

                    <div className="mt-2.5">
                      <div className="flex px-2 rounded-md bg-white outline outline-1 -outline-offset-1 outline-gray-300 has-[input:focus-within]:outline has-[input:focus-within]:outline-2 has-[input:focus-within]:-outline-offset-2 has-[input:focus-within]:outline-blue-600">
                        <input
                          name="company"
                          value={data.company}
                          type="text"
                          onChange={(e) =>
                            handleData("company", e.target.value)
                          }
                          placeholder="Oracle inc"
                          className="block min-w-0 grow py-2 pl-1 pr-3 text-base text-gray-900 placeholder:text-gray-400  sm:text-sm/6 outline-none border-none focus:outline-none focus:border-none focus:ring-0 focus:shadow-none"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="mt-6">
                    <label className="font-medium">Position</label>

                    <div className="mt-2.5">
                      <div className="flex px-2 rounded-md bg-white outline outline-1 -outline-offset-1 outline-gray-300 has-[input:focus-within]:outline has-[input:focus-within]:outline-2 has-[input:focus-within]:-outline-offset-2 has-[input:focus-within]:outline-blue-600">
                        <input
                          type="text"
                          value={data.position}
                          placeholder="HR Head"
                          onChange={(e) =>
                            handleData("position", e.target.value)
                          }
                          className="block min-w-0 grow py-2 pl-1 pr-3 text-base text-gray-900 placeholder:text-gray-400  sm:text-sm/6 outline-none border-none focus:outline-none focus:border-none focus:ring-0 focus:shadow-none"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="mt-6">
                    <label className="font-medium">Company Size</label>

                    <div className="mt-2.5">
                      <div className="flex px-2 rounded-md bg-white outline outline-1 -outline-offset-1 outline-gray-300 has-[input:focus-within]:outline has-[input:focus-within]:outline-2 has-[input:focus-within]:-outline-offset-2 has-[input:focus-within]:outline-blue-600">
                        <input
                          type="number"
                          placeholder="35"
                          value={data.company_size}
                          onChange={(e) =>
                            handleData("company_size", e.target.value)
                          }
                          className="block min-w-0 grow py-2 pl-1 pr-3 text-base text-gray-900 placeholder:text-gray-400  sm:text-sm/6 outline-none border-none focus:outline-none focus:border-none focus:ring-0 focus:shadow-none"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="mt-6">
                    <label className="font-medium">Company Website</label>

                    <div className="mt-2.5">
                      <div className="flex px-2 rounded-md bg-white outline outline-1 -outline-offset-1 outline-gray-300 has-[input:focus-within]:outline has-[input:focus-within]:outline-2 has-[input:focus-within]:-outline-offset-2 has-[input:focus-within]:outline-blue-600">
                        <input
                          type="text"
                          value={data.website_url}
                          placeholder="http://example.com"
                          onChange={(e) =>
                            handleData("website_url", e.target.value)
                          }
                          className="block min-w-0 grow py-2 pl-1 pr-3 text-base text-gray-900 placeholder:text-gray-400  sm:text-sm/6 outline-none border-none focus:outline-none focus:border-none focus:ring-0 focus:shadow-none"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-b border-gray-900/10 pb-12">
              <h2 className="text-base/7 font-semibold text-gray-900">
                Notifications
              </h2>
              <p className="mt-1 text-sm/6 text-gray-600">
                We'll always let you know about important changes, but you pick
                what else you want to hear about.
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
                        <p id="comments-description" className="text-gray-500">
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

        <button
          onClick={() => handleUpdateEmp(data)}
          className="px-10 py-3  mt-10 bg-blue-700 text-white rounded-lg hover:bg-green-600 transition"
        >
          Update profile
        </button>
      </form>
    </div>
  );
};

export default EmployerDetails;
