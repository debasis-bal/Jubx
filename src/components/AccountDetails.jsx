import React, { useState, useEffect, useContext } from "react";

import ImgCrop from "antd-img-crop";
import { message, Upload } from "antd";
import { Mail, UserRound } from "lucide-react";
import { BASE_URL, IMAGE_PATH } from "../../constant";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { toast } from "react-toastify";

import userContext from "../../context/UsersContext/UsersContext";
import { Name } from "ajv";

const AccountDetails = () => {
  const context = useContext(userContext);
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
      console.log(data);
      setData((prevData) => ({
        ...prevData,
        ...data,
      }));
      if (data.image !== "") {
        loadImage(data.image);
      }
    }  
  }, []);

  const [fileList, setFileList] = useState([]);

  const onChange = ({ fileList: newFileList }) => {
    setFileList(newFileList);
    console.log(newFileList);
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
    console.log("hii")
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
    <div className=" w-[85vw] lg:w-[83vw] p-6">
      <ToastContainer position="top-center" />

      <form onSubmit={handleSubmit}>
        <div className="">
          <div className="border-b border-gray-900/10 pb-12">
            <h2 className="text-base/7 font-semibold text-gray-900">Profile</h2>
            <p className="mt-1 text-sm/6 text-gray-600">
              This information will be displayed publicly so be careful what you
              share.
            </p>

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
                <label className="font-medium">Name</label>

                <div className="mt-2.5">
                  <div className="flex   rounded-md bg-white outline outline-1 -outline-offset-1 outline-gray-300 has-[input:focus-within]:outline has-[input:focus-within]:outline-2 has-[input:focus-within]:-outline-offset-2 has-[input:focus-within]:outline-blue-600">
                    <div className="flex justify-center items-center px-2">
                      <UserRound color="grey" />
                    </div>
                    <input
                      type="text"
                      required
                      value={data.name}
                      placeholder="your-name"
                      onChange={(e) => handleData("name", e.target.value)}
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
                      required
                      value={data.email}
                      placeholder="your-name@company.com"
                      onChange={(e) => handleData("email", e.target.value)}
                      className="block min-w-0 grow py-2 pl-1 pr-3 text-base text-gray-900 placeholder:text-gray-400  sm:text-sm/6 outline-none border-none focus:outline-none focus:border-none focus:ring-0 focus:shadow-none"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="border-b border-gray-900/10 py-8">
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

              <div className="mt-6">
                <label className="font-medium">Experience</label>

                <div className="mt-2.5">
                  <div className="flex  px-2  rounded-md bg-white outline outline-1 -outline-offset-1 outline-gray-300 has-[input:focus-within]:outline has-[input:focus-within]:outline-2 has-[input:focus-within]:-outline-offset-2 has-[input:focus-within]:outline-blue-600">
                    <input
                      type="number"
                      value={data.experience}
                      placeholder="3 years"
                      onChange={(e) => handleData("experience", e.target.value)}
                      className="block min-w-0 grow py-2 pl-1 pr-3 text-base text-gray-900 placeholder:text-gray-400  sm:text-sm/6 outline-none border-none focus:outline-none focus:border-none focus:ring-0 focus:shadow-none"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <label className="font-medium">Address</label>

                <div className="mt-2.5">
                  <div className="flex px-2 rounded-md bg-white outline outline-1 -outline-offset-1 outline-gray-300 has-[input:focus-within]:outline has-[input:focus-within]:outline-2 has-[input:focus-within]:-outline-offset-2 has-[input:focus-within]:outline-blue-600">
                    <input
                      type="text"
                      value={data.address}
                      placeholder="Bengalore, Karnataka, India"
                      onChange={(e) => handleData("address", e.target.value)}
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

              <div className="mt-6">
                <label className="font-medium">Language</label>

                <div className="mt-2.5">
                  <div className="flex px-2 rounded-md bg-white outline outline-1 -outline-offset-1 outline-gray-300 has-[input:focus-within]:outline has-[input:focus-within]:outline-2 has-[input:focus-within]:-outline-offset-2 has-[input:focus-within]:outline-blue-600">
                    <input
                      type="text"
                      value={data.language}
                      placeholder="English, Hindi, Kannada"
                      onChange={(e) => handleData("language", e.target.value)}
                      className="block min-w-0 grow py-2 pl-1 pr-3 text-base text-gray-900 placeholder:text-gray-400  sm:text-sm/6 outline-none border-none focus:outline-none focus:border-none focus:ring-0 focus:shadow-none"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-end gap-x-6">
          <button
            type="submit"
            onClick={() => updateUserX()}
            className="rounded-md bg-[#6082B6] px-6 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            Update profile
          </button>
        </div>
      </form>
    </div>
  );
};

export default AccountDetails;
