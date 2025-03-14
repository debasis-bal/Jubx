import * as React from "react";
import Box from "@mui/material/Box";
import BottomNavigation from "@mui/material/BottomNavigation";
import BottomNavigationAction from "@mui/material/BottomNavigationAction";
import { useNavigate } from "react-router-dom";

import {
  TicketIcon,
  UserGroupIcon,
 } from "@heroicons/react/24/solid";

import { PencilRuler, Building2,LayoutDashboard  } from "lucide-react";
 
const SimpleBottomNavigation = () => {
  const [value, setValue] = React.useState(0);
  let navigate = useNavigate();

  const routes=["/","/all-enquiries","/all-inventories","/all-realtors","/all-requirements"];

  const handleClick = (path) => {
    navigate(routes[path]);
  };

  return (
    <div className="block lg:hidden bg-white fixed bottom-0 right-0 left-0 px-4">
      <Box sx={{ width: "full" }}>
        <BottomNavigation
          showLabels
          value={value}
          onChange={(event, newValue) => {
            setValue(newValue);
            handleClick(newValue);

          }}
         
        >
          <BottomNavigationAction
            label="Dash..."
            icon={<LayoutDashboard  className="h-5 w-5" />}
          />
          <BottomNavigationAction
            label="Enquiry"
            
            icon={<TicketIcon className="h-5 w-5" />}
          />
          <BottomNavigationAction
            label="Inventory"
            icon={<Building2 className="h-5 w-5" />}
          />
          <BottomNavigationAction
            label="Realtors"
            icon={<UserGroupIcon className="h-5 w-5" />}
          />
          <BottomNavigationAction
            label="Requir..."
            icon={<PencilRuler className="h-5 w-50" />}
          />
        </BottomNavigation>
      </Box>
    </div>
  );
};

export default SimpleBottomNavigation;
