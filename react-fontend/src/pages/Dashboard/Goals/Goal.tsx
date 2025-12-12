import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import {
    HiOutlineFlag,
    HiOutlineCalendar,
    HiOutlineTag,
    HiOutlineChartPie,
    HiOutlineTrendingUp,
    HiOutlineUser,
    HiOutlineClock,
    HiOutlineAdjustments,
    HiCash,
    HiCheck,
    HiPlus,
    HiX
} from 'react-icons/hi';
import { GoalDataType } from '../../../types/goal';

// Types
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



// Category Colors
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

// Collection Modal Component
interface CollectionModalProps {
    isOpen: boolean;
    onClose: () => void;
    onAdd: (amount: number) => void;
    goalTitle: string;
}

const CollectionModal: React.FC<CollectionModalProps> = ({
    isOpen,
    onClose,
    onAdd,
    goalTitle
}) => {
    const [amount, setAmount] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const numAmount = parseFloat(amount);
        if (numAmount > 0) {
            onAdd(numAmount);
            setAmount('');
            onClose();
        }
    };

    if (!isOpen) return null;

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={onClose}
        >
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6"
                onClick={e => e.stopPropagation()}
            >
                <h2 className="text-2xl font-bold mb-6 bg-gradient-to-r from-indigo-600 to-purple-600 
                    bg-clip-text text-transparent">
                    Add Collection to {goalTitle}
                </h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Amount
                        </label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <HiCash className="text-gray-400" />
                            </div>
                            <input
                                type="number"
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                                className="w-full pl-10 rounded-lg border-gray-300 shadow-sm 
                                    focus:border-indigo-500 focus:ring-indigo-500 p-2"
                                placeholder="0.00"
                                min="0.01"
                                step="0.01"
                                required
                            />
                        </div>
                    </div>

                    <div className="flex gap-4">
                        <motion.button
                            type="button"
                            onClick={onClose}
                            className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg
                                hover:bg-gray-200 transition-colors"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            Cancel
                        </motion.button>
                        <motion.button
                            type="submit"
                            className="flex-1 px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600
                                text-white rounded-lg shadow-lg hover:shadow-xl transition-shadow"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            Add Collection
                        </motion.button>
                    </div>
                </form>
            </motion.div>
        </motion.div>
    );
};

// Mobile Detection Hook
const useIsMobile = () => {
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 768);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    return isMobile;
};

// Goal Card Component
interface GoalCardProps {
    goal: GoalDataType;
    onAddCollection: (goalId: string, amount: number) => void;
    onDeleteCollection: (goalId: string, collectionIndex: number) => void;
    deleteGoal: (goal: GoalDataType) => void;
}

