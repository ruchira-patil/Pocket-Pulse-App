import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import {
    HiOutlineCurrencyRupee,
    HiOutlineCalendar,
    HiOutlineTag,
    HiOutlineChartPie,
    HiOutlineTrendingUp,
    HiOutlineUser,
    HiOutlineClock,
    HiOutlineAdjustments,
} from 'react-icons/hi';
import { IncomeDataType } from '../../../types/income';

// Types
type IncomeCategoryType = "Salary" | "Investment" | "Other" | "Gift" | "Savings" | string;



// Mobile Detection Hook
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
    const [time, setTime] = useState('2025-04-06 09:01:02'); // Initial time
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




type StatsPeriod = 'current-month' | 'last-3-months' | 'last-year';

// Add this helper function
const getDateRangeForPeriod = (period: StatsPeriod): { start: Date; end: Date } => {
    const now = new Date();
    const end = new Date(now);
    const start = new Date(now);

    switch (period) {
        case 'current-month':
            start.setDate(1); // First day of current month
            start.setHours(0, 0, 0, 0);
            break;
        case 'last-3-months':
            start.setMonth(start.getMonth() - 2); // Go back 2 months from current month start
            start.setDate(1);
            start.setHours(0, 0, 0, 0);
            break;
        case 'last-year':
            start.setFullYear(start.getFullYear() - 1); // Go back 1 year from current date
            start.setHours(0, 0, 0, 0);
            break;
    }

    return { start, end };
};

// Update the Stats Period Selector component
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
                        ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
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
                        ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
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
                        ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
            >
                Last Year
            </motion.button>
        </div>
    );
};
// Stats Chart Component
interface ChartDataType {
    category: IncomeCategoryType;
    value: number;
    color: string;
}

interface StatsProps {
    data: ChartDataType[];
    title: string;
}

