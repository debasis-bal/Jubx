import React from "react";

import { useNavigate } from "react-router-dom";

import { ChatBubbleLeftEllipsisIcon } from "@heroicons/react/24/solid";

import {
  ChevronDownIcon,
  ArrowLeftStartOnRectangleIcon,
} from "@heroicons/react/24/outline";

import {
  FileCheck2,
  UserRound,
  LaptopMinimalCheck,
  Wallet,
  MessageCircle,
  Bell,
  LayoutDashboard,
  BriefcaseBusiness,
} from "lucide-react";

// import Logo from "../../assets/images/only-n-white.png";

import { IMAGE_PATH } from "../../constant";

import {
  List,
  Card,
  Alert,
  Avatar,
  ListItem,
  Accordion,
  Typography,
  AccordionBody,
  ListItemPrefix,
  AccordionHeader,
} from "@material-tailwind/react";

function AdvancedSidebarEmployer() {
  const [open, setOpen] = React.useState(0);
  const [openAlert, setOpenAlert] = React.useState(true);

  const handleOpen = (value) => {
    setOpen(open === value ? 0 : value);
  };
  let navigate = useNavigate();

  const handleClick = (path) => {
    // Add your click event logic here
    // getAvailableFilters();

    navigate(path);
  };

  // { title: "My Plan", path: "/user/my-plan-employer" },
  // { title: "My Applications", path: "/user/my-applications" },
  // { title: "My Chat", path: "/user/my-chat" },
  // { title: "My Notifications", path: "/user/my-notifications" },
  const LIST_ITEM_STYLES =
    "select-none hover:bg-gray-100 focus:bg-gray-100 active:bg-gray-100 hover:text-gray-900 focus:text-gray-900 active:text-gray-900 data-[selected=true]:text-gray-900";

  return (
    <Card className="hidden lg:block h-[calc(100vh-2rem)] w-full max-w-[20rem] mx-auto p-6 shadow-md">
      {/* <div className="mb-2 flex items-center gap-4 p-4">
        <img
          src="https://www.material-tailwind.com/logos/mt-logo.png"
          alt="brand"
          className="h-9 w-9"
        />
        <Typography color="blue-gray" className="text-lg font-bold">
          Material Tailwind
        </Typography>
      </div> */}
      <hr className="my-2 border-gray-200" />
      <List>
        <Accordion open={open === 1}>
          <ListItem
            selected={open === 1}
            data-selected={open === 1}
            onClick={() => handleOpen(1)}
            className="p-3 select-none hover:bg-gray-100 focus:bg-gray-100 active:bg-gray-100 hover:text-gray-900 focus:text-gray-900 active:text-gray-900 data-[selected=true]:text-gray-900"
          >
            <ListItemPrefix>
              {JSON.parse(localStorage.getItem("me")).image !== "" ? (
                <Avatar
                  size="sm"
                  src={
                    IMAGE_PATH + JSON.parse(localStorage.getItem("me")).image
                  }
                />
              ) : null}
            </ListItemPrefix>
            <Typography className="mr-auto font-bold uppercase text-inherit">
              {JSON.parse(localStorage.getItem("me")).name !== ""
                ? JSON.parse(localStorage.getItem("me")).name
                : "Update Profile"}
            </Typography>
            <ChevronDownIcon
              strokeWidth={3}
              className={`ml-auto h-4 w-4 text-gray-500 transition-transform ${
                open === 1 ? "rotate-180" : ""
              }`}
            />
          </ListItem>
          <AccordionBody className="py-1">
            <List className="p-0">
              <ListItem
                onClick={() => handleClick("/user/my-account")}
                className={`px-16 ${LIST_ITEM_STYLES}`}
              >
                My Profile
              </ListItem>
            </List>
          </AccordionBody>
        </Accordion>
        <hr className="my-2 border-gray-200" />
        <Accordion open={open === 2}>
          <ListItem
            selected={open === 2}
            data-selected={open === 2}
            onClick={() => handleOpen(2)}
            className="px-3 py-[9px] select-none hover:bg-gray-100 focus:bg-gray-100 active:bg-gray-100 hover:text-gray-900 focus:text-gray-900 active:text-gray-900 data-[selected=true]:text-gray-900"
          >
            <ListItemPrefix>
              <LayoutDashboard className="h-5 w-5" />
            </ListItemPrefix>
            <Typography className="mr-auto font-normal text-inherit">
              Dashboard
            </Typography>
            <ChevronDownIcon
              strokeWidth={3}
              className={`ml-auto h-4 w-4 text-gray-500 transition-transform ${
                open === 2 ? "rotate-180" : ""
              }`}
            />
          </ListItem>
          <AccordionBody className="py-1">
            <List className="p-0">
              <ListItem className={`px-12 ${LIST_ITEM_STYLES}`}>
                Analytics
              </ListItem>
            </List>
          </AccordionBody>
        </Accordion>
        <ListItem
          className={LIST_ITEM_STYLES}
          onClick={() => handleClick("/user/my-account")}
        >
          <ListItemPrefix>
            <UserRound className="h-5 w-5" />
          </ListItemPrefix>
          My Account
        </ListItem>

        <ListItem
          className={LIST_ITEM_STYLES}
          onClick={() => handleClick("/user/my-jobs")}
        >
          <ListItemPrefix>
            <BriefcaseBusiness className="h-5 w-5" />
          </ListItemPrefix>
          My Jobs
        </ListItem>
        <ListItem
          onClick={() => handleClick("/user/my-applications")}
          className={LIST_ITEM_STYLES}
        >
          <ListItemPrefix>
            <FileCheck2 className="h-5 w-5" />
          </ListItemPrefix>
          My Applications
        </ListItem>
        <ListItem
          onClick={() => handleClick("/user/my-plan-employer")}
          className={LIST_ITEM_STYLES}
        >
          <ListItemPrefix>
            <Wallet className="h-5 w-5" />
          </ListItemPrefix>
          My Plan
        </ListItem>
        <ListItem
          onClick={() => handleClick("/user/my-interviewers")}
          className={LIST_ITEM_STYLES}
        >
          <ListItemPrefix>
            <LaptopMinimalCheck className="h-5 w-5" />
          </ListItemPrefix>
          All Interviewers
        </ListItem>
        <ListItem
          onClick={() => handleClick("/user/my-chat")}
          className={LIST_ITEM_STYLES}
        >
          <ListItemPrefix>
            <MessageCircle className="h-5 w-5" />
          </ListItemPrefix>
          My Chat{" "}
        </ListItem>
        <ListItem
          onClick={() => handleClick("/user/my-notifications")}
          className={LIST_ITEM_STYLES}
        >
          <ListItemPrefix>
            <Bell className="h-5 w-5" />
          </ListItemPrefix>
          My Notification
        </ListItem>
      </List>
      <hr className="my-2 border-gray-200" />
      <List>
        <ListItem
          onClick={() => handleClick("/help-center")}
          className={LIST_ITEM_STYLES}
        >
          <ListItemPrefix>
            <ChatBubbleLeftEllipsisIcon className="h-5 w-5" />
          </ListItemPrefix>
          Help & Support
        </ListItem>
        <ListItem
          className={LIST_ITEM_STYLES}
          onClick={() => handleClick("/logout")}
        >
          <ListItemPrefix>
            <ArrowLeftStartOnRectangleIcon
              strokeWidth={2.5}
              className="h-5 w-5"
            />
          </ListItemPrefix>
          Sign Out
        </ListItem>
      </List>
      <Alert open={openAlert} className="mt-auto" color="green" variant="ghost">
        <Typography variant="small" color="green" className="mb-1 font-bold">
          New Version Available
        </Typography>
        <Typography variant="small" color="green" className="font-normal">
          Update your app and enjoy the new features and improvements.
        </Typography>
        <div className="mt-4 flex gap-4">
          <Typography
            as="a"
            href="#"
            variant="small"
            color="green"
            className="font-normal"
            onClick={() => setOpenAlert(false)}
          >
            Dismiss
          </Typography>
          <Typography
            as="a"
            href="#"
            variant="small"
            color="green"
            className="font-medium"
          >
            Upgrade Now
          </Typography>
        </div>
      </Alert>
      <Typography
        variant="small"
        className="mt-5 font-medium text-gray-500 flex justify-center"
      >
        mt v2.1.2
      </Typography>
    </Card>
  );
}

export default AdvancedSidebarEmployer;
