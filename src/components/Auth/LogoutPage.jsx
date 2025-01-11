import { useNavigate } from "react-router-dom";
import { useAuth } from "../../provider/AuthProvider";
import React, { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";

const LogoutPage = () => {
  const { setToken } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    setToken();

    localStorage.removeItem("me");

    navigate("/", { replace: true });
  };

  // const [open, setOpen] = useState(true);

  // const handleClickOpen = () => {
  //   setOpen(true);
  // };

  const handleClose = () => {
   // setOpen(false);
   setIsOpen(false); // Close the dialog after OTP verification

    navigate(-1);
  };

  // const handleLogouts = () => {
  //   // Perform logout action here
  //   setOpen(false);
  // };

  // setTimeout(() => {
  //   handleLogout();
  // }, 3* 1000);
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div>
      <Dialog.Root
        open={isOpen}
        onOpenChange={setIsOpen}
      >
        {/* <Dialog.Trigger className="w-32 py-2 ml-2 shadow-sm rounded-md bg-indigo-600 text-white mt-4 flex items-center justify-center">
          Click me
        </Dialog.Trigger> */}
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 w-full h-full bg-black opacity-40" />
          <Dialog.Content className="fixed top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] px-4 w-full max-w-lg">
            <div className="bg-white rounded-md shadow-lg px-4 py-6 sm:flex">
              <div className="flex items-center justify-center flex-none w-12 h-12 mx-auto bg-red-100 rounded-full">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5 text-red-600"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div className="mt-2 text-center sm:ml-4 sm:text-left">
                <Dialog.Title className="text-lg font-medium text-gray-800">
                  {" "}
                  Do you want to Logout!
                </Dialog.Title>
                <Dialog.Description className="mt-2 text-sm leading-relaxed text-gray-500">
                  Are you sure you want to log out? Any unsaved changes may be
                  lost, but you can log back in anytime to continue.
                </Dialog.Description>
                <div className="items-center gap-2 mt-3 text-sm sm:flex">
                  <Dialog.Close asChild>
                    <button
                      onClick={handleLogout}
                      className="w-full mt-2 p-2.5 flex-1 text-white bg-red-600 rounded-md ring-offset-2 ring-red-600 focus:ring-2"
                    >
                      Logout
                    </button>
                  </Dialog.Close>
                  <Dialog.Close asChild>
                    <button
                      onClick={handleClose}
                      aria-label="Close"
                      className="w-full mt-2 p-2.5 flex-1 text-gray-800 rounded-md border ring-offset-2 ring-indigo-600 focus:ring-2"
                    >
                      Cancel
                    </button>
                  </Dialog.Close>
                </div>
              </div>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
};

export default LogoutPage;


 