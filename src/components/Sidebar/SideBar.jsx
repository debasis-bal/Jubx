import SidebarLight from "./AdvancedSIdebar";
import SimpleBottomNavigation from "./Bottombar";

const SideBar = ({ children }) => {
  return (
    <>
      <div className="flex w-[100vw] flex-col lg:flex-row h-screen">
        {/* <SidebarDark className="hidden lg:block"/> */}

        <SidebarLight />
        <main className="w-full mb-16 lg:mb-0 overflow-y-auto overflow-x-auto h-screen">
          {children}
        </main>

        <SimpleBottomNavigation />
      </div>
    </>
  );
};

export default SideBar;
