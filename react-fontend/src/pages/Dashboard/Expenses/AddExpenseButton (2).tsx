import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    HiPlus, 
    HiX, 
    HiUpload, 
    HiCurrencyDollar,
    HiOutlineTag,
    HiOutlineCalendar
} from 'react-icons/hi';
import { ExpenseDataType } from '../../../types/expense';

type ExpenseCategory = 
    | "Food" 
    | "Transport" 
    | "Entertainment" 
    | "Utilities" 
    | "Luxury Expense" 
    | "Other" 
    | "Healthcare" 
    | "Clothing" 
    | "Education" 
    | "Housing" 
    | "Travel" 
    | "Dining Out" 
    | "Groceries" 
    | "Bills" 
    | "Subscriptions" 
    | "Miscellaneous";


interface AddExpenseProps {
    onAddExpense: (expense: Omit<ExpenseDataType, 'id' | 'createdAt'>) => void;
}

const categoryColors: Record<ExpenseCategory, string> = {
    Food: '#EF4444',
    Transport: '#3B82F6',
    Entertainment: '#EC4899',
    Utilities: '#10B981',
    'Luxury Expense': '#8B5CF6',
    Other: '#6B7280',
    Healthcare: '#06B6D4',
    Clothing: '#F59E0B',
    Education: '#8B5CF6',
    Housing: '#059669',
    Travel: '#7C3AED',
    'Dining Out': '#DC2626',
    Groceries: '#84CC16',
    Bills: '#2563EB',
    Subscriptions: '#9333EA',
    Miscellaneous: '#71717A'
};

