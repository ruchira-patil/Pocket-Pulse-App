import { SignInButton } from "@clerk/clerk-react";
import { useEffect } from "react";
import { sendDataToReactNative } from "../../layout/AppLayout";

export default function AuthLayout() {
    useEffect(() => {
      sendDataToReactNative('logoutSuccess');
    }
    , []);
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex flex-col justify-center items-center">
      <div className="mb-8">

        <img src="https://techforeverybody.s3.us-east-1.amazonaws.com/PocketPulse/logo-transparent-svg.svg" style={{
          width: "300px",
          height: "auto",
        }} alt="" />
      </div>
      <p style={{
        fontSize: "20px",
        fontWeight: "bold",
        color: "white",
        textAlign: "center",
        marginBottom: "20px",
      }}>
        <span className="text-2xl font-bold text-white">Welcome to Pocket Pulse!</span>
        <br />
        <span className="text-lg text-white text-center">Please sign in to continue.</span>
      </p>
      <div className="bg-white/10 backdrop-blur-md p-8 rounded-lg shadow-xl">

        <button
          className="px-8 py-3 bg-white text-purple-600 rounded-lg font-semibold 
                     transition-all duration-300 hover:bg-purple-600 hover:text-white 
                     hover:shadow-lg active:scale-95"
        >
          <SignInButton />
        </button>
      </div>
    </div>
  );
}
