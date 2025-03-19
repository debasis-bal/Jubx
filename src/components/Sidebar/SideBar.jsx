import AdvancedSidebarCandidate from "./AdvancedSidebarCandidate";
import AdvancedSidebarEmployer from "./AdvancedSidebarEmployer";
import AdvancedSidebarInterviewer from "./AdvancedSidebarInterviewer";
import SimpleBottomNavigation from "./Bottombar";

const SideBar = ({ children }) => {
  return (
    <>
      <div className="flex w-[100vw] flex-col lg:flex-row h-screen">
        {/* <SidebarDark className="hidden lg:block"/> */}
        <div>
          {(() => {
            const me = JSON.parse(localStorage.getItem("me")) || {}; // Ensure parsing doesn't fail
            if (me.is_manager === 0) {
              return <AdvancedSidebarCandidate />;
            } else if (me.is_manager === 1) {
              return <AdvancedSidebarEmployer />;
            } else if (me.is_manager === 2) {
              return <AdvancedSidebarInterviewer />;
            } else {
              return <label></label>;
            }
          })()}
        </div>

        <main className="w-full mb-16 lg:mb-0 overflow-y-auto overflow-x-auto h-screen">
          {children}
        </main>
        <SimpleBottomNavigation />
      </div>
    </>
  );
};

export default SideBar;
