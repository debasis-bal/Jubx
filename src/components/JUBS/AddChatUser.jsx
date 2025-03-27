import React, { useEffect, useContext, useState } from "react";

import { Button, CloseButton, Dialog, Portal } from "@chakra-ui/react";

import { Send } from "lucide-react";
import { Provider } from "../ui/provider";
import jubsContext from "../../context/JUBSContext/JUBSContext";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const AddChatUserDialog = (props) => {
  const { sender, receiver, data } = props;
  const context = useContext(jubsContext);
  const { addChatUser } = context;

  const handleAddUser = async () => {
    try {
      if (sender && receiver) {
        await addChatUser({
          sender: sender,
          receiver: receiver,
        });
      } else {
        console.log("something is not right");
      }
    } catch (error) {
      // Perform operations based on rejected error
    }
  };

  return (
    <Provider>
      <Dialog.Root>
        <Dialog.Trigger asChild>{data}</Dialog.Trigger>
        <Portal>
          <ToastContainer position="top-right" />

          <Dialog.Backdrop />
          <Dialog.Positioner>
            <Dialog.Content>
              <Dialog.Header>
                <Dialog.Title className="text-gray-600 font-bold text-lg">
                  Add this user to your chat
                </Dialog.Title>
              </Dialog.Header>
              <Dialog.Body>
                <p>
                  Once added you can directly message them form your account's
                  chat feature. Very usefull when you want to share your
                  cv/resume or for a quick chat
                </p>
              </Dialog.Body>
              <Dialog.Footer>
                <Dialog.ActionTrigger asChild>
                  <Button
                    variant="outline"
                    className="text-gray-600 font-semibold"
                  >
                    Cancel
                  </Button>
                </Dialog.ActionTrigger>

                <Dialog.ActionTrigger asChild>
                  <Button
                    onClick={handleAddUser}
                    className="text-blue-600 font-semibold"
                  >
                    Start Chat
                  </Button>
                </Dialog.ActionTrigger>
              </Dialog.Footer>

              <Dialog.CloseTrigger asChild>
                <CloseButton size="sm" />
              </Dialog.CloseTrigger>
            </Dialog.Content>
          </Dialog.Positioner>
        </Portal>
      </Dialog.Root>
    </Provider>
  );
};
export default AddChatUserDialog;
