"use client";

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
} from "../ui/drawer";
import {
  Avatar,
  Button,
  Card,
  CardBody,
  CardHeader,
  Typography,
} from "@material-tailwind/react";
import {
  useState,
  useEffect,
  useContext,
  useImperativeHandle,
  forwardRef,
} from "react";
import { Provider } from "../ui/provider";
import { Send, MapPin, House, BedDouble, Car } from "lucide-react";

import "react-toastify/dist/ReactToastify.css";

import jubsContext from "../../context/JUBSContext/JUBSContext";

 import { IMAGE_PATH } from "../../constant";

const DrawerInventory = forwardRef((props, ref) => {
  const context = useContext(jubsContext);
  const { user } = context;
  const [open, setOpen] = useState(false);
  const { icon, data } = props;

  const [isExpanded, setIsExpanded] = useState(false);

  useImperativeHandle(ref, () => ({
    openDrawer: () => setOpen(true),
    closeDrawer: () => setOpen(false),
  }));

  useEffect(() => {
    if (data !== null) {
      // const directLinks = extractDriveIdsAndFormat(data.drive_link);
      // console.log(directLinks);
      // getUserStatistics();
    } else {
    }

    // eslint-disable-next-line
  }, []);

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
            <DrawerHeader>
              <DrawerTitle className="font-bold text-lg">
                NAME: {user !== null ? user.name : ""}
              </DrawerTitle>
            </DrawerHeader>
            <DrawerBody>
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
                    <Typography
                      variant="small"
                      className="font-normal text-gray-600 mt-6"
                    >
                      {user.about}
                    </Typography>
                  </CardBody>
                </Card>
              </section>
            </DrawerBody>

            <DrawerFooter>
              <Button
                //  onClick={() => sendMessage(data)}
                className="text-white px-10 font-bold bg-[#6082B6]"
              >
                <Send />
                Send Message
              </Button>
            </DrawerFooter>
            <DrawerCloseTrigger />
          </DrawerContent>
        ) : null}
      </DrawerRoot>
    </Provider>
  );
});

export default DrawerInventory;
