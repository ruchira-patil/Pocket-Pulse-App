import React from "react";

interface PaymentSuccessProps {
  amount: number;
  upiId: string;
  name?: string;
}

const PaymentSuccess: React.FC<PaymentSuccessProps> = ({ amount, upiId, name }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-500 via-green-400 to-green-600 text-white">
      {/* Animated Success Icon */}
      <div className="relative w-32 h-32 mb-6 flex items-center justify-center rounded-full bg-gradient-to-r from-green-400 to-green-500 shadow-lg">
        <svg
          className="w-16 h-16 text-white animate-scale-up"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="M9 12l2 2 4-4" />
        </svg>
        <div className="absolute inset-0 w-36 h-36 rounded-full bg-green-500 bg-opacity-10 animate-ping"></div>
      </div>

      {/* Success Message */}
      <h1 className="text-4xl font-extrabold mb-4">Payment Successful!</h1>
      <p className="text-xl mb-6 text-center">
        <span className="font-semibold">₹{amount.toFixed(2)}</span> has been sent successfully to{" "}
        {name ? <span className="font-semibold">{name}</span> : <span className="font-semibold">{upiId}</span>}.
        <br />

      </p>

      {/* Decorative Elements */}
      <div className="flex space-x-4 mt-6">
        <div className="w-10 h-10 bg-white rounded-full shadow-lg animate-bounce"></div>
        <div className="w-8 h-8 bg-white rounded-full shadow-lg animate-bounce delay-200"></div>
        <div className="w-6 h-6 bg-white rounded-full shadow-lg animate-bounce delay-400"></div>
      </div>
    </div>
  );
};

export default PaymentSuccess;