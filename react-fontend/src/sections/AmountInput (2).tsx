import React, { useState } from "react";
import { ExpenseCategory } from "../types/expense";

interface AmountInputProps {
    onPay: (amount: number, comment: string) => void; // Callback when the pay button is clicked
    changeAmount?: (amount: number) => void; // Callback to update the amount dynamically
    name?: string; // Optional name prop for the component
    upiId?: string; // Optional UPI ID prop for the component
    setCategory: (category: string) => void
}
const categories: ExpenseCategory[] = [
    "Food",
    "Transport",
    "Entertainment",
    "Utilities",
    "Luxury Expense",
    "Other",
    "Healthcare",
    "Clothing",
    "Education",
    "Housing",
    "Travel",
    "Dining Out",
    "Groceries",
    "Bills",
    "Subscriptions",
    "Miscellaneous",
  ];

const AmountInput: React.FC<AmountInputProps> = ({ onPay, changeAmount, name, upiId, setCategory }) => {
    const [amount, setAmount] = useState<number | "">("");
    const [comment, setComment] = useState<string>("");
    const [category, setLocalCategory] = useState<string>("");
    const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value === "" ? "" : Number(e.target.value);
        setAmount(value);

        // Notify the parent component about the amount change
        if (changeAmount) {
            changeAmount(
                value === "" ? 0 : value // Pass 0 if the input is empty
            );
        }
    };

    const handlePayClick = () => {
        if (amount === "" || amount <= 0) {
            alert("Please enter a valid amount.");
            return;
        }
        onPay(Number(amount), comment);
    };
    const handleChange = (selected: string) => {
        setLocalCategory(prev => (prev === selected ? "other" : selected));
        setCategory(selected)
    };
    return (
        <div className="flex flex-col min-h-screen bg-white">
            {/* Main Content: Center Amount Input */}
            <div className="flex flex-col items-center justify-center flex-grow px-4">
                <p className="text-gray-800 text-sm">Paying to</p>
                {
                    name && (
                        <h1 className="text-xl font-bold mb-2 text-center">{name}</h1>
                    )}
                <p className="text-gray-900 font-semibold">{upiId}</p>               {/* Amount Input Section */}
                <div className="w-full max-w-md p-6 rounded-lg ">
                    {/* Amount Input */}
                    <label className="block text-gray-700 font-bold text-lg mb-2 text-center">
                        Enter Amount
                    </label>
                    <input
                        type="number"
                        value={amount}
                        onChange={handleAmountChange}
                        placeholder="Enter amount (e.g., 500)"
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
                    />
                    <div className="p-4">
                        <h2 className="text-sm font-semibold mb-4">Select Expense Category</h2>
                        <div className="grid grid-cols-2 gap-3">
                            {categories.map((cat) => (
                                <label key={cat} className="flex items-center space-x-2 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={category === cat}
                                        onChange={() => handleChange(cat)}
                                        className="form-checkbox h-5 w-5 text-blue-600"
                                    />
                                    <span className="text-gray-700">{cat}</span>
                                </label>
                            ))}
                        </div>
                        <div className="mt-4 text-sm text-gray-600">
                            Selected: <span className="font-medium">{category || "None"}</span>
                        </div>
                    </div>
                    <textarea
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        placeholder="Add a comment (Optional) (e.g., For groceries)"
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
                        rows={3}
                    ></textarea>
                </div>
            </div>

            {/* Pay Button: Fixed at Bottom */}
            <div className="w-full bg-white p-4 fixed bottom-0 left-0 border-t shadow-md">
                <button
                    onClick={handlePayClick}
                    className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition text-lg font-semibold"
                >
                    Pay
                </button>
            </div>
        </div>
    );
};

export default AmountInput;