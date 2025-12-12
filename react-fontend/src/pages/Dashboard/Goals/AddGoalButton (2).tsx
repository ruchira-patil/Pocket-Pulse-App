import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    HiPlus, 
    HiX, 
    HiUpload, 
    HiCurrencyDollar,
    HiOutlineCalendar,
    HiOutlineTag,
    HiOutlinePencil
} from 'react-icons/hi';
import { GoalDataType } from '../../../types/goal';

type GoalCategory = 
    | "Important" 
    | "Personal" 
    | "Emergency Fund" 
    | "Other" 
    | "Travel" 
    | "Health" 
    | "Education" 
    | "Retirement" 
    | "Home" 
    | "Family" 
    | "Charity" 
    | "Business";



interface CreateGoalButtonProps {
    onCreateGoal: (goal: Omit<GoalDataType, 'id' | 'createdAt'>) => void;
}

const categoryColors: Record<GoalCategory, string> = {
    Important: '#EF4444',
    Personal: '#3B82F6',
    'Emergency Fund': '#F59E0B',
    Other: '#6B7280',
    Travel: '#8B5CF6',
    Health: '#10B981',
    Education: '#EC4899',
    Retirement: '#6366F1',
    Home: '#14B8A6',
    Family: '#F97316',
    Charity: '#A855F7',
    Business: '#0EA5E9'
};

