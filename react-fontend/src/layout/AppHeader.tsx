import { useEffect, useRef } from "react";

import { Link } from "react-router";
import { useSidebar } from "../context/SidebarContext";
import UserDropdown from "../components/header/UserDropdown";

const AppHeader: React.FC = () => {

  const {  toggleSidebar, toggleMobileSidebar } = useSidebar();

  const handleToggle = () => {
    if (window.innerWidth >= 1024) {
      toggleSidebar();
    } else {
      toggleMobileSidebar();
    }
  };

  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key === "k") {
        event.preventDefault();
        inputRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <header className="sticky top-0 flex w-full bg-white border-gray-200 z-99 dark:border-gray-800 dark:bg-gray-900 lg:border-b">
      <div className="flex flex-row items-center justify-between grow lg:flex-row">
        <div className="flex items-center justify-between w-full gap-2 px-3 py-3 border-b border-gray-200 dark:border-gray-800 sm:gap-4 lg:justify-normal lg:border-b-0 lg:px-0 lg:py-4">
          <button
            className="items-center justify-start w-[200px] h-[70px] text-gray-500 border-gray-200 rounded-lg z-99999 dark:border-gray-800 lg:flex dark:text-gray-400 lg:h-11  lg:border"
            onClick={handleToggle}
            aria-label="Toggle Sidebar"
          >
            <img src="https://techforeverybody.s3.us-east-1.amazonaws.com/PocketPulse/logo-transparent-svg-single-line.svg" alt="" />
          </button>

          <Link to="/" className="lg:hidden">
          <img src="https://techforeverybody.s3.us-east-1.amazonaws.com/PocketPulse/logo-transparent-svg-single-line.svg" alt="" />
          </Link>

          
        </div>
        <div
          className={`flex items-center justify-between  gap-4 px-5 py-4 lg:flex  lg:justify-end lg:px-0 shadow-none`}
        >
          
          <UserDropdown />
        </div>
      </div>
    </header>
  );
};

export default AppHeader;