const GoalCard: React.FC<GoalCardProps> = ({ goal, onAddCollection, onDeleteCollection, deleteGoal }) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const [isHovered, setIsHovered] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState<number | null>(null);

    const totalCollected = goal.collectedAmounts.reduce((sum, item) => sum + item.amount, 0);
    const progressPercentage = Math.min((totalCollected / goal.amount) * 100, 100);
    const remainingAmount = Math.max(goal.amount - totalCollected, 0);

    const formatDate = (timestamp: number) => {
        return new Date(timestamp).toISOString().split('T')[0];
    };

    return (
        <>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                whileHover={{ y: -5 }}
                onHoverStart={() => setIsHovered(true)}
                onHoverEnd={() => setIsHovered(false)}
                className="relative bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300
                    border-t-4"
                style={{ borderColor: categoryColors[goal.goalCategory as GoalCategory] }}
            >
                <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                className={`absolute -bottom-4 left-4 px-6 py-2 rounded-full  bg-gradient-to-r 
                                    text-white font-bold shadow-lg z-10`}
                            >
                                <div className="flex items-center gap-2 cursor-pointer" onClick={() => deleteGoal(goal)}>
                                    <img src="https://cdn-icons-png.flaticon.com/512/8997/8997755.png" style={{
                                        width: '20px',
                                        height: '20px',
                                        borderRadius: '50%',
                                        objectFit: 'cover',
                                        filter: 'invert(1)'
                                    }} alt="" />
                
                                </div>
                            </motion.div>
                <div className="p-6">
                    {/* Header */}
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <h3 className="text-xl font-bold text-gray-800">{goal.title}</h3>
                            <div className="flex items-center gap-2 mt-1">
                                <HiOutlineTag
                                    className="w-4 h-4"
                                    style={{ color: categoryColors[goal.goalCategory as GoalCategory] }}
                                />
                                <span className="text-sm font-medium"
                                    style={{ color: categoryColors[goal.goalCategory as GoalCategory] }}>
                                    {goal.goalCategory}
                                </span>
                            </div>
                        </div>
                        <div className="flex flex-col items-end">
                            <span className="text-2xl font-bold text-gray-800">
                                ₹{goal.amount.toLocaleString()}
                            </span>
                            <span className="text-sm text-gray-500">target amount</span>
                        </div>
                    </div>

                    {/* Progress Section */}
                    <div className="mb-4">
                        <div className="flex justify-between items-center mb-1">
                            <span className="text-sm font-medium text-gray-600">Progress</span>
                            <span className="text-sm font-bold text-gray-800">
                                {Math.round(progressPercentage)}%
                            </span>
                        </div>
                        <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${progressPercentage}%` }}
                                transition={{ duration: 1, ease: "easeOut" }}
                                className="h-full rounded-full bg-gradient-to-r from-green-500 to-emerald-500"
                            />
                        </div>
                        <div className="flex justify-between items-center mt-2 text-sm">
                            <span className="text-green-600 font-medium">
                                ₹{totalCollected.toLocaleString()} collected
                            </span>
                            <span className="text-gray-600">
                                ₹{remainingAmount.toLocaleString()} remaining
                            </span>
                        </div>
                    </div>

                    {/* Description */}
                    <p className="text-gray-600 mb-4">{goal.description}</p>

                    {/* Timeline Toggle */}
                    <motion.button
                        onClick={() => setIsExpanded(!isExpanded)}
                        className="w-full px-4 py-2 mb-4 rounded-lg text-sm font-medium
                            transition-colors bg-gray-50 hover:bg-gray-100 text-gray-600"
                    >
                        {isExpanded ? 'Hide' : 'Show'} Collection Timeline
                    </motion.button>

                    {/* Collection Timeline */}
                    <AnimatePresence>
                        {isExpanded && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className="mb-4 overflow-hidden"
                            >
                                <div className="space-y-3">
                                    {goal.collectedAmounts.map((amount, index) => (
                                        <motion.div
                                            key={index}
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: index * 0.1 }}
                                            className="flex items-center gap-2 group"
                                        >
                                            <div className="w-2 h-2 rounded-full bg-green-500" />
                                            <div className="flex-1 text-sm text-gray-600">
                                                {formatDate(amount.date_ms)}
                                            </div>
                                            <div className="font-medium text-green-600">
                                                +₹{amount.amount.toLocaleString()}
                                            </div>
                                            {showDeleteConfirm === index ? (
                                                <div className="flex items-center gap-2">
                                                    <motion.button
                                                        whileHover={{ scale: 1.1 }}
                                                        whileTap={{ scale: 0.9 }}
                                                        onClick={() => onDeleteCollection(goal._id, index)}
                                                        className="p-1 text-red-600 hover:text-red-700"
                                                    >
                                                        <HiCheck className="w-4 h-4" />
                                                    </motion.button>
                                                    <motion.button
                                                        whileHover={{ scale: 1.1 }}
                                                        whileTap={{ scale: 0.9 }}
                                                        onClick={() => setShowDeleteConfirm(null)}
                                                        className="p-1 text-gray-600 hover:text-gray-700"
                                                    >
                                                        <HiX className="w-4 h-4" />
                                                    </motion.button>
                                                </div>
                                            ) : (
                                                <motion.button
                                                    whileHover={{ scale: 1.1 }}
                                                    whileTap={{ scale: 0.9 }}
                                                    onClick={() => setShowDeleteConfirm(index)}
                                                    className="opacity-0 group-hover:opacity-100 p-1 
                                                        text-gray-400 hover:text-red-600 transition-colors"
                                                >
                                                    <HiX className="w-4 h-4" />
                                                </motion.button>
                                            )}
                                        </motion.div>
                                    ))}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Footer */}
                    <div className="flex justify-between items-center text-sm text-gray-500">
                        <div className="flex items-center gap-1">
                            <HiOutlineCalendar className="w-4 h-4" />
                            <span>Target: {formatDate(goal.date_ms)}</span>
                        </div>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setIsModalOpen(true)}
                            className="px-4 py-2 rounded-lg text-sm font-medium text-white
                                shadow-sm hover:shadow-md transition-all"
                            style={{ backgroundColor: categoryColors[goal.goalCategory as GoalCategory] }}
                        >
                            Add Collection
                        </motion.button>
                    </div>
                </div>
            </motion.div>

            {/* Collection Modal */}
            <AnimatePresence>
                {isModalOpen && (
                    <CollectionModal
                        isOpen={isModalOpen}
                        onClose={() => setIsModalOpen(false)}
                        onAdd={(amount) => {
                            onAddCollection(goal._id, amount);
                            setIsModalOpen(false);
                        }}
                        goalTitle={goal.title}
                    />
                )}
            </AnimatePresence>
        </>
    );
};

// Main Component
const GoalsList: React.FC<{ goals: GoalDataType[], updateGoals: (newGoals: GoalDataType[]) => void, updateGoal: (goal: GoalDataType) => void, deleteGoal: (goal: GoalDataType) => void }> = ({
    goals,
    updateGoals,
    updateGoal,
    deleteGoal
}) => {
    const [selectedCategory, setSelectedCategory] = useState<GoalCategory | ''>('');
    const [sortKey, setSortKey] = useState<string>('date_desc');
    const isMobile = useIsMobile();

    const handleAddCollection = (goalId: string, amount: number) => {

        const updatedGoals = goals.map(goal => {
            if (goal._id === goalId) {
                updateGoal({
                    ...goal,
                    collectedAmounts: [
                        ...goal.collectedAmounts,
                        {
                            date_ms: Date.now(),
                            amount: amount
                        }
                    ]

                })
                return {
                    ...goal,
                    collectedAmounts: [
                        ...goal.collectedAmounts,
                        {
                            date_ms: Date.now(),
                            amount: amount
                        }
                    ]
                };
            }
            return goal;
        });
        updateGoals(updatedGoals);
    };

    const handleDeleteCollection = (goalId: string, collectionIndex: number) => {
        const updatedGoals = goals.map(goal => {
            if (goal._id === goalId) {
                updateGoal({
                    ...goal,
                    collectedAmounts: goal.collectedAmounts.filter((_, index) => index !== collectionIndex)
                })
                const newCollections = [...goal.collectedAmounts];
                newCollections.splice(collectionIndex, 1);
                return {
                    ...goal,
                    collectedAmounts: newCollections
                };
            }
            return goal;
        });
        updateGoals(updatedGoals);
    };

    // Stats calculation
    const stats = useMemo(() => {
        const categoryTotals = goals.reduce((acc, goal) => {
            acc[goal.goalCategory] = (acc[goal.goalCategory] || 0) + goal.amount;
            return acc;
        }, {} as Record<string, number>);

        const totalCollected = goals.length > 0 && goals.reduce((sum, goal) =>
            sum + goal.collectedAmounts.reduce((subSum, item) => subSum + item.amount, 0),
            0) || 0;

        const chartData = Object.entries(categoryTotals).map(([category, value]) => ({
            category: category as GoalCategory,
            value,
            color: categoryColors[category as GoalCategory]
        })).sort((a, b) => b.value - a.value);

        const totalGoalAmount = goals.reduce((sum, goal) => sum + goal.amount, 0);
        const averageProgress = goals.length ? goals.reduce((sum, goal) => {
            const collected = goal.collectedAmounts.reduce((subSum, item) => subSum + item.amount, 0);
            return sum + (collected / goal.amount) * 100;
        }, 0) / goals.length : 0;

        return {
            chartData,
            totalGoalAmount,
            totalCollected,
            averageProgress,
            remainingAmount: totalGoalAmount - totalCollected,
            totalGoals: goals.length
        };
    }, [goals]);

    // Filtered and sorted goals
    const filteredAndSortedGoals = useMemo(() => {
        let filtered = [...goals];

        if (selectedCategory) {
            filtered = filtered.filter(goal => goal.goalCategory === selectedCategory);
        }

        filtered.sort((a, b) => {
            switch (sortKey) {
                case 'date_desc':
                    return b.date_ms - a.date_ms;
                case 'date_asc':
                    return a.date_ms - b.date_ms;
                case 'amount_desc':
                    return b.amount - a.amount;
                case 'amount_asc':
                    return a.amount - b.amount;
                default:
                    return 0;
            }
        });

        return filtered;
    }, [goals, selectedCategory, sortKey]);

    return (
        <div className="min-h-screen bg-gray-50/50 p-4 sm:p-8">
            {/* Header Section */}
            <div className="max-w-7xl mx-auto mb-8 sm:mb-12">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center"
                >
                    <h1 className="text-3xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-indigo-600 to-purple-600 
                        bg-clip-text text-transparent">
                        Financial Goals
                    </h1>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-gray-600">
                        <div className="flex items-center gap-2 text-gray-600">
                            <HiOutlineClock className="w-5 h-5" />
                            <span className="font-mono">2025-04-06 13:32:04</span>
                        </div>
                        <span className="hidden sm:inline mx-2">•</span>
                    </div>
                </motion.div>

                {/* Statistics Cards */}
                <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 mt-8">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-white p-4 sm:p-6 rounded-2xl shadow-lg"
                    >
                        <div className="flex items-center gap-2 mb-2 sm:mb-4">
                            <HiOutlineFlag className="w-5 h-5 sm:w-6 sm:h-6 text-indigo-600" />
                            <h3 className="text-base sm:text-lg font-semibold">Total Goals</h3>
                        </div>
                        <p className="text-xl sm:text-3xl font-bold text-indigo-600">
                            {stats.totalGoals}
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.1 }}
                        className="bg-white p-4 sm:p-6 rounded-2xl shadow-lg"
                    >
                        <div className="flex items-center gap-2 mb-2 sm:mb-4">
                            <HiCash className="w-5 h-5 sm:w-6 sm:h-6 text-green-600" />
                            <h3 className="text-base sm:text-lg font-semibold">Total Collected</h3>
                        </div>
                        <p className="text-xl sm:text-3xl font-bold text-green-600">
                            ₹{stats.totalCollected.toLocaleString()}
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                        className="bg-white p-4 sm:p-6 rounded-2xl shadow-lg"
                    >
                        <div className="flex items-center gap-2 mb-2 sm:mb-4">
                            <HiOutlineChartPie className="w-5 h-5 sm:w-6 sm:h-6 text-indigo-500" />
                            <h3 className="text-base sm:text-lg font-semibold">Average Progress</h3>
                        </div>
                        <p className="text-xl sm:text-3xl font-bold text-indigo-500">
                            {Math.round(stats.averageProgress)}%
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 }}
                        className="bg-white p-4 sm:p-6 rounded-2xl shadow-lg"
                    >
                        <div className="flex items-center gap-2 mb-2 sm:mb-4">
                            <HiOutlineTrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-rose-500" />
                            <h3 className="text-base sm:text-lg font-semibold">Remaining Total</h3>
                        </div>
                        <p className="text-xl sm:text-3xl font-bold text-rose-500">
                            ₹{stats.remainingAmount.toLocaleString()}
                        </p>
                    </motion.div>
                </div>

                {/* Chart Section */}
                {goals.length > 0 && (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 mt-8">
                        <div className="lg:col-span-2">
                            <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-lg">
                                <h3 className="text-lg font-semibold mb-4">Goals Distribution</h3>
                                <div className={`${isMobile ? 'h-48' : 'h-64'}`}>
                                    <ResponsiveContainer width="100%" height="100%">
                                        <PieChart>
                                            <Pie
                                                data={stats.chartData}
                                                cx="50%"
                                                cy="50%"
                                                innerRadius={isMobile ? 40 : 60}
                                                outerRadius={isMobile ? 60 : 80}
                                                paddingAngle={5}
                                                dataKey="value"
                                            >
                                                {stats.chartData.map((entry, index) => (
                                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                                ))}
                                            </Pie>
                                            <Tooltip
                                                formatter={(value: number) => [
                                                    `₹${value.toLocaleString()}`,
                                                    'Amount'
                                                ]}
                                            />
                                        </PieChart>
                                    </ResponsiveContainer>
                                </div>
                                <div className="mt-4 space-y-2">
                                    {stats.chartData.map((item, index) => (
                                        <div key={index} className="flex items-center justify-between">
                                            <div className="flex items-center">
                                                <div
                                                    className="w-3 h-3 rounded-full mr-2"
                                                    style={{ backgroundColor: item.color }}
                                                />
                                                <span className="text-sm text-gray-600">
                                                    {item.category}
                                                </span>
                                            </div>
                                            <span className="text-sm font-medium">
                                                ₹{item.value.toLocaleString()}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                        <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-lg">
                            <h3 className="text-lg font-semibold mb-4">Quick Stats</h3>
                            <div className="space-y-4">
                                <div className="pt-4 border-t border-gray-200">
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-gray-600">Total Goals</span>
                                        <span className="font-bold text-indigo-600">
                                            {stats.totalGoals}
                                        </span>
                                    </div>
                                </div>
                                <div className="pt-4 border-t border-gray-200">
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-gray-600">Total Collected</span>
                                        <span className="font-bold text-green-600">
                                            ₹{stats.totalCollected.toLocaleString()}
                                        </span>
                                    </div>
                                </div>
                                <div className="pt-4 border-t border-gray-200">
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-gray-600">Remaining Amount</span>
                                        <span className="font-bold text-rose-600">
                                            ₹{stats.remainingAmount.toLocaleString()}
                                        </span>
                                    </div>
                                </div>
                                <div className="pt-4 border-t border-gray-200">
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-gray-600">Average Progress</span>
                                        <span className="font-bold text-indigo-600">
                                            {Math.round(stats.averageProgress)}%
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Filters Section */}
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white p-4 sm:p-6 rounded-2xl shadow-lg mb-8"
                >
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-semibold flex items-center gap-2">
                            <HiOutlineAdjustments className="w-5 h-5" />
                            Filters & Sort
                        </h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                        {/* Category Filter */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Category
                            </label>
                            <select
                                value={selectedCategory}
                                onChange={(e) => setSelectedCategory(e.target.value as GoalCategory | '')}
                                className="w-full rounded-lg border-gray-300 shadow-sm focus:border-indigo-500 
                                    focus:ring-indigo-500 p-2"
                            >
                                <option value="">All Categories</option>
                                {Object.keys(categoryColors).map((category) => (
                                    <option key={category} value={category}>
                                        {category}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Sort Options */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Sort By
                            </label>
                            <select
                                onChange={(e) => setSortKey(e.target.value)}
                                className="w-full rounded-lg border-gray-300 shadow-sm focus:border-indigo-500 
                                    focus:ring-indigo-500 p-2"
                            >
                                <option value="date_desc">Date (Newest First)</option>
                                <option value="date_asc">Date (Oldest First)</option>
                                <option value="amount_desc">Amount (Highest First)</option>
                                <option value="amount_asc">Amount (Lowest First)</option>
                            </select>
                        </div>
                    </div>
                </motion.div>
            </div>
            <div className="max-w-7xl mx-auto mt-8">
                {filteredAndSortedGoals.length === 0 ? (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-8 sm:py-12"
                    >
                        <p className="text-gray-500 text-base sm:text-lg">
                            No goals found for the selected filters.
                        </p>
                    </motion.div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8">
                        <AnimatePresence>
                            {filteredAndSortedGoals.map((goal, index) => (
                                <motion.div
                                    key={goal.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    transition={{ duration: 0.3, delay: index * 0.1 }}
                                >
                                    <GoalCard
                                        goal={goal}
                                        onAddCollection={handleAddCollection}
                                        onDeleteCollection={handleDeleteCollection}
                                        deleteGoal={deleteGoal}
                                    />
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                )}
            </div>

        </div>
    );
};

export default GoalsList;