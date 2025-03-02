import { ChevronDownIcon } from "@heroicons/react/16/solid";
import React, { useState, useEffect, useContext } from "react";
import { Mail, UserRound } from "lucide-react";
import { BASE_URL, IMAGE_PATH } from "../../../constant";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { toast } from "react-toastify";
import adminContext from "../../../context/AdminContext/AdminContext";

import ImgCrop from "antd-img-crop";
import { InboxOutlined } from "@ant-design/icons";
import { message, Upload } from "antd";
const { Dragger } = Upload;
const PersonalInfo = () => {
  const [fileList, setFileList] = useState([]);
  const onChange = ({ fileList: newFileList }) => {
    setFileList(newFileList);
  };

  const props = {
    name: "file",
    multiple: true,
    action: "https://660d2bd96ddfa2943b33731c.mockapi.io/api/upload",
    onChange(info) {
      const { status } = info.file;
      console.log(status);
      if (status !== "uploading") {
        console.log(info.file, info.fileList);
      }
      if (status === "done") {
        message.success(`${info.file.name} file uploaded successfully.`);
      } else if (status === "error") {
        message.error(`${info.file.name} file upload failed.`);
      }
    },
    onDrop(e) {
      console.log("Dropped files", e.dataTransfer.files);
    },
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

  const context = useContext(adminContext);
  const { updateUser } = context;

  const [data, setData] = useState({
    name: "",
    phone: "",
    email: "",
    image: "",
    age: 0,
    gender: "",
    address: "",
    language: "",
    experience: 0,
  });

  const handleData = (key, value) => {
    setData((prevItem) => ({
      ...prevItem,
      [key]: value,
    }));
  };

  useEffect(() => {
    if (localStorage.getItem("token")) {
      const data = JSON.parse(localStorage.getItem("me"));
      // console.log(data);
      setData((prevData) => ({
        ...prevData,
        ...data,
      }));
      if (data.image !== "") {
        loadImage(data.image);
      }
    }
  }, []);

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
        console.log(imageUrl);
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

          toast.success("Profile picture updated");
          const jsonString = JSON.stringify(json.data[0]);
          localStorage.setItem("me", jsonString);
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

  const updateUserX = async () => {
    console.log("hiii")
    try {
      await updateUser({
        data: data,
      });
    } catch (error) {
      // Perform operations based on rejected error
    }
  };
  const handleSubmit = (event) => {
    event.preventDefault();
  };

  return (
    <div>
      <form
        onSubmit={handleSubmit}
        style={{
          // backgroundColor:"red",
          padding: "25px",
        }}
      >
        <div className="space-y-12">
          <div className="border-b border-gray-900/10 pb-12">
            <h2 className="text-base/7 font-semibold text-gray-900">Profile</h2>
            <p className="mt-1 text-sm/6 text-gray-600">
              This information will be displayed publicly so be careful what you
              share.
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
                      value={data.email}
                      onChange={(e) => handleData("email", e.target.value)}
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
                      action="https://660d2bd96ddfa2943b33731c.mockapi.io/api/upload"
                      listType="picture-card"
                      fileList={fileList}
                      onChange={onChange}
                      onPreview={onPreview}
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
                  Cover photo
                </label>
                <Dragger {...props}>
                  <p className="ant-upload-drag-icon">
                    <InboxOutlined />
                  </p>
                  <p className="ant-upload-text">
                    Click or drag file to this area to upload
                  </p>
                  <p className="ant-upload-hint">
                    Support for a single or bulk upload. Strictly prohibited
                    from uploading company data or other banned files.
                  </p>
                </Dragger>
              </div>
            </div>
          </div>

          <div className="border-b border-gray-900/10 pb-12">
            <h2 className="text-base/7 font-semibold text-gray-900">
              Personal Information
            </h2>
            <p className="mt-1 text-sm/6 text-gray-600">
              Use a permanent address where you can receive mail.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
              <div className="sm:col-span-3">
                <label
                  htmlFor="first-name"
                  className="block text-sm/6 font-medium text-gray-900"
                >
                  First name
                </label>

                <div className="mt-2">
                  <input
                    id="first-name"
                    name="first-name"
                    type="text"
                    value={data.name}
                    onChange={(e) => handleData("name", e.target.value)}
                    autoComplete="given-name"
                    className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-blue-600 sm:text-sm/6"
                  />
                </div>
              </div>

              <div className="sm:col-span-3">
                <label
                  htmlFor="last-name"
                  className="block text-sm/6 font-medium text-gray-900"
                >
                  Last name
                </label>
                <div className="mt-2">
                  <input
                    id="last-name"
                    name="last-name"
                    onChange={(e) => handleData("name", e.target.value)}
                    type="text"
                    autoComplete="family-name"
                    className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-blue-600 sm:text-sm/6"
                  />
                </div>
              </div>

              <div className="sm:col-span-4">
                <label
                  htmlFor="email"
                  className="block text-sm/6 font-medium text-gray-900"
                >
                  Email address
                </label>
                <div className="mt-2">
                  <input
                    id="email"
                    name="email"
                    value={data.email}
                    onChange={(e) => handleData("email", e.target.value)}
                    type="email"
                    autoComplete="email"
                    className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-blue-600 sm:text-sm/6"
                  />
                </div>
              </div>

              <div className="sm:col-span-3">
                <label
                  htmlFor="country"
                  className="block text-sm/6 font-medium text-gray-900"
                >
                  Country
                </label>
                <div className="mt-2 grid grid-cols-1">
                  <select
                    id="country"
                    name="country"
                    autoComplete="country-name"
                    className="col-start-1 row-start-1 w-full appearance-none rounded-md bg-white py-1.5 pl-3 pr-8 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-blue-600 sm:text-sm/6"
                  >
                    <option>United States</option>
                    <option>Canada</option>
                    <option>Mexico</option>
                  </select>
                  <ChevronDownIcon
                    aria-hidden="true"
                    className="pointer-events-none col-start-1 row-start-1 mr-2 size-5 self-center justify-self-end text-gray-500 sm:size-4"
                  />
                </div>
              </div>

              <div className="col-span-full">
                <label
                  htmlFor="street-address"
                  className="block text-sm/6 font-medium text-gray-900"
                >
                  Street address
                </label>
                <div className="mt-2">
                  <input
                    id="street-address"
                    name="street-address"
                    type="text"
                    value={data.address}
                    onChange={(e) => handleData("address", e.target.value)}
                    autoComplete="street-address"
                    className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-blue-600 sm:text-sm/6"
                  />
                </div>
              </div>

              <div className="sm:col-span-2 sm:col-start-1">
                <label
                  htmlFor="city"
                  className="block text-sm/6 font-medium text-gray-900"
                >
                  City
                </label>
                <div className="mt-2">
                  <input
                    id="city"
                    name="city"
                    type="text"
                    autoComplete="address-level2"
                    className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-blue-600 sm:text-sm/6"
                  />
                </div>
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="region"
                  className="block text-sm/6 font-medium text-gray-900"
                >
                  State / Province
                </label>
                <div className="mt-2">
                  <input
                    id="region"
                    name="region"
                    type="text"
                    autoComplete="address-level1"
                    className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-blue-600 sm:text-sm/6"
                  />
                </div>
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="postal-code"
                  className="block text-sm/6 font-medium text-gray-900"
                >
                  ZIP / Postal code
                </label>
                <div className="mt-2">
                  <input
                    id="postal-code"
                    name="postal-code"
                    type="text"
                    autoComplete="postal-code"
                    className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-blue-600 sm:text-sm/6"
                  />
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
                        Get notified when someones posts a comment on a posting.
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
                      <p id="candidates-description" className="text-gray-500">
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

        <div className="mt-6 flex items-center justify-end gap-x-6">
          {/* <button type="button" className="text-sm/6 font-semibold text-gray-900">
          Cancel
        </button> */}
          <button
            type="submit"
            onClick={() => updateUserX()}
            className="rounded-md bg-blue-600 px-6 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            Save
          </button>
        </div>
      </form>
    </div>
  );
};

export default PersonalInfo;
// import React, { useState, useEffect, useContext } from "react";

// import ImgCrop from "antd-img-crop";
// import { message, Upload } from "antd";
// import { Mail, UserRound } from "lucide-react";
// import { BASE_URL, IMAGE_PATH } from "../../../constant";
// import { ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import { toast } from "react-toastify";

// import userContext from "../../../context/AdminContext/AdminContext";
// import { Name } from "ajv";

// const PersonalInfo = () => {
//   const context = useContext(userContext);
//   const { UpdateUser } = context;

//   const [data, setData] = useState({
//     name: "",
//     phone: "",
//     email: "",
//     image: "",
//     age: 0,
//     gender: "",
//     address: "",
//     language: "",
//     experience: 0,
//   });

//   const handleData = (key, value) => {
//     setData((prevItem) => ({
//       ...prevItem,
//       [key]: value,
//     }));
//   };

//   useEffect(() => {
//     if (localStorage.getItem("token")) {
//       const data = JSON.parse(localStorage.getItem("me"));
      
//       setData((prevData) => ({
//         ...prevData,
//         ...data,
//       }));
//       if (data.image !== "") {
//         loadImage(data.image);
//       }
//     }  
//   }, []);

//   const [fileList, setFileList] = useState([]);

//   const onChange = ({ fileList: newFileList }) => {
//     setFileList(newFileList);
//     console.log(newFileList);
//   };
//   const loadImage = (imageUrl) => {
//     setFileList([
//       {
//         uid: "xxxxxxxx",
//         name: "Profileimage",
//         status: "done",
//         url: IMAGE_PATH + imageUrl, // URL from your backend
//       },
//     ]);
//   };

//   const onPreview = async (file) => {
//     let src = file.url;
//     if (!src) {
//       src = await new Promise((resolve) => {
//         const reader = new FileReader();
//         reader.readAsDataURL(file.originFileObj);
//         reader.onload = () => resolve(reader.result);
//       });
//     }
//     const image = new Image();
//     image.src = src;
//     const imgWindow = window.open(src);
//     imgWindow?.document.write(image.outerHTML);
//   };

//   const customUpload = async ({ file, onSuccess, onError }) => {
//     try {
//       const formData = new FormData();
//       formData.append("profile", file); // 'profile' is the key for the uploaded file
//       const response = await fetch(`${BASE_URL}/upload`, {
//         method: "POST",
//         body: formData,
//       });
//       if (response.status === 200) {
//         const json = await response.json();
//         const data = json.data;

//         const imageUrl = IMAGE_PATH + data.fieldname + "/" + data.filename;
//         console.log(imageUrl);
//         onSuccess();
//         // Add file URL to the fileList so it can be previewed
//         setFileList((prev) => [
//           ...prev,
//           {
//             uid: file.uid,
//             name: file.name,
//             status: "done",
//             url: imageUrl, // URL from your backend
//           },
//         ]);
//         const responsex = await fetch(`${BASE_URL}/users/update_image`, {
//           method: "PATCH",
//           body: JSON.stringify({
//             image: data.fieldname + "/" + data.filename,
//           }),
//           headers: {
//             "Content-Type": "application/json",
//             Accept: "application/json",
//             Authorization: `Bearer ${localStorage.getItem("token")}`,
//           },
//         });
//         if (responsex.status === 200) {
//           const json = await responsex.json();

//           toast.success("Profile picture updated");
//           const jsonString = JSON.stringify(json.data[0]);
//           localStorage.setItem("me", jsonString);
//         }
//       } else {
//         onError(new Error("Upload failed"));
//       }
//     } catch (error) {
//       onError(error);
//     }
//   };

//   const onDelete = (file) => {
//     setFileList((prevFileList) =>
//       prevFileList.filter((item) => item.uid !== file.uid)
//     );
//   };

//   const updateUserX = async () => {
//     console.log("hii")
//     // console.log(data)
//     try {
//       await UpdateUser({
       
//           name: data.name,
//           email: data.email,
//           phone: data.phone, 
//           image: data.image, 
//           address: data.address,
//           id: data.id, 
      
//       });
//       toast.success("User updated successfully");
//     } catch (error) {
//       toast.error("Couldn't update user, Try again later");
//       // Perform operations based on rejected error
//     }
//   };
//   const handleSubmit = (event) => {
//     event.preventDefault();
//   };
//   return (
//     <div className=" w-[85vw] lg:w-[83vw] p-6">
//       <ToastContainer position="top-center" />

//       <form onSubmit={handleSubmit}>
//         <div className="">
//           <div className="border-b border-gray-900/10 pb-12">
//             <h2 className="text-base/7 font-semibold text-gray-900">Profile</h2>
//             <p className="mt-1 text-sm/6 text-gray-600">
//               This information will be displayed publicly so be careful what you
//               share.
//             </p>

//             <div className="col-span-full">
//               <label
//                 htmlFor="photo"
//                 className="block text-sm/6 font-medium text-gray-900"
//               >
//                 Photo
//               </label>
//               <div className="mt-2 flex items-center gap-x-3">
//                 <ImgCrop rotationSlider>
//                   <Upload
//                     customRequest={customUpload}
//                     listType="picture-card"
//                     fileList={fileList}
//                     // onChange={onChange}
//                     onPreview={onPreview}
//                     maxCount={1}
//                     onRemove={onDelete}
//                   >
//                     {fileList.length < 1 && "+ Upload"}
//                   </Upload>
//                 </ImgCrop>
//               </div>
//             </div>
//           </div>

//           <div className="border-b border-gray-900/10 py-8">
//             <h2 className="text-base/7 font-semibold text-gray-900">
//               Personal Information
//             </h2>
//             <p className="mt-1 text-sm/6 text-gray-600">
//               Use a permanent address where you can receive mail.
//             </p>

//             <div className="grid xl:gap-6 grid-cols-1 md:grid-cols-2 xl:grid-cols-3 ">
//               <div className="mt-6">
//                 <label className="font-medium">Phone</label>

//                 <div className="mt-2.5">
//                   <div className="flex rounded-md bg-white outline outline-1 -outline-offset-1 outline-gray-300 has-[input:focus-within]:outline has-[input:focus-within]:outline-2 has-[input:focus-within]:-outline-offset-2 has-[input:focus-within]:outline-blue-600">
//                     <div className="flex justify-center items-center px-4">
//                       +91
//                     </div>
//                     <input
//                       id="phone-number"
//                       name="phone-number"
//                       type="text"
//                       readOnly
//                       value={data.phone}
//                       onChange={(e) => handleData("phone", e.target.value)}
//                       placeholder="123-456-7890"
//                       className="block min-w-0 grow py-2 pl-1 pr-3 text-base text-gray-900 placeholder:text-gray-400  sm:text-sm/6 outline-none border-none focus:outline-none focus:border-none focus:ring-0 focus:shadow-none"
//                     />
//                   </div>
//                 </div>
//               </div>

//               <div className="mt-6">
//                 <label className="font-medium">Name</label>

//                 <div className="mt-2.5">
//                   <div className="flex   rounded-md bg-white outline outline-1 -outline-offset-1 outline-gray-300 has-[input:focus-within]:outline has-[input:focus-within]:outline-2 has-[input:focus-within]:-outline-offset-2 has-[input:focus-within]:outline-blue-600">
//                     <div className="flex justify-center items-center px-2">
//                       <UserRound color="grey" />
//                     </div>
//                     <input
//                       type="text"
//                       required
//                       value={data.name}
//                       placeholder="your-name"
//                       onChange={(e) => handleData("name", e.target.value)}
//                       className="block min-w-0 grow py-2 pl-1 pr-3 text-base text-gray-900 placeholder:text-gray-400  sm:text-sm/6 outline-none border-none focus:outline-none focus:border-none focus:ring-0 focus:shadow-none"
//                     />
//                   </div>
//                 </div>
//               </div>

//               <div className="mt-6">
//                 <label className="font-medium">Email</label>

//                 <div className="mt-2.5">
//                   <div className="flex px-2 rounded-md bg-white outline outline-1 -outline-offset-1 outline-gray-300 has-[input:focus-within]:outline has-[input:focus-within]:outline-2 has-[input:focus-within]:-outline-offset-2 has-[input:focus-within]:outline-blue-600">
//                     <div className="flex justify-center items-center px-2">
//                       <Mail color="grey" />
//                     </div>
//                     <input
//                       type="email"
//                       required
//                       value={data.email}
//                       placeholder="your-name@company.com"
//                       onChange={(e) => handleData("email", e.target.value)}
//                       className="block min-w-0 grow py-2 pl-1 pr-3 text-base text-gray-900 placeholder:text-gray-400  sm:text-sm/6 outline-none border-none focus:outline-none focus:border-none focus:ring-0 focus:shadow-none"
//                     />
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//           <div className="border-b border-gray-900/10 py-8">
//             <h2 className="text-base/7 font-semibold text-gray-900">
//               Additional Information
//             </h2>
//             <p className="mt-1 text-sm/6 text-gray-600">
//               Update Gender, Experience, Address, Age, Languages.
//             </p>

//             <div className="grid xl:gap-6 grid-cols-1 md:grid-cols-2 xl:grid-cols-3 ">
//               <div className="mt-6">
//                 <label className="font-medium">Gender</label>

//                 <div className="mt-2.5">
//                   <div className="flex px-2 rounded-md bg-white outline outline-1 -outline-offset-1 outline-gray-300 has-[input:focus-within]:outline has-[input:focus-within]:outline-2 has-[input:focus-within]:-outline-offset-2 has-[input:focus-within]:outline-blue-600">
//                     <input
//                       name="male"
//                       value={data.gender}
//                       type="text"
//                       onChange={(e) => handleData("gender", e.target.value)}
//                       placeholder="male/female"
//                       className="block min-w-0 grow py-2 pl-1 pr-3 text-base text-gray-900 placeholder:text-gray-400  sm:text-sm/6 outline-none border-none focus:outline-none focus:border-none focus:ring-0 focus:shadow-none"
//                     />
//                   </div>
//                 </div>
//               </div>

//               <div className="mt-6">
//                 <label className="font-medium">Experience</label>

//                 <div className="mt-2.5">
//                   <div className="flex  px-2  rounded-md bg-white outline outline-1 -outline-offset-1 outline-gray-300 has-[input:focus-within]:outline has-[input:focus-within]:outline-2 has-[input:focus-within]:-outline-offset-2 has-[input:focus-within]:outline-blue-600">
//                     <input
//                       type="number"
//                       value={data.experience}
//                       placeholder="3 years"
//                       onChange={(e) => handleData("experience", e.target.value)}
//                       className="block min-w-0 grow py-2 pl-1 pr-3 text-base text-gray-900 placeholder:text-gray-400  sm:text-sm/6 outline-none border-none focus:outline-none focus:border-none focus:ring-0 focus:shadow-none"
//                     />
//                   </div>
//                 </div>
//               </div>

//               <div className="mt-6">
//                 <label className="font-medium">Address</label>

//                 <div className="mt-2.5">
//                   <div className="flex px-2 rounded-md bg-white outline outline-1 -outline-offset-1 outline-gray-300 has-[input:focus-within]:outline has-[input:focus-within]:outline-2 has-[input:focus-within]:-outline-offset-2 has-[input:focus-within]:outline-blue-600">
//                     <input
//                       type="text"
//                       value={data.address}
//                       placeholder="Bengalore, Karnataka, India"
//                       onChange={(e) => handleData("address", e.target.value)}
//                       className="block min-w-0 grow py-2 pl-1 pr-3 text-base text-gray-900 placeholder:text-gray-400  sm:text-sm/6 outline-none border-none focus:outline-none focus:border-none focus:ring-0 focus:shadow-none"
//                     />
//                   </div>
//                 </div>
//               </div>

//               <div className="mt-6">
//                 <label className="font-medium">Age</label>

//                 <div className="mt-2.5">
//                   <div className="flex px-2 rounded-md bg-white outline outline-1 -outline-offset-1 outline-gray-300 has-[input:focus-within]:outline has-[input:focus-within]:outline-2 has-[input:focus-within]:-outline-offset-2 has-[input:focus-within]:outline-blue-600">
//                     <input
//                       type="number"
//                       placeholder="35"
//                       value={data.age}
//                       onChange={(e) => handleData("age", e.target.value)}
//                       className="block min-w-0 grow py-2 pl-1 pr-3 text-base text-gray-900 placeholder:text-gray-400  sm:text-sm/6 outline-none border-none focus:outline-none focus:border-none focus:ring-0 focus:shadow-none"
//                     />
//                   </div>
//                 </div>
//               </div>

//               <div className="mt-6">
//                 <label className="font-medium">Language</label>

//                 <div className="mt-2.5">
//                   <div className="flex px-2 rounded-md bg-white outline outline-1 -outline-offset-1 outline-gray-300 has-[input:focus-within]:outline has-[input:focus-within]:outline-2 has-[input:focus-within]:-outline-offset-2 has-[input:focus-within]:outline-blue-600">
//                     <input
//                       type="text"
//                       value={data.language}
//                       placeholder="English, Hindi, Kannada"
//                       onChange={(e) => handleData("language", e.target.value)}
//                       className="block min-w-0 grow py-2 pl-1 pr-3 text-base text-gray-900 placeholder:text-gray-400  sm:text-sm/6 outline-none border-none focus:outline-none focus:border-none focus:ring-0 focus:shadow-none"
//                     />
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="mt-6 flex items-center justify-end gap-x-6">
//           <button
//             type="submit"
//             onClick={() => updateUserX()}
//             className="rounded-md bg-[#6082B6] px-6 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
//           >
//             Update profile
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default PersonalInfo;