const CreateGoalButton: React.FC<CreateGoalButtonProps> = ({ onCreateGoal }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        amount: '',
        date_ms: new Date().toISOString().split('T')[0],
        goalCategory: 'Important' as GoalCategory,
        image: '',
    });
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [formErrors, setFormErrors] = useState<Record<string, string>>({});

    const validateForm = () => {
        const errors: Record<string, string> = {};
        
        if (!formData.title.trim()) {
            errors.title = 'Title is required';
        }
        
        if (!formData.amount || parseFloat(formData.amount) <= 0) {
            errors.amount = 'Valid amount is required';
        }
        
        if (!formData.date_ms) {
            errors.date_ms = 'Target date is required';
        } else {
            const selectedDate = new Date(formData.date_ms);
            const today = new Date();
            if (selectedDate < today) {
                errors.date_ms = 'Target date must be in the future';
            }
        }

        setFormErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        if (!validateForm()) {
            return;
        }

        const newGoal: Omit<GoalDataType, 'id' | 'createdAt'> = {
            title: formData.title,
            description: formData.description,
            amount: parseFloat(formData.amount),
            date_ms: new Date(formData.date_ms).getTime(),
            category: 'Goal',
            goalCategory: formData.goalCategory,
            userId: 1,
            image: 'https://cdn-icons-png.flaticon.com/512/5324/5324945.png',
            collectedAmounts: []
        } as any;

        onCreateGoal(newGoal);
        
        // Reset form
        setFormData({
            title: '',
            description: '',
            amount: '',
            date_ms: new Date().toISOString().split('T')[0],
            goalCategory: 'Important',
            image: '',
        });
        setImagePreview(null);
        setIsOpen(false);
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            if (file.size > 5 * 1024 * 1024) { // 5MB limit
                setFormErrors(prev => ({
                    ...prev,
                    image: 'Image size should be less than 5MB'
                }));
                return;
            }

            const reader = new FileReader();
            reader.onloadend = () => {
                const base64String = reader.result as string;
                setImagePreview(base64String);
                setFormData(prev => ({ ...prev, image: base64String }));
                setFormErrors(prev => ({ ...prev, image: '' }));
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <>
            {/* Floating Action Button */}
            <motion.button
                onClick={() => setIsOpen(true)}
                className="fixed bottom-20 right-8 w-16 h-16 bg-gradient-to-r from-indigo-600 to-purple-600 
                    rounded-full shadow-lg hover:shadow-xl flex items-center justify-center text-white
                    cursor-pointer z-50"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
            >
                <HiPlus className="w-8 h-8" />
            </motion.button>

            {/* Modal Overlay */}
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
                        {/* Modal Content */}
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-6 relative
                                max-h-[90vh] overflow-y-auto"
                            onClick={e => e.stopPropagation()}
                        >
                            {/* Close Button */}
                            <button
                                onClick={() => setIsOpen(false)}
                                className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
                            >
                                <HiX className="w-6 h-6" />
                            </button>

                            <h2 className="text-2xl font-bold mb-6 bg-gradient-to-r from-indigo-600 to-purple-600 
                                bg-clip-text text-transparent">
                                Create New Goal
                            </h2>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                {/* Title Input */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Title
                                    </label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center 
                                            pointer-events-none">
                                            <HiOutlinePencil className="text-gray-400" />
                                        </div>
                                        <input
                                            type="text"
                                            value={formData.title}
                                            onChange={(e) => setFormData(prev => ({
                                                ...prev,
                                                title: e.target.value
                                            }))}
                                            className={`w-full pl-10 rounded-lg border-gray-300 shadow-sm 
                                                focus:border-indigo-500 focus:ring-indigo-500 p-2
                                                ${formErrors.title ? 'border-red-500' : ''}`}
                                            placeholder="Enter goal title"
                                        />
                                    </div>
                                    {formErrors.title && (
                                        <p className="mt-1 text-sm text-red-500">{formErrors.title}</p>
                                    )}
                                </div>

                                {/* Amount Input */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Target Amount
                                    </label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center 
                                            pointer-events-none">
                                            <HiCurrencyDollar className="text-gray-400" />
                                        </div>
                                        <input
                                            type="number"
                                            value={formData.amount}
                                            onChange={(e) => setFormData(prev => ({
                                                ...prev,
                                                amount: e.target.value
                                            }))}
                                            className={`w-full pl-10 rounded-lg border-gray-300 shadow-sm 
                                                focus:border-indigo-500 focus:ring-indigo-500 p-2
                                                ${formErrors.amount ? 'border-red-500' : ''}`}
                                            placeholder="0.00"
                                            min="0"
                                            step="0.01"
                                        />
                                    </div>
                                    {formErrors.amount && (
                                        <p className="mt-1 text-sm text-red-500">{formErrors.amount}</p>
                                    )}
                                </div>

                                {/* Target Date Input */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Target Date
                                    </label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center 
                                            pointer-events-none">
                                            <HiOutlineCalendar className="text-gray-400" />
                                        </div>
                                        <input
                                            type="date"
                                            value={formData.date_ms}
                                            onChange={(e) => setFormData(prev => ({
                                                ...prev,
                                                date_ms: e.target.value
                                            }))}
                                            className={`w-full pl-10 rounded-lg border-gray-300 shadow-sm 
                                                focus:border-indigo-500 focus:ring-indigo-500 p-2
                                                ${formErrors.date_ms ? 'border-red-500' : ''}`}
                                        />
                                    </div>
                                    {formErrors.date_ms && (
                                        <p className="mt-1 text-sm text-red-500">{formErrors.date_ms}</p>
                                    )}
                                </div>

                                {/* Category Select */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Category
                                    </label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center 
                                            pointer-events-none">
                                            <HiOutlineTag className="text-gray-400" />
                                        </div>
                                        <select
                                            value={formData.goalCategory}
                                            onChange={(e) => setFormData(prev => ({
                                                ...prev,
                                                goalCategory: e.target.value as GoalCategory
                                            }))}
                                            className="w-full pl-10 rounded-lg border-gray-300 shadow-sm 
                                                focus:border-indigo-500 focus:ring-indigo-500 p-2"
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
                                        onChange={(e) => setFormData(prev => ({
                                            ...prev,
                                            description: e.target.value
                                        }))}
                                        className="w-full rounded-lg border-gray-300 shadow-sm 
                                            focus:border-indigo-500 focus:ring-indigo-500 p-2"
                                        rows={3}
                                        placeholder="Enter goal description"
                                    />
                                </div>

                                {/* Submit Button */}
                                <motion.button
                                    type="submit"
                                    className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 
                                        text-white py-3 rounded-lg font-semibold shadow-lg 
                                        hover:shadow-xl transition-shadow"
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                >
                                    Create Goal
                                </motion.button>
                            </form>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default CreateGoalButton;