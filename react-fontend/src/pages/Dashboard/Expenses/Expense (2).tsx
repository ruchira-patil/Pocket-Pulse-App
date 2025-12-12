import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import {
    HiOutlineCash,
    HiOutlineCalendar,
    HiOutlineTag,
    HiOutlineChartPie,
    HiOutlineTrendingUp,
    HiOutlineUser,
    HiOutlineClock,
    HiOutlineAdjustments,
} from 'react-icons/hi';
import { ExpenseDataType } from '../../../types/expense';

// Types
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
type StatsPeriod = 'current-month' | 'last-3-months' | 'last-year';

// Category color mapping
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

// Helper function for date ranges
const getDateRangeForPeriod = (period: StatsPeriod): { start: Date; end: Date } => {
    const now = new Date();
    const end = new Date(now);
    const start = new Date(now);

    switch (period) {
        case 'current-month':
            start.setDate(1);
            start.setHours(0, 0, 0, 0);
            break;
        case 'last-3-months':
            start.setMonth(start.getMonth() - 2);
            start.setDate(1);
            start.setHours(0, 0, 0, 0);
            break;
        case 'last-year':
            start.setFullYear(start.getFullYear() - 1);
            start.setHours(0, 0, 0, 0);
            break;
    }

    return { start, end };
};

// Mobile detection hook
const useIsMobile = () => {
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 768);
        };

        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    return isMobile;
};

