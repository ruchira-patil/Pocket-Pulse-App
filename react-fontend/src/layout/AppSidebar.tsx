import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router";

// Assume these icons are imported from an icon library
import {

  CalenderIcon,

  GridIcon,
  ExpenseIcon,
  WalletIcon,
  AIIcon
} from "../icons";
import { useSidebar } from "../context/SidebarContext";

type NavItem = {
  name: string;
  icon: React.ReactNode;
  path?: string;
  subItems?: { name: string; path: string; pro?: boolean; new?: boolean }[];
};

const navItems: NavItem[] = [
  {
    icon: <GridIcon fontSize={25} />,
    name: "Home",
    path: "/",

  },
  {
    icon: <WalletIcon fontSize={25} />,
    name: "Incomes",
    path: "/incomes",
  },
  {
    icon: <ExpenseIcon fontSize={25} />,
    name: "Expenses",
    path: "/expenses",
  },
  {
    icon: <CalenderIcon fontSize={25} />,
    name: "Goals",
    path: "/goals",
  },
  {
    name: "AI",
    icon: <AIIcon fontSize={25} />,
    path: "/ai-stats",

  },
];


const AppSidebar: React.FC = () => {
  const { isExpanded, isMobileOpen, isHovered, setIsHovered } = useSidebar();
  const location = useLocation();

  const [openSubmenu, setOpenSubmenu] = useState<{
    type: "main" | "others";
    index: number;
  } | null>(null);
  const [subMenuHeight, setSubMenuHeight] = useState<Record<string, number>>(
    {}
  );
  const subMenuRefs = useRef<Record<string, HTMLDivElement | null>>({});

  // const isActive = (path: string) => location.pathname === path;
  const isActive = useCallback(
    (path: string) => location.pathname === path,
    [location.pathname]
  );

  useEffect(() => {
    let submenuMatched = false;
    ["main", "others"].forEach((menuType) => {
      const items = navItems;
      items.forEach((nav, index) => {
        if (nav.subItems) {
          nav.subItems.forEach((subItem) => {
            if (isActive(subItem.path)) {
              setOpenSubmenu({
                type: menuType as "main" | "others",
                index,
              });
              submenuMatched = true;
            }
          });
        }
      });
    });

    if (!submenuMatched) {
      setOpenSubmenu(null);
    }
  }, [location, isActive]);

  useEffect(() => {
    if (openSubmenu !== null) {
      const key = `${openSubmenu.type}-${openSubmenu.index}`;
      if (subMenuRefs.current[key]) {
        setSubMenuHeight((prevHeights) => ({
          ...prevHeights,
          [key]: subMenuRefs.current[key]?.scrollHeight || 0,
        }));
      }
    }
  }, [openSubmenu]);

  const handleSubmenuToggle = (index: number, menuType: "main" | "others") => {
    setOpenSubmenu((prevOpenSubmenu) => {
      if (
        prevOpenSubmenu &&
        prevOpenSubmenu.type === menuType &&
        prevOpenSubmenu.index === index
      ) {
        return null;
      }
      return { type: menuType, index };
    });
  };

  const renderMenuItems = (items: NavItem[], menuType: "main" | "others") => (
    <ul className="flex flex-row lg:flex-col justify-between lg:justify-start  gap-2 lg:gap-10  z-999999 rounded-4xl lg:rounded-none lg:h-[100vh] w-full" style={{
      border: "1px solid #e5e7eb",
      padding: "10px 20px",
      alignItems: "center",
      background: window.innerWidth>1024 ?"transparent": "linear-gradient(to right, #2a31d8, #60B5FF)",
      // borderRadius: "50px",
    }}>
      {items.map((nav) => (
        <li key={nav.name} style={{
          width: "100%"
        }}>
          {
            nav.path &&
            <Link
              to={nav.path}
              className={` ${isActive(nav.path) ? "" : ""} flex-col lg:flex-row  gap-0 md:gap-2 `}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: window.innerWidth>1024 ?"start": "center",
                textDecoration: "none",
                color: isActive(nav.path) ? window.innerWidth>1024 ?"blue": "white" : "#120054",
              }}
            >
              <span
                className={` ${isActive(nav.path)
                  ? ""
                  : ""
                  }`}
              >
                {nav.icon}
              </span>

              <span className="menu-item-text text-[12px]" >{nav.name}</span>

            </Link>

          }
        </li>
      ))}
    </ul>
  );

  return (
    <>
      <section
        className={` fixed mt-2 flex flex-col lg:mt-0 bottom-2 px-2 left-0 bg-white dark:bg-gray-900 dark:border-gray-800 text-gray-900  transition-all duration-300 ease-in-out z-50 border-r border-gray-200 
        w-full 
        lg:translate-x-0 lg:hidden`}
        onMouseEnter={() => !isExpanded && setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >

        <nav className="mb-1">
          {renderMenuItems(navItems, "main")}
        </nav>
      </section>
      <section
        className={` mt-2  flex-col lg:mt-0 bottom-2 px-2 left-0 bg-white dark:bg-gray-900 dark:border-gray-800 text-gray-900  transition-all duration-300 ease-in-out z-50 border-r border-gray-200 
        w-[150px] h-[100vh]
        lg:translate-x-0 hidden lg:flex`}
        onMouseEnter={() => !isExpanded && setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <nav className="mb-1 w-full">
          {renderMenuItems(navItems, "main")}
        </nav>
      </section>
    </>

  );
};

export default AppSidebar;
