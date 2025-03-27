"use client";
import React, {
  useState,
  useEffect,
  useContext,
  useImperativeHandle,
  forwardRef,
} from "react";
import { toast, ToastContainer } from "react-toastify";
import { Mail, UserRound } from "lucide-react";

import "react-toastify/dist/ReactToastify.css";
import {
  DrawerBackdrop,
  DrawerBody,
  DrawerCloseTrigger,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerRoot,
  DrawerTitle,
  DrawerTrigger,
} from "../../ui/drawer";

import {
  Avatar,
  Button,
  Card,
  CardBody,
  CardHeader,
  Typography,
} from "@material-tailwind/react";

import { Provider } from "../../ui/provider";
import { Send, MapPin, House, BedDouble, Car } from "lucide-react";

import "react-toastify/dist/ReactToastify.css";

import adminContext from "../../../context/AdminContext/AdminContext";

import { IMAGE_PATH } from "../../../constant";

const PublicProfileDrawer = forwardRef((props, ref) => {
  const context = useContext(adminContext);
  const { user } = context;
  const [open, setOpen] = useState(false);
  const { icon } = props;
  const [isExpanded2, setIsExpanded2] = useState(false);

  const [isExpanded, setIsExpanded] = useState(false);

  useImperativeHandle(ref, () => ({
    openDrawer: () => setOpen(true),
    closeDrawer: () => setOpen(false),
  }));

  useEffect(() => {}, []);
  const handleAddUser = async () => {
    try {
    
    } catch (error) {
      // Perform operations based on rejected error
    }
  };
  return (
    <Provider>
      <DrawerRoot
        open={open}
        onOpenChange={(e) => setOpen(e.open)}
        key="full"
        size="full"
        color="transparent"
      >
        <DrawerBackdrop />
        <DrawerTrigger asChild>
          <Button variant="outline" size="md">
            {icon}
          </Button>
        </DrawerTrigger>
        {user ? (
          <DrawerContent className="lg:p-6">
            {/* <DrawerHeader>
              <DrawerTitle className="font-bold text-lg">
                NAME: {user !== null ? user.name : ""}
              </DrawerTitle>
            </DrawerHeader> */}
            <DrawerBody>
              <div className="max-w-7xl mx-auto my-10 p-6">
                <ToastContainer position="top-right" />

                <section className="container mx-auto px-8 py-10">
                  <Card
                    shadow={false}
                    className="border border-gray-300 rounded-2xl"
                  >
                    <CardHeader shadow={false} className="h-60 !rounded-lg">
                      {user.bg_banner ? (
                        <img
                          src={
                            IMAGE_PATH +
                            user.bg_banner.fieldname +
                            "/" +
                            user.bg_banner.filename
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
                          {user.image !== "" ? (
                            <Avatar
                              src={IMAGE_PATH + user.image}
                              alt="avatar"
                              variant="rounded"
                            />
                          ) : null}
                          <div>
                            <Typography color="blue-gray" variant="h6">
                              {user.name}
                            </Typography>
                            <Typography
                              variant="small"
                              className="font-normal text-gray-600"
                            >
                              {user.email}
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

                      <p className="whitespace-pre-line font-normal text-gray-600 mt-6">
                        {user.about}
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
                        This information will be publicly visible. Please ensure
                        that you share only what you're comfortable with.
                      </p>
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
                                value={user.phone}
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
                                value={user.email}
                                placeholder="your-name@company.com"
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
                                value={user.name}
                                placeholder="your-name"
                                readOnly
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
                                value={user.last_name}
                                placeholder="your-name"
                                readOnly
                                className="block min-w-0 grow py-2 pl-1 pr-3 text-base text-gray-900 placeholder:text-gray-400  sm:text-sm/6 outline-none border-none focus:outline-none focus:border-none focus:ring-0 focus:shadow-none"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="mt-6">
                          <label className="font-medium">
                            {" "}
                            Language known:-
                          </label>

                          <div className="flex flex-wrap text-xs text-blue-600 gap-2 mt-2">
                            {user.languages?.languages.length > 0 && (
                              <div className="w-full rounded-lg">
                                <div className="flex flex-wrap text-xs text-blue-600 mt-1 gap-2">
                                  {user.languages?.languages.map(
                                    (itemx, index) => (
                                      <span
                                        key={index}
                                        className="bg-blue-100 text-gray-900 px-3 py-1 rounded-full"
                                      >
                                        {itemx}
                                      </span>
                                    )
                                  )}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="mt-6">
                          <label className="font-medium">Skills:-</label>

                          <div className="flex flex-wrap text-xs text-blue-600 gap-2 mt-2">
                            {user.skills?.skills.length > 0 && (
                              <div className="w-full rounded-lg">
                                <div className="flex flex-wrap text-xs text-blue-600 mt-1 gap-2">
                                  {user.skills?.skills.map((itemx, index) => (
                                    <span
                                      key={index}
                                      className="bg-blue-100 text-gray-900 px-3 py-1 rounded-full"
                                    >
                                      {itemx}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            )}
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
                                  value={user.gender}
                                  type="text"
                                  readOnly
                                  placeholder="male/female"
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
                                  value={user.address}
                                  placeholder="Bengalore, Karnataka, India"
                                  readOnly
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
                                  value={user.age}
                                  readOnly
                                  className="block min-w-0 grow py-2 pl-1 pr-3 text-base text-gray-900 placeholder:text-gray-400  sm:text-sm/6 outline-none border-none focus:outline-none focus:border-none focus:ring-0 focus:shadow-none"
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="  border-gray-900/10 py-8">
                        <h2 className="text-base/7 font-semibold text-gray-900">
                          Company Information
                        </h2>
                        <p className="mt-1 text-sm/6 text-gray-600">
                          Update your profile on current organisation or past
                          organisation.
                        </p>

                        <div className="grid xl:gap-6 grid-cols-1 md:grid-cols-2 xl:grid-cols-3 ">
                          <div className="mt-6">
                            <label className="font-medium">Company Name</label>

                            <div className="mt-2.5">
                              <div className="flex px-2 rounded-md bg-white outline outline-1 -outline-offset-1 outline-gray-300 has-[input:focus-within]:outline has-[input:focus-within]:outline-2 has-[input:focus-within]:-outline-offset-2 has-[input:focus-within]:outline-blue-600">
                                <input
                                  name="company"
                                  value={user.company}
                                  type="text"
                                  readOnly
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
                                  value={user.position}
                                  placeholder="HR Head"
                                  readOnly
                                  className="block min-w-0 grow py-2 pl-1 pr-3 text-base text-gray-900 placeholder:text-gray-400  sm:text-sm/6 outline-none border-none focus:outline-none focus:border-none focus:ring-0 focus:shadow-none"
                                />
                              </div>
                            </div>
                          </div>

                          <div className="mt-6">
                            <label className="font-medium">
                              Experience(in years)
                            </label>

                            <div className="mt-2.5">
                              <div className="flex px-2 rounded-md bg-white outline outline-1 -outline-offset-1 outline-gray-300 has-[input:focus-within]:outline has-[input:focus-within]:outline-2 has-[input:focus-within]:-outline-offset-2 has-[input:focus-within]:outline-blue-600">
                                <input
                                  type="number"
                                  placeholder="10 years"
                                  value={user.total_exp}
                                  readOnly
                                  className="block min-w-0 grow py-2 pl-1 pr-3 text-base text-gray-900 placeholder:text-gray-400  sm:text-sm/6 outline-none border-none focus:outline-none focus:border-none focus:ring-0 focus:shadow-none"
                                />
                              </div>
                            </div>
                          </div>
                          <div className="mt-6">
                            <label className="font-medium">
                              Service Charge
                            </label>

                            <div className="mt-2.5">
                              <div className="flex px-2 rounded-md bg-white outline outline-1 -outline-offset-1 outline-gray-300 has-[input:focus-within]:outline has-[input:focus-within]:outline-2 has-[input:focus-within]:-outline-offset-2 has-[input:focus-within]:outline-blue-600">
                                <input
                                  type="number"
                                  placeholder="10,000/interview"
                                  value={user.service_charge}
                                  readOnly
                                  className="block min-w-0 grow py-2 pl-1 pr-3 text-base text-gray-900 placeholder:text-gray-400  sm:text-sm/6 outline-none border-none focus:outline-none focus:border-none focus:ring-0 focus:shadow-none"
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </DrawerBody>

            <DrawerFooter>
              <Button
                  onClick={() => handleAddUser()}
                className="text-white flex gap-2 flex-row justify-center items-center px-10 font-bold bg-[#6082B6]"
              >
                <Send />
                {JSON.parse(localStorage.getItem("me")).is_manager === 0
                  ? "Request for interview"
                  : "Request for outsourcing"}
              </Button>
            </DrawerFooter>
            <DrawerCloseTrigger />
          </DrawerContent>
        ) : null}
      </DrawerRoot>
    </Provider>
  );
});

export default PublicProfileDrawer;
