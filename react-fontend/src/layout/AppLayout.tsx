import { SidebarProvider } from "../context/SidebarContext";
import { Outlet } from "react-router";
import AppHeader from "./AppHeader";
import Backdrop from "./Backdrop";
import AppSidebar from "./AppSidebar";
import { SignedIn, SignedOut } from "@clerk/clerk-react";
import AuthLayout from "../pages/AuthPages/AuthPageLayout";
import { useEffect } from "react";

export async  function sendDataToReactNative(message: string) {
  try {
    await (window as any).ReactNativeWebView.postMessage(message);
  } catch (error) {
    console.error("Error sending data to React Native:", error);
  }
}

const LayoutContent: React.FC = () => {
  useEffect(() => {
    sendDataToReactNative('loginSuccess');
  }
  , []);
  return (
    <div className="min-h-screen md:flex">
      <div>
        <AppSidebar />
        <Backdrop />
      </div>
      <div
        className={`flex-1 transition-all duration-300 ease-in-out ml-0 mb-[60px] `}
      >
        <AppHeader />
        <div className="p-4 mx-auto max-w-(--breakpoint-2xl) md:p-6">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

const AppLayout: React.FC = () => {
  return (
    <SidebarProvider>
      
      <SignedOut>
        <AuthLayout />
      </SignedOut>
      <SignedIn>
        <LayoutContent />
      </SignedIn>
    </SidebarProvider>
  );
};

export default AppLayout;
