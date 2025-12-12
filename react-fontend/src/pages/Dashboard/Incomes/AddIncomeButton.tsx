import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiPlus, HiX, HiUpload, HiCurrencyRupee } from 'react-icons/hi';
import { IncomeCategoryType, IncomeDataType} from '../../../types/income';

interface AddIncomeProps {
    onAddIncome: (income: Omit<IncomeDataType, 'id' | 'createdAt'>) => void;
}

const AddIncomeButton: React.FC<AddIncomeProps> = ({ onAddIncome }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        amount: '',
        incomeCategory: 'Salary' as IncomeCategoryType,
        image: '',
    });
    const [imagePreview, setImagePreview] = useState<string | null>(null);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const timestamp = Date.now();
        
        onAddIncome({
            
            title: formData.title,
            description: formData.description,
            amount: Number(formData.amount),
            date_ms: timestamp,
            category: 'Income',
            userId: 1,
            incomeCategory: formData.incomeCategory,
            image: "https://cdni.iconscout.com/illustration/premium/thumb/girl-saving-money-in-piggy-bank-illustration-download-svg-png-gif-file-formats--capital-currency-people-illustrations-4319294.png",
        } as any);

        setFormData({
            title: '',
            description: '',
            amount: '',
            incomeCategory: 'Salary',
            image: '',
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

    return (
        <>
            {/* Floating Action Button */}
            <motion.button
                onClick={() => setIsOpen(true)}
                className="fixed bottom-20 right-8 w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 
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
                            className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-6 relative"
                        >
                            {/* Close Button */}
                            <button
                                onClick={() => setIsOpen(false)}
                                className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
                            >
                                <HiX className="w-6 h-6" />
                            </button>

                            <h2 className="text-2xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 
                                bg-clip-text text-transparent">
                                Add New Income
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
                                        className="w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 
                                            focus:ring-blue-500 p-2"
                                        placeholder="Enter title"
                                    />
                                </div>

                                {/* Amount Input */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Amount
                                    </label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                            <HiCurrencyRupee className="text-gray-400" />
                                        </div>
                                        <input
                                            type="number"
                                            required
                                            value={formData.amount}
                                            onChange={(e) => setFormData(prev => ({ ...prev, amount: e.target.value }))}
                                            className="w-full pl-10 rounded-lg border-gray-300 shadow-sm 
                                                focus:border-blue-500 focus:ring-blue-500 p-2"
                                            placeholder="0.00"
                                            min="0"
                                            step="0.01"
                                        />
                                    </div>
                                </div>

                                {/* Category Select */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Category
                                    </label>
                                    <select
                                        value={formData.incomeCategory}
                                        onChange={(e) => setFormData(prev => ({
                                            ...prev,
                                            incomeCategory: e.target.value as IncomeCategoryType
                                        }))}
                                        className="w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 
                                            focus:ring-blue-500 p-2"
                                    >
                                        <option value="Salary">Salary</option>
                                        <option value="Investment">Investment</option>
                                        <option value="Savings">Savings</option>
                                        <option value="Gift">Gift</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>

                                {/* Description Textarea */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Description
                                    </label>
                                    <textarea
                                        value={formData.description}
                                        onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                                        className="w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 
                                            focus:ring-blue-500 p-2"
                                        rows={3}
                                        placeholder="Enter description"
                                    />
                                </div>


                                {/* Submit Button */}
                                <motion.button
                                    type="submit"
                                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 
                                        rounded-lg font-semibold shadow-lg hover:shadow-xl transition-shadow"
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                >
                                    Add Income
                                </motion.button>
                            </form>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default AddIncomeButton;