// Clock Component
const Clock: React.FC = () => {
    const [time, setTime] = useState('2025-04-06 09:47:49');
    const isMobile = useIsMobile();

    useEffect(() => {
        const updateTime = () => {
            const now = new Date();
            const utcString = now.toISOString()
                .replace('T', ' ')
                .replace(/\.\d{3}Z$/, '');
            setTime(utcString);
        };

        updateTime();
        const timer = setInterval(updateTime, 1000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="flex items-center gap-2 text-gray-600">
            <HiOutlineClock className="w-5 h-5" />
            <span className={`font-mono ${isMobile ? 'text-sm' : ''}`}>{time}</span>
        </div>
    );
};

// Stats Period Selector Component
const StatsPeriodSelector: React.FC<{
    period: StatsPeriod;
    onChange: (period: StatsPeriod) => void;
}> = ({ period, onChange }) => {
    return (
        <div className="flex gap-2 mb-6">
            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onChange('current-month')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors
                    ${period === 'current-month'
                        ? 'bg-gradient-to-r from-red-600 to-pink-600 text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
            >
                Current Month
            </motion.button>
            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onChange('last-3-months')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors
                    ${period === 'last-3-months'
                        ? 'bg-gradient-to-r from-red-600 to-pink-600 text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
            >
                Last 3 Months
            </motion.button>
            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onChange('last-year')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors
                    ${period === 'last-year'
                        ? 'bg-gradient-to-r from-red-600 to-pink-600 text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
            >
                Last Year
            </motion.button>
        </div>
    );
};


// Expense Card Component
interface ExpenseCardProps {
    expense: ExpenseDataType;
    deleteExpense: (expense: ExpenseDataType) => void;
}

const ExpenseCard: React.FC<ExpenseCardProps> = ({ expense, deleteExpense }) => {
    const [isHovered, setIsHovered] = useState(false);

    const formatDate = (timestamp: number) => {
        return new Date(timestamp).toISOString()
            .replace('T', ' ')
            .replace(/\.\d{3}Z$/, '');
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            whileHover={{ y: -5 }}
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
            className="relative bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
        >
            <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className={`absolute -top-4 right-4 px-6 py-2 rounded-full 
                    bg-gradient-to-r from-red-500 to-pink-500
                    text-white font-bold shadow-lg z-10`}
            >
                <div className="flex items-center gap-2">
                    <HiOutlineCash className="w-5 h-5" />
                    ₹{expense.amount.toLocaleString()}
                </div>
            </motion.div>
            <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className={`absolute -bottom-4 left-4 px-6 py-2 rounded-full 
                    bg-gradient-to-r from-red-900 to-pink-800
                    text-white font-bold shadow-lg z-10`}
            >
                <div className="flex items-center gap-2 cursor-pointer" onClick={() => deleteExpense(expense)}>
                    <img src="https://cdn-icons-png.flaticon.com/512/8997/8997755.png" style={{
                        width: '20px',
                        height: '20px',
                        borderRadius: '50%',
                        objectFit: 'cover'
                    }} alt="" />
                    
                </div>
            </motion.div>

            <div className="p-6 pt-8">
                <div className="mb-6">
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">{expense.title}</h3>
                    <div className="flex items-center gap-4 text-gray-600">
                        <div className="flex items-center gap-1">
                            <HiOutlineCalendar className="w-4 h-4" />
                            <span className="text-sm">{formatDate(expense.date_ms)}</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <HiOutlineTag className="w-4 h-4" />
                            <span className="text-sm px-3 py-1 rounded-full"
                                style={{
                                    backgroundColor: `${categoryColors[expense.expenseCategory]}20`,
                                    color: categoryColors[expense.expenseCategory]
                                }}
                            >
                                {expense.expenseCategory}
                            </span>
                        </div>
                    </div>
                </div>

                <p className="text-gray-600 mb-6">{expense.description}</p>

                <div className="relative h-48 rounded-xl overflow-hidden group">
                    <motion.img
                        src={expense.image}
                        alt={expense.title}
                        className="w-full h-full object-cover"
                        animate={{ scale: isHovered ? 1.1 : 1 }}
                        transition={{ duration: 0.3 }}
                    />
                    <motion.div
                        className="absolute inset-0 bg-gradient-to-t from-red-500 to-pink-500 
                            opacity-0 group-hover:opacity-70 transition-opacity duration-300 
                            flex items-center justify-center"
                    >
                        <span className="text-white font-medium">View Details</span>
                    </motion.div>
                </div>
            </div>

            <div className="h-2 bg-gradient-to-r from-red-500 to-pink-500 rounded-b-2xl" />
        </motion.div>
    );
};

// Main Expense List Component
const ExpenseList: React.FC<{ expenses: ExpenseDataType[], deleteExpense: (expense: ExpenseDataType) => void }> = ({ expenses , deleteExpense }) => {
    useEffect(() => {
        console.log(expenses);
    }, [expenses]);
    const [selectedCategory, setSelectedCategory] = useState<ExpenseCategory | ''>('');
    const [dateRange, setDateRange] = useState<[Date | null, Date | null]>([null, null]);
    const [sortKey, setSortKey] = useState<string>('date_desc');
    const [statsPeriod, setStatsPeriod] = useState<StatsPeriod>('current-month');
    const isMobile = useIsMobile();


    // Stats calculation
    const stats = useMemo(() => {
        const { start, end } = getDateRangeForPeriod(statsPeriod);

        const periodExpenses = expenses.filter(expense => {
            const expenseDate = new Date(expense.date_ms);
            return expenseDate >= start && expenseDate <= end;
        });

        const categoryTotals = periodExpenses.reduce((acc, expense) => {
            acc[expense.expenseCategory] = (acc[expense.expenseCategory] || 0) + expense.amount;
            return acc;
        }, {} as Record<string, number>);

        const chartData = Object.entries(categoryTotals).map(([category, value]) => ({
            category: category as ExpenseCategory,
            value,
            color: categoryColors[category as ExpenseCategory]
        })).sort((a, b) => b.value - a.value);

        const totalExpense = periodExpenses.reduce((sum, expense) => sum + expense.amount, 0);
        const averageExpense = periodExpenses.length ? totalExpense / periodExpenses.length : 0;
        const highestExpense = periodExpenses.length ? Math.max(...periodExpenses.map(expense => expense.amount)) : 0;

        return {
            chartData,
            totalExpense,
            averageExpense,
            highestExpense,
            totalEntries: periodExpenses.length
        };
    }, [statsPeriod]);

    // Filtered and sorted expenses
    const filteredAndSortedExpenses = useMemo(() => {
        let filtered = [...expenses];

        if (selectedCategory) {
            filtered = filtered.filter(expense => expense.expenseCategory === selectedCategory);
        }

        if (dateRange[0] && dateRange[1]) {
            filtered = filtered.filter(expense => {
                const expenseDate = new Date(expense.date_ms);
                return expenseDate >= dateRange[0]! && expenseDate <= dateRange[1]!;
            });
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
    }, [expenses, selectedCategory, dateRange, sortKey]);

    return (
        <div className="min-h-screen bg-gray-50/50 p-4 sm:p-8">
            {/* Header Section */}
            <div className="max-w-7xl mx-auto mb-8 sm:mb-12">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center"
                >
                    <h1 className="text-3xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text text-transparent">
                        Expense Dashboard
                    </h1>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-gray-600">
                        <Clock />
                        
                    </div>
                </motion.div>

                {/* Statistics Section */}
                <div className="mt-8">
                    <div className="flex flex-col justify-between items-center mb-6">
                        <h2 className="text-xl font-semibold text-gray-800">
                            Statistics
                            <span className="ml-2 text-sm font-normal text-gray-500">
                                {statsPeriod === 'current-month' && '(Current Month)'}
                                {statsPeriod === 'last-3-months' && '(Last 3 Months)'}
                                {statsPeriod === 'last-year' && '(Last Year)'}
                            </span>
                        </h2>
                        <StatsPeriodSelector
                            period={statsPeriod}
                            onChange={setStatsPeriod}
                        />
                    </div>

                    {/* Statistics Cards */}
                    <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="bg-white p-4 sm:p-6 rounded-2xl shadow-lg"
                        >
                            <div className="flex items-center gap-2 mb-2 sm:mb-4">
                                <HiOutlineCash className="w-5 h-5 sm:w-6 sm:h-6 text-red-600" />
                                <h3 className="text-base sm:text-lg font-semibold">Total Expenses</h3>
                            </div>
                            <p className="text-xl sm:text-3xl font-bold text-red-600">
                                ₹{stats.totalExpense.toLocaleString()}
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.1 }}
                            className="bg-white p-4 sm:p-6 rounded-2xl shadow-lg"
                        >
                            <div className="flex items-center gap-2 mb-2 sm:mb-4">
                                <HiOutlineChartPie className="w-5 h-5 sm:w-6 sm:h-6 text-pink-600" />
                                <h3 className="text-base sm:text-lg font-semibold">Average Expense</h3>
                            </div>
                            <p className="text-xl sm:text-3xl font-bold text-pink-600">
                                ₹{Math.round(stats.averageExpense).toLocaleString()}
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.2 }}
                            className="bg-white p-4 sm:p-6 rounded-2xl shadow-lg"
                        >
                            <div className="flex items-center gap-2 mb-2 sm:mb-4">
                                <HiOutlineTrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-red-500" />
                                <h3 className="text-base sm:text-lg font-semibold">Highest Expense</h3>
                            </div>
                            <p className="text-xl sm:text-3xl font-bold text-red-500">
                                ₹{stats.highestExpense.toLocaleString()}
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.3 }}
                            className="bg-white p-4 sm:p-6 rounded-2xl shadow-lg"
                        >
                            <div className="flex items-center gap-2 mb-2 sm:mb-4">
                                <HiOutlineTag className="w-5 h-5 sm:w-6 sm:h-6 text-pink-500" />
                                <h3 className="text-base sm:text-lg font-semibold">Total Entries</h3>
                            </div>
                            <p className="text-xl sm:text-3xl font-bold text-pink-500">
                                {stats.totalEntries}
                            </p>
                        </motion.div>
                    </div>

                    {/* Charts Section */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 mt-8">
                        <div className="lg:col-span-2">
                            <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-lg">
                                <h3 className="text-lg font-semibold mb-4">
                                    Expense Distribution by Category
                                </h3>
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
                                {stats.chartData.slice(0, 5).map((data) => (
                                    <div key={data.category} className="flex justify-between items-center">
                                        <span className="text-gray-600">{data.category}</span>
                                        <span className="font-semibold">
                                            ₹{data.value.toLocaleString()}
                                        </span>
                                    </div>
                                ))}
                                <div className="pt-4 border-t border-gray-200">
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-gray-600">Period Total</span>
                                        <span className="font-bold text-red-600">
                                            ₹{stats.totalExpense.toLocaleString()}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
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

                    <div className="grid grid-cols-1 gap-4 sm:gap-6">
                        {/* Category Filter */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Category
                            </label>
                            <select
                                value={selectedCategory}
                                onChange={(e) => setSelectedCategory(e.target.value as ExpenseCategory | '')}
                                className="w-full p-2 rounded-lg border-gray-300 shadow-sm focus:border-red-500 focus:ring-red-500"
                            >
                                <option value="">All Categories</option>
                                {Object.keys(categoryColors).map((category) => (
                                    <option key={category} value={category}>
                                        {category}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Date Range Filter */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Date Range
                            </label>
                            <div className="flex flex-col sm:flex-row gap-2">
                                <input
                                    type="date"
                                    value={dateRange[0]?.toISOString().split('T')[0] || ''}
                                    onChange={(e) => setDateRange([new Date(e.target.value), dateRange[1]])}
                                    className="w-full rounded-lg p-2 border-gray-300 shadow-sm focus:border-red-500 focus:ring-red-500"
                                />
                                <input
                                    type="date"
                                    value={dateRange[1]?.toISOString().split('T')[0] || ''}
                                    onChange={(e) => setDateRange([dateRange[0], new Date(e.target.value)])}
                                    className="w-full rounded-lg border-gray-300 shadow-sm focus:border-red-500 focus:ring-red-500"
                                />
                            </div>
                        </div>

                        {/* Sort Options */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Sort By
                            </label>
                            <select
                                onChange={(e) => setSortKey(e.target.value)}
                                className="w-full rounded-lg p-2 border-gray-300 shadow-sm focus:border-red-500 focus:ring-red-500"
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

            {/* Expense Cards Grid */}
            <div className="max-w-7xl mx-auto mt-8">
                {filteredAndSortedExpenses.length === 0 ? (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-8 sm:py-12"
                    >
                        <p className="text-gray-500 text-base sm:text-lg">
                            No expense entries found for the selected filters.
                        </p>
                    </motion.div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8">
                        <AnimatePresence>
                            {filteredAndSortedExpenses.map((expense, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    transition={{ duration: 0.3, delay: index * 0.1 }}
                                >
                                    <ExpenseCard expense={expense} deleteExpense={deleteExpense} />
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                )}
            </div>

        </div>
    );
};

export default ExpenseList;