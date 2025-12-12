import React, { useState } from "react";

interface BhimPayInterfaceProps {
  amount: number;
  upiId: string;
  name?: string; 
  onPay?: () => void; 
}

const BhimPayInterface: React.FC<BhimPayInterfaceProps> = ({ amount, upiId, name, onPay }) => {
  const [pin, setPin] = useState<string[]>(["", "", "", "", "", ""]);
  const [isPinVisible, setIsPinVisible] = useState(false);

  const handleKeyPress = (value: string) => {
    const nextPin = [...pin];
    const emptyIndex = nextPin.findIndex((p) => p === "");
    if (emptyIndex !== -1) {
      nextPin[emptyIndex] = value;
      setPin(nextPin);
    }
  };

  const handleBackspace = () => {
    const nextPin = [...pin];
    const lastFilledIndex = nextPin.map((p, idx) => (p !== "" ? idx : -1)).filter((i) => i !== -1).pop() ?? -1;
    if (lastFilledIndex !== -1) {
      nextPin[lastFilledIndex] = "";
      setPin(nextPin);
    }
  };

  const handleSubmit = () => {
    if (pin.every((digit) => digit !== "")) {
      const pinValue = pin.join("");
      console.log("UPI PIN submitted:", pinValue);
      if (onPay) {
        onPay();
      }
    } else {
      alert("Please enter a valid 6-digit UPI PIN.");
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-100">
      {/* Header */}
      <div className=" w-full py-4 px-4 flex items-center justify-between text-white">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Axis_Bank_logo.svg/2560px-Axis_Bank_logo.svg.png"
          alt="Axis Bank Logo"
          className="w-16"
        />
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/UPI-Logo-vector.svg/2560px-UPI-Logo-vector.svg.png"
          alt="UPI Logo"
          className="w-16"
        />
      </div>

      {/* Payment Details */}
      <div className="flex flex-col items-center justify-center bg-white py-6 shadow-md rounded-b-xl">
        <p className="text-gray-800 text-sm">Paying to</p>
        {
          name && (
            <h1 className="text-xl font-bold mb-2 text-center">{name}</h1>
          )}
        <p className="text-gray-900 font-semibold">{upiId}</p>
        <p className="mt-2 text-green-600 text-lg font-bold">₹{amount.toFixed(2)}</p>
      </div>

      {/* UPI PIN Entry */}
      <div className="flex flex-col items-center mt-8">
        <p className="text-gray-700 text-lg mb-4">ENTER UPI PIN</p>
        <div className="flex space-x-4 mb-4">
          {pin.map((digit, index) => (
            <div
              key={index}
              className="w-8 h-8 border-b-2 text-center text-xl font-bold"
            >
              {isPinVisible ? digit : digit ? "●" : ""}
            </div>
          ))}
        </div>
        <button
          onClick={() => setIsPinVisible(!isPinVisible)}
          className="text-blue-600 font-semibold text-sm"
        >
          {isPinVisible ? "HIDE" : "SHOW"}
        </button>
      </div>

      {/* Numeric Keypad */}
      <div className="grid grid-cols-4 gap-4 p-4 bg-gray-100 mt-auto">
        {["1", "2", "3", "-", "4", "5", "6", "__", "7", "8", "9", "X", ",", "0", ".", "✔"].map(
          (key, index) => (
            <button
              key={index}
              onClick={() =>
                key === "✔"
                  ? handleSubmit()
                  : key === "X"
                    ? handleBackspace()
                    : handleKeyPress(key)
              }
              className={`flex items-center justify-center w-full h-14 rounded-full text-xl font-semibold ${key === "✔"
                ? "bg-blue-500 text-white"
                : key === "X"
                  ? "bg-red-500 text-white"
                  : "bg-white text-gray-800 border"
                } shadow-sm`}
            >
              {key}
            </button>
          )
        )}
      </div>
    </div>
  );
};

export default BhimPayInterface;