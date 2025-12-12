import React from "react";

const PaymentLoading: React.FC<{
    name?: string;
    upiId?: string; 
    amount?: number;
}> = ({ name, upiId, amount }) => {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-pink-400 to-indigo-500 overflow-hidden relative">
            {/* Glowing Background Animation */}
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-pink-300 via-indigo-400 to-purple-500 opacity-10 blur-3xl animate-pulse"></div>

            {/* Circular Loader */}
            <div className="relative w-40 h-40">
                <div className="absolute inset-0 rounded-full border-t-4 border-indigo-400 border-opacity-50 animate-spin"></div>
                <div className="absolute inset-0 rounded-full border-b-4 border-pink-400 border-opacity-50 animate-spin-reverse"></div>
                <div className="absolute inset-4 bg-gradient-to-br from-pink-500 to-indigo-400 rounded-full"></div>
            </div>

            {/* Loading Text */}
            <div className="mt-8 text-center text-white">
                <h1 className="text-3xl font-bold tracking-wide">Processing Payment...</h1>
                <p className="mt-2 text-base opacity-80">Your transaction is on its way. Please wait.</p>
            </div>

            {/* Transaction Details */}
            <div className="mt-6 text-center  bg-white bg-opacity-10 p-4 rounded-lg shadow-md">
                {amount && (
                    <p className="text-lg font-bold">
                        Amount: <span className="text-pink-300 font-bold">₹{amount.toFixed(2)}</span>
                    </p>
                )}
                {name && (
                    <p className="text-lg font-semibold">
                        Receiver: <span className="text-indigo-300">{name}</span>
                    </p>
                )}
                {upiId && (
                    <p className="text-lg font-semibold">
                        UPI ID: <span className="text-purple-300">{upiId}</span>
                    </p>
                )}
            </div>
        </div>
    );
};

export default PaymentLoading;