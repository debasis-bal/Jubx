import React from "react";

import { useNavigate } from "react-router-dom";

import {
  TicketIcon,
  UserGroupIcon,
  ChatBubbleLeftEllipsisIcon,
} from "@heroicons/react/24/solid";

import {
  ChevronDownIcon,
  ArrowLeftStartOnRectangleIcon,
} from "@heroicons/react/24/outline";

import {
  LaptopMinimalCheck,
  UserRound,
  Heart,
  Wallet,
  MessageCircle,
  Bell,
  LayoutDashboard,
  FileCheck2,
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

import {
  Square2StackIcon,
  RectangleGroupIcon,
} from "@heroicons/react/24/solid";

// const SidebarDark = () => {
//   const [open, setOpen] = React.useState(0);
//   const [openAlert, setOpenAlert] = React.useState(true);
//   let navigate = useNavigate();

//   const handleClick = (path) => {
//     // Add your click event logic here
//     // getAvailableFilters();

//     navigate(path);
//   };

//   const handleOpen = (value) => {
//     setOpen(open === value ? 0 : value);
//   };

//   const LIST_ITEM_STYLES =
//     "text-gray-500 hover:text-white focus:text-white active:text-white hover:bg-opacity-20 focus:bg-opacity-20 active:bg-opacity-20";

//   return (
//     <Card
//       color="gray"
//       className=" hidden lg:block h-screen rounded-none  w-full max-w-[250px] xl:max-w-[300px] border-0  p-6 shadow-md"
//     >
//       <div className="mb-2 flex items-center gap-4 p-4">
//         <img src={Logo} alt="brand" className="h-6 w-6" />
//         <Typography className="text-lg font-bold text-gray-300">
//           Realtor Network
//         </Typography>
//       </div>
//       <hr className="my-2 border-gray-800" />
//       <List>
//         <Accordion open={open === 1}>
//           <ListItem
//             selected={open === 1}
//             data-selected={open === 1}
//             onClick={() => handleOpen(1)}
//             className="p-3 hover:bg-opacity-20 text-gray-500 select-none focus:bg-opacity-20 active:bg-opacity-20 data-[selected=true]:bg-gray-50/20 hover:text-white focus:text-white active:text-white data-[selected=true]:text-white"
//           >
//             <ListItemPrefix>
//               {JSON.parse(localStorage.getItem("me")).image !== "" ? (
//                 <Avatar
//                   size="sm"
//                   src={
//                     IMAGE_PATH + JSON.parse(localStorage.getItem("me")).image
//                   }
//                 />
//               ) : null}
//             </ListItemPrefix>
//             <Typography className="mr-auto font-normal text-inherit">
//               {JSON.parse(localStorage.getItem("me")).name !== ""
//                 ? JSON.parse(localStorage.getItem("me")).name
//                 : "Update Profile"}
//             </Typography>
//             <ChevronDownIcon
//               strokeWidth={3}
//               className={`ml-auto text-gray-500 h-4 w-4 transition-transform ${
//                 open === 1 ? "rotate-180" : ""
//               }`}
//             />
//           </ListItem>
//           <AccordionBody className="py-1">
//             <List className="p-0">
//               <ListItem
//                 className={`px-16 ${LIST_ITEM_STYLES}`}
//                 onClick={() => handleClick("/user/my-account")}
//               >
//                 My Profile
//               </ListItem>
//               {/* <ListItem className={`px-16 ${LIST_ITEM_STYLES}`}>
//              Settings
//            </ListItem> */}
//             </List>
//           </AccordionBody>
//         </Accordion>
//         <hr className="my-2 border-gray-800" />

//         <ListItem className={LIST_ITEM_STYLES} onClick={() => handleClick("/")}>
//           <ListItemPrefix>
//             <LayoutDashboard className="h-5 w-5" />
//           </ListItemPrefix>
//           Dashboard
//         </ListItem>
//         <ListItem
//           className={LIST_ITEM_STYLES}
//           onClick={() => handleClick("/all-enquiries")}
//         >
//           <ListItemPrefix>
//             <TicketIcon className="h-5 w-5" />
//           </ListItemPrefix>
//           My Enquiries
//         </ListItem>
//         <ListItem
//           className={LIST_ITEM_STYLES}
//           onClick={() => handleClick("/all-realtors")}
//         >
//           <ListItemPrefix>
//             <UserGroupIcon className="h-5 w-5" />
//           </ListItemPrefix>
//           All Realtors
//         </ListItem>
//         <ListItem
//           className={LIST_ITEM_STYLES}
//           onClick={() => handleClick("/all-inventories")}
//         >
//           <ListItemPrefix>
//             <Building2 className="h-5 w-5" />
//           </ListItemPrefix>
//           All Inventories
//         </ListItem>

//         <ListItem
//           className={LIST_ITEM_STYLES}
//           onClick={() => handleClick("/all-requirements")}
//         >
//           <ListItemPrefix>
//             <PencilRuler className="h-5 w-5" />
//           </ListItemPrefix>
//           All Requirements
//         </ListItem>
//       </List>
//       <hr className="my-2 border-gray-800" />
//       <List>
//         <ListItem className={LIST_ITEM_STYLES}>
//           <ListItemPrefix>
//             <ChatBubbleLeftEllipsisIcon className="h-5 w-5" />
//           </ListItemPrefix>
//           Help & Support
//         </ListItem>
//         <ListItem
//           className={LIST_ITEM_STYLES}
//           onClick={() => handleClick("/all-admins")}
//         >
//           <ListItemPrefix>
//             <ArrowLeftStartOnRectangleIcon
//               strokeWidth={2.5}
//               className="h-5 w-5"
//             />
//           </ListItemPrefix>
//           All Admins
//         </ListItem>
//         <ListItem
//           className={LIST_ITEM_STYLES}
//           onClick={() => handleClick("/logout")}
//         >
//           <ListItemPrefix>
//             <ArrowLeftStartOnRectangleIcon
//               strokeWidth={2.5}
//               className="h-5 w-5"
//             />
//           </ListItemPrefix>
//           Sign Out
//         </ListItem>
//       </List>
//       <Alert open={openAlert} className="mt-auto bg-gray-800" variant="ghost">
//         <Typography variant="small" color="white" className="mb-1 font-bold">
//           New Version Available
//         </Typography>
//         <Typography variant="small" color="white" className="font-normal">
//           Update your app and enjoy the new features and improvements.
//         </Typography>
//         <div className="mt-4 flex gap-4">
//           <Typography
//             as="a"
//             variant="small"
//             color="white"
//             className="font-normal"
//             onClick={() => setOpenAlert(false)}
//           >
//             Dismiss
//           </Typography>
//           <Typography
//             as="a"
//             variant="small"
//             color="white"
//             className="font-medium"
//           >
//             Upgrade Now
//           </Typography>
//         </div>
//       </Alert>
//       <Typography
//         variant="small"
//         className="mt-5 font-medium text-gray-400 flex justify-center"
//       >
//         mt v2.1.2
//       </Typography>
//     </Card>
//   );
// };

// export default SidebarDark;

function AdvancedSidebarCandidate() {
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

  // { title: "My Account", path: "/user/my-account" },
  // { title: "My Bookmarks", path: "/user/my-bookmarks" },
  // { title: "My Plan", path: "/user/my-plan" },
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
          onClick={() => handleClick("/user/my-account")}
          className={LIST_ITEM_STYLES}
        >
          <ListItemPrefix>
            <UserRound className="h-5 w-5" />
          </ListItemPrefix>
          My Account
        </ListItem>
        <ListItem
          onClick={() => handleClick("/user/my-bookmarks")}
          className={LIST_ITEM_STYLES}
        >
          <ListItemPrefix>
            <Heart className="h-5 w-5" />
          </ListItemPrefix>
          My Bookmarks
        </ListItem>
        <ListItem
          onClick={() => handleClick("/user/my-plan")}
          className={LIST_ITEM_STYLES}
        >
          <ListItemPrefix>
            <Wallet className="h-5 w-5" />
          </ListItemPrefix>
          My Plan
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
          My Chat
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

export default AdvancedSidebarCandidate;