const StatsPieChart: React.FC<StatsProps> = ({ data, title }) => {
    const isMobile = useIsMobile();

    return (
        <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-lg">
            <h3 className="text-lg font-semibold mb-4">{title}</h3>
            <div className={`${isMobile ? 'h-48' : 'h-64'}`}>
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            cx="50%"
                            cy="50%"
                            innerRadius={isMobile ? 40 : 60}
                            outerRadius={isMobile ? 60 : 80}
                            paddingAngle={5}
                            dataKey="value"
                        >
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                        </Pie>
                        <Tooltip
                            formatter={(value: number) => [`₹${value.toLocaleString()}`, 'Amount']}
                        />
                    </PieChart>
                </ResponsiveContainer>
            </div>
            <div className="mt-4 space-y-2">
                {data.map((item, index) => (
                    <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center">
                            <div
                                className="w-3 h-3 rounded-full mr-2"
                                style={{ backgroundColor: item.color }}
                            />
                            <span className="text-sm text-gray-600">{item.category}</span>
                        </div>
                        <span className="text-sm font-medium">₹{item.value.toLocaleString()}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

// Income Card Component
interface IncomeCardProps {
    income: IncomeDataType;
    deleteIncome: (income: IncomeDataType) => void;
}

const IncomeCard: React.FC<IncomeCardProps> = ({ income, deleteIncome }) => {
    const [isHovered, setIsHovered] = useState(false);

    const formatDate = (timestamp: number) => {
        return new Date(timestamp).toISOString()
            .replace('T', ' ')
            .replace(/\.\d{3}Z$/, '');
    };

    const getCategoryStyles = (category: IncomeCategoryType) => {
        switch (category) {
            case 'Salary':
                return {
                    gradient: 'from-blue-400 via-blue-500 to-blue-600',
                    lightBg: 'bg-blue-50',
                    textColor: 'text-blue-700',
                    borderColor: 'border-blue-200',
                    shadowColor: 'shadow-blue-200/50'
                };
            case 'Investment':
                return {
                    gradient: 'from-emerald-400 via-emerald-500 to-emerald-600',
                    lightBg: 'bg-emerald-50',
                    textColor: 'text-emerald-700',
                    borderColor: 'border-emerald-200',
                    shadowColor: 'shadow-emerald-200/50'
                };
            case 'Other':
                return {
                    gradient: 'from-violet-400 via-violet-500 to-violet-600',
                    lightBg: 'bg-violet-50',
                    textColor: 'text-violet-700',
                    borderColor: 'border-violet-200',
                    shadowColor: 'shadow-violet-200/50'
                };
            case 'Gift':
                return {
                    gradient: 'from-pink-400 via-pink-500 to-pink-600',
                    lightBg: 'bg-pink-50',
                    textColor: 'text-pink-700',
                    borderColor: 'border-pink-200',
                    shadowColor: 'shadow-pink-200/50'
                };
            default:
                return {
                    gradient: 'from-gray-400 via-gray-500 to-gray-600',
                    lightBg: 'bg-gray-50',
                    textColor: 'text-gray-700',
                    borderColor: 'border-gray-200',
                    shadowColor: 'shadow-gray-200/50'
                };
        }
    };

    const styles = getCategoryStyles(income.incomeCategory);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            whileHover={{ y: -5 }}
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
            className={`relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 ${styles.shadowColor} m-2`}
        >
            <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className={`absolute -top-4 right-4 px-6 py-2 rounded-full bg-gradient-to-r ${styles.gradient}
                    text-white font-bold shadow-lg ${styles.shadowColor} z-10`}
            >
                <div className="flex items-center gap-2">
                    <HiOutlineCurrencyRupee className="w-5 h-5" />
                    ₹{income.amount.toLocaleString()}
                </div>
            </motion.div>
            <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className={`absolute -bottom-4 left-4 px-6 py-2 rounded-full  bg-gradient-to-r ${styles.gradient}
                    text-white font-bold shadow-lg ${styles.shadowColor} z-10`}
            >
                <div className="flex items-center gap-2 cursor-pointer" onClick={() => deleteIncome(income)}>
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
                    <h3 className={`text-2xl font-bold ${styles.textColor} mb-2`}>{income.title}</h3>
                    <div className="flex items-center gap-4 text-gray-600">
                        <div className="flex items-center gap-1">
                            <HiOutlineCalendar className="w-4 h-4" />
                            <span className="text-sm">{formatDate(income.date_ms)}</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <HiOutlineTag className="w-4 h-4" />
                            <span className={`text-sm px-3 py-1 rounded-full ${styles.lightBg} ${styles.textColor}`}>
                                {income.incomeCategory}
                            </span>
                        </div>
                    </div>
                </div>

                <p className="text-gray-600 mb-6">{income.description}</p>

                <div className="relative h-48 rounded-xl overflow-hidden group">
                    <motion.img
                        src={income.image}
                        alt={income.title}
                        className="w-full h-full object-cover"
                        animate={{ scale: isHovered ? 1.1 : 1 }}
                        transition={{ duration: 0.3 }}
                    />
                    <motion.div
                        className={`absolute inset-0 bg-gradient-to-t ${styles.gradient} opacity-0 group-hover:opacity-70
                            transition-opacity duration-300 flex items-center justify-center`}
                    >
                        <span className="text-white font-medium">View Details</span>
                    </motion.div>
                </div>
            </div>

            <div className={`h-2 bg-gradient-to-r ${styles.gradient} rounded-b-2xl`} />
        </motion.div>
    );
};

// Filters Component
interface FilterProps {
    categories: IncomeCategoryType[];
    selectedCategory: IncomeCategoryType | '';
    dateRange: [Date | null, Date | null];
    onCategoryChange: (category: IncomeCategoryType | '') => void;
    onDateRangeChange: (range: [Date | null, Date | null]) => void;
    onSort: (key: string) => void;
}

const IncomeFilters: React.FC<FilterProps> = ({
    categories,
    selectedCategory,
    dateRange,
    onCategoryChange,
    onDateRangeChange,
    onSort
}) => {
    return (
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
                        onChange={(e) => onCategoryChange(e.target.value as IncomeCategoryType | '')}
                        className="w-full p-2 rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                    >
                        <option value="">All Categories</option>
                        {categories.map((category) => (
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
                            onChange={(e) => onDateRangeChange([new Date(e.target.value), dateRange[1]])}
                            className="w-full rounded-lg p-2 border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                        />
                        <input
                            type="date"
                            value={dateRange[1]?.toISOString().split('T')[0] || ''}
                            onChange={(e) => onDateRangeChange([dateRange[0], new Date(e.target.value)])}
                            className="w-full rounded-lg p-2 border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                        />
                    </div>
                </div>

                {/* Sort Options */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Sort By
                    </label>
                    <select
                        onChange={(e) => onSort(e.target.value)}
                        className="w-full p-2 rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                    >
                        <option value="date_desc">Date (Newest First)</option>
                        <option value="date_asc">Date (Oldest First)</option>
                        <option value="amount_desc">Amount (Highest First)</option>
                        <option value="amount_asc">Amount (Lowest First)</option>
                    </select>
                </div>
            </div>
        </motion.div>
    );
};

// Main Component
const IncomeList: React.FC<{ incomes: IncomeDataType[], deleteIncome: (income: IncomeDataType) => void }> = ({ incomes, deleteIncome }) => {
    const [selectedCategory, setSelectedCategory] = useState<IncomeCategoryType | ''>('');
    const [dateRange, setDateRange] = useState<[Date | null, Date | null]>([null, null]);
    const [sortKey, setSortKey] = useState<string>('date_desc');
    const isMobile = useIsMobile();

    const [statsPeriod, setStatsPeriod] = useState<StatsPeriod>('current-month');

    // Update the stats calculation to include period filtering
    const stats = useMemo(() => {
        const { start, end } = getDateRangeForPeriod(statsPeriod);

        const periodIncomes = incomes.filter(income => {
            const incomeDate = new Date(income.date_ms);
            return incomeDate >= start && incomeDate <= end;
        });

        const categoryTotals = periodIncomes.reduce((acc, income) => {
            acc[income.incomeCategory] = (acc[income.incomeCategory] || 0) + income.amount;
            return acc;
        }, {} as Record<string, number>);

        const chartData = [
            { category: 'Salary' as IncomeCategoryType, value: categoryTotals['Salary'] || 0, color: '#3B82F6' },
            { category: 'Investment' as IncomeCategoryType, value: categoryTotals['Investment'] || 0, color: '#10B981' },
            { category: 'Other' as IncomeCategoryType, value: categoryTotals['Other'] || 0, color: '#8B5CF6' },
            { category: "Savings" as IncomeCategoryType, value: categoryTotals['Savings'] || 0, color: '#22C55E' },
            { category: 'Gift' as IncomeCategoryType, value: categoryTotals['Gift'] || 0, color: '#99F6EA' }
        ];

        const totalIncome = periodIncomes.reduce((sum, income) => sum + income.amount, 0);
        const averageIncome = periodIncomes.length ? totalIncome / periodIncomes.length : 0;
        const highestIncome = periodIncomes.length ? Math.max(...periodIncomes.map(income => income.amount)) : 0;

        return {
            chartData,
            totalIncome,
            averageIncome,
            highestIncome,
            totalEntries: periodIncomes.length
        };
    }, [statsPeriod]);


    const filteredAndSortedIncomes = useMemo(() => {
        let filtered = [...incomes];

        if (selectedCategory) {
            filtered = filtered.filter(income => income.incomeCategory === selectedCategory);
        }

        if (dateRange[0] && dateRange[1]) {
            filtered = filtered.filter(income => {
                const incomeDate = new Date(income.date_ms);
                return incomeDate >= dateRange[0]! && incomeDate <= dateRange[1]!;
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
    }, [selectedCategory, dateRange, sortKey]);


    return (
        <div className="min-h-screen bg-gray-50/50 p-4 sm:p-8">
            {/* Header Section */}
            <div className="max-w-7xl mx-auto mb-8 sm:mb-12">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center"
                >
                    <h1 className="text-3xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                        Income Dashboard
                    </h1>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-gray-600">
                        <Clock />
                    </div>
                </motion.div>

                <div className="flex justify-between flex-col items-center mb-6 mt-6">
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
                <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 mt-8">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-white p-4 sm:p-6 rounded-2xl shadow-lg"
                    >
                        <div className="flex items-center gap-2 mb-2 sm:mb-4">
                            <HiOutlineCurrencyRupee className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
                            <h3 className="text-base sm:text-lg font-semibold">Total Income</h3>
                        </div>
                        <p className="text-xl sm:text-3xl font-bold text-blue-600">
                            ₹{stats.totalIncome.toLocaleString()}
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.1 }}
                        className="bg-white p-4 sm:p-6 rounded-2xl shadow-lg"
                    >
                        <div className="flex items-center gap-2 mb-2 sm:mb-4">
                            <HiOutlineChartPie className="w-5 h-5 sm:w-6 sm:h-6 text-green-600" />
                            <h3 className="text-base sm:text-lg font-semibold">Average Income</h3>
                        </div>
                        <p className="text-xl sm:text-3xl font-bold text-green-600">
                            ₹{Math.round(stats.averageIncome).toLocaleString()}
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                        className="bg-white p-4 sm:p-6 rounded-2xl shadow-lg"
                    >
                        <div className="flex items-center gap-2 mb-2 sm:mb-4">
                            <HiOutlineTrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600" />
                            <h3 className="text-base sm:text-lg font-semibold">Highest Income</h3>
                        </div>
                        <p className="text-xl sm:text-3xl font-bold text-purple-600">
                            ₹{stats.highestIncome.toLocaleString()}
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 }}
                        className="bg-white p-4 sm:p-6 rounded-2xl shadow-lg"
                    >
                        <div className="flex items-center gap-2 mb-2 sm:mb-4">
                            <HiOutlineTag className="w-5 h-5 sm:w-6 sm:h-6 text-pink-600" />
                            <h3 className="text-base sm:text-lg font-semibold">Total Entries</h3>
                        </div>
                        <p className="text-xl sm:text-3xl font-bold text-pink-600">
                            {filteredAndSortedIncomes.length}
                        </p>
                    </motion.div>
                </div>

                {/* Charts Section */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 mt-8">
                    <div className="lg:col-span-2">
                        <StatsPieChart
                            data={stats.chartData}
                            title="Income Distribution by Category"
                        />
                    </div>
                    <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-lg">
                        <h3 className="text-lg font-semibold mb-4">Quick Stats</h3>
                        <div className="space-y-4">
                            {stats.chartData.map((data) => (
                                <div key={data.category} className="flex justify-between items-center">
                                    <span className="text-gray-600">{data.category}</span>
                                    <span className="font-semibold">₹{data.value.toLocaleString()}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Filters Section */}
            <div className="max-w-7xl mx-auto">
                <IncomeFilters
                    categories={['Salary', 'Investment', 'Other']}
                    selectedCategory={selectedCategory}
                    dateRange={dateRange}
                    onCategoryChange={setSelectedCategory}
                    onDateRangeChange={setDateRange}
                    onSort={setSortKey}
                />
            </div>

            {/* Income Cards Grid */}
            <div className="max-w-7xl mx-auto mt-8">
                {filteredAndSortedIncomes.length === 0 ? (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-8 sm:py-12"
                    >
                        <p className="text-gray-500 text-base sm:text-lg">
                            No income entries found for the selected filters.
                        </p>
                    </motion.div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8">
                        <AnimatePresence>
                            {filteredAndSortedIncomes.map((income, index) => (
                                <motion.div
                                    key={income.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    transition={{ duration: 0.3, delay: index * 0.1 }}
                                >
                                    <IncomeCard income={income} deleteIncome={deleteIncome} />
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                )}
            </div>
        </div>
    );
};

export default IncomeList;