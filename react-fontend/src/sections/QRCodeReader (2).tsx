import React, { useState } from "react";
import QrReader from "react-web-qr-reader";

interface QRScannerProps {
  setUPIID: (upiId: string) => void; // Callback to update the UPI ID
  setName: (name: string) => void;  // Callback to update the Name
}

const QRScanner: React.FC<QRScannerProps> = ({ setUPIID, setName }) => {
  const [upiId, setLocalUPIID] = useState<string | null>(null);
  const [name, setLocalName] = useState<string | null>(null);
  const [isScanned, setIsScanned] = useState<boolean>(false);
  const delay = 300;
  const previewStyle = {
    height: 240,
    width: 320,
  };

  const handleScan = (response: any) => {
    if (response && response.data) {
      console.log("Scanned Data:", response.data);

      // Parse the QR code data
      const urlParams = new URLSearchParams(response.data.split("?")[1]);
      const parsedUPIID = urlParams.get("pa") || "Unknown UPI ID";
      const parsedName = urlParams.get("pn") || "Unknown Name";

      // Update state with parsed values
      setLocalUPIID(parsedUPIID);
      setLocalName(parsedName);
      setUPIID(parsedUPIID); // Pass the UPI ID to the parent component
      setName(parsedName);   // Pass the Name to the parent component
      setIsScanned(true);    // Trigger the animation
    }
  };

  const handleError = (error: any) => {
    console.error("QR Scanner Error:", error.message);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[90vh] ">
      <h1 className="text-3xl font-bold text-gray-800 mb-6 animate-fade-in">
        Scan QR Code
      </h1>

      <QrReader
        delay={delay}
        style={previewStyle}
        onError={handleError}
        onScan={handleScan}
        facingMode='environment'
      />
      <p className="mt-4 text-gray-600 text-sm text-center">
        Align the QR code within the frame to scan.
      </p>

      {upiId && name && (
        <div
          className={`mt-8 bg-white p-4 rounded-lg shadow-lg transition-opacity duration-500 ease-in-out ${
            isScanned ? "opacity-100" : "opacity-0"
          }`}
        >
          <h2 className="text-lg font-semibold text-gray-800 text-center">
            Scanned Details:
          </h2>
          <p className="text-green-600 text-xl font-bold mt-2 break-words">
            UPI ID: {upiId}
          </p>
          <p className="text-blue-600 text-xl font-bold mt-2 break-words">
            Name: {name}
          </p>
        </div>
      )}
    </div>
  );
};

export default QRScanner;