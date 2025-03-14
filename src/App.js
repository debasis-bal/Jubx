import React from "react";
import AuthProvider from "./provider/AuthProvider";
import Routesx from "./routes/routes";
import AdminState from "./provider/AdminProvider";
import MessageState from "./provider/MessageProvider";

import AssetState from "./provider/AssetProvider";
import JubsState from "./provider/JUBSProvider";
// import GalleryState from "./provider/GalleryProvider";

const App = () => {
  return (
    <AuthProvider>
      <AdminState>
        <JubsState>
          <MessageState>
            {/* <GalleryState> */}
            <Routesx />
            {/* </GalleryState> */}
          </MessageState>
        </JubsState>
      </AdminState>
    </AuthProvider>
  );
};

export default App;