const AddExpenseButton: React.FC<AddExpenseProps> = ({ onAddExpense }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        amount: '',
        expenseCategory: 'Food' as ExpenseCategory,
        image: '',
        date_ms: Date.now(),
    });
    const [imagePreview, setImagePreview] = useState<string | null>(null);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        onAddExpense({
            title: formData.title,
            description: formData.description,
            amount: Number(formData.amount),
            date_ms: formData.date_ms,
            category: 'Expense',
            userId: 1,
            expenseCategory: formData.expenseCategory,
            image: 'https://media.istockphoto.com/id/524892918/vector/smashed-piggy-bank.jpg?s=612x612&w=0&k=20&c=3DK94k8BdZxE8e1hkFUUyGfhrHWkF2_PDsSbZ3qsckE=',
        } as any);

        setFormData({
            title: '',
            description: '',
            amount: '',
            expenseCategory: 'Food',
            image: '',
            date_ms: Date.now(),
        });
        setImagePreview(null);
        setIsOpen(false);
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                const base64String = reader.result as string;
                setImagePreview(base64String);
                setFormData(prev => ({ ...prev, image: base64String }));
            };
            reader.readAsDataURL(file);
        }
    };

    const formatDateForInput = (timestamp: number) => {
        return new Date(timestamp).toISOString().split('T')[0];
    };

    return (
        <>
            {/* Floating Action Button */}
            <motion.button
                onClick={() => setIsOpen(true)}
                className="fixed bottom-20 right-8 w-16 h-16 bg-gradient-to-r from-red-600 to-pink-600 
                    rounded-full shadow-lg hover:shadow-xl flex items-center justify-center text-white
                    cursor-pointer z-50"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
            >
                <HiPlus className="w-8 h-8" />
            </motion.button>

            {/* Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
                        onClick={(e) => {
                            if (e.target === e.currentTarget) setIsOpen(false);
                        }}
                    >
                        {/* Form Card */}
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-6 relative max-h-[90vh] overflow-y-auto"
                        >
                            {/* Close Button */}
                            <button
                                onClick={() => setIsOpen(false)}
                                className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
                            >
                                <HiX className="w-6 h-6" />
                            </button>

                            <h2 className="text-2xl font-bold mb-6 bg-gradient-to-r from-red-600 to-pink-600 
                                bg-clip-text text-transparent">
                                Add New Expense
                            </h2>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                {/* Title Input */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Title
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.title}
                                        onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                                        className="w-full rounded-lg border-gray-300 shadow-sm focus:border-red-500 
                                            focus:ring-red-500 p-2"
                                        placeholder="Enter expense title"
                                    />
                                </div>

                                {/* Amount Input */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Amount
                                    </label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                            <HiCurrencyDollar className="text-gray-400" />
                                        </div>
                                        <input
                                            type="number"
                                            required
                                            value={formData.amount}
                                            onChange={(e) => setFormData(prev => ({ ...prev, amount: e.target.value }))}
                                            className="w-full pl-10 rounded-lg border-gray-300 shadow-sm 
                                                focus:border-red-500 focus:ring-red-500 p-2"
                                            placeholder="0.00"
                                            min="0"
                                            step="0.01"
                                        />
                                    </div>
                                </div>

                                {/* Date Input */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Date
                                    </label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                            <HiOutlineCalendar className="text-gray-400" />
                                        </div>
                                        <input
                                            type="date"
                                            required
                                            value={formatDateForInput(formData.date_ms)}
                                            onChange={(e) => setFormData(prev => ({ 
                                                ...prev, 
                                                date_ms: new Date(e.target.value).getTime() 
                                            }))}
                                            className="w-full pl-10 rounded-lg border-gray-300 shadow-sm 
                                                focus:border-red-500 focus:ring-red-500 p-2"
                                        />
                                    </div>
                                </div>

                                {/* Category Select */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Category
                                    </label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                            <HiOutlineTag className="text-gray-400" />
                                        </div>
                                        <select
                                            value={formData.expenseCategory}
                                            onChange={(e) => setFormData(prev => ({
                                                ...prev,
                                                expenseCategory: e.target.value as ExpenseCategory
                                            }))}
                                            className="w-full pl-10 rounded-lg border-gray-300 shadow-sm 
                                                focus:border-red-500 focus:ring-red-500 p-2"
                                        >
                                            {Object.keys(categoryColors).map((category) => (
                                                <option key={category} value={category}>
                                                    {category}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                {/* Description Textarea */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Description
                                    </label>
                                    <textarea
                                        value={formData.description}
                                        onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                                        className="w-full rounded-lg border-gray-300 shadow-sm focus:border-red-500 
                                            focus:ring-red-500 p-2"
                                        rows={3}
                                        placeholder="Enter expense description"
                                    />
                                </div>

                                {/* Image Upload */}
                                {/* <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Receipt/Image
                                    </label>
                                    <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 
                                        border-dashed rounded-lg">
                                        <div className="space-y-1 text-center">
                                            {imagePreview ? (
                                                <div className="relative">
                                                    <img
                                                        src={imagePreview}
                                                        alt="Preview"
                                                        className="mx-auto h-32 w-auto rounded-lg"
                                                    />
                                                    <button
                                                        type="button"
                                                        onClick={() => {
                                                            setImagePreview(null);
                                                            setFormData(prev => ({ ...prev, image: '' }));
                                                        }}
                                                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full 
                                                            p-1 hover:bg-red-600"
                                                    >
                                                        <HiX className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            ) : (
                                                <>
                                                    <HiUpload className="mx-auto h-12 w-12 text-gray-400" />
                                                    <div className="flex text-sm text-gray-600">
                                                        <label
                                                            htmlFor="file-upload"
                                                            className="relative cursor-pointer bg-white rounded-md font-medium 
                                                                text-red-600 hover:text-red-500 focus-within:outline-none"
                                                        >
                                                            <span>Upload a receipt</span>
                                                            <input
                                                                id="file-upload"
                                                                type="file"
                                                                className="sr-only"
                                                                accept="image/*"
                                                                onChange={handleImageChange}
                                                            />
                                                        </label>
                                                    </div>
                                                    <p className="text-xs text-gray-500">
                                                        PNG, JPG, GIF up to 10MB
                                                    </p>
                                                </>
                                            )}
                                        </div>
                                    </div>
                                </div> */}

                                {/* Submit Button */}
                                <motion.button
                                    type="submit"
                                    className="w-full bg-gradient-to-r from-red-600 to-pink-600 text-white py-3 
                                        rounded-lg font-semibold shadow-lg hover:shadow-xl transition-shadow"
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                >
                                    Add Expense
                                </motion.button>
                            </form>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default AddExpenseButton;