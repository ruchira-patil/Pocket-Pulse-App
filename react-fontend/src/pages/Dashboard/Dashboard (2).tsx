import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    PieChart,
    Pie,
    Cell,
    ResponsiveContainer,
    Tooltip,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Legend
} from 'recharts';
import {
    HiOutlineCash,
    HiOutlineChartBar,
    HiOutlineCurrencyDollar,
    HiOutlineScale,
    HiOutlineTrendingUp,
    HiOutlineTrendingDown,
    HiOutlineFlag,
    HiOutlineCalendar,
    HiOutlineClock,
    HiOutlineUser,
    HiOutlineChartPie,
    HiPlus,
    HiX,
    HiCheck,
    HiOutlineTag
} from 'react-icons/hi';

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
    | "Business" | string;

interface CollectedAmount {
    date_ms: number;
    amount: number;
    _id?: string
}

interface GoalDataType {
    id: number;
    title: string;
    description: string;
    amount: number;
    date_ms: number;
    category: string;
    goalCategory: GoalCategory;
    userId: string;
    createdAt: number;
    image: string;
    collectedAmounts: CollectedAmount[];
}

interface IncomeDataType {
    id: number;
    title: string;
    description: string;
    amount: number;
    date_ms: number;
    incomeCategory: string;
}

interface ExpenseDataType {
    id: number;
    title: string;
    description: string;
    amount: number;
    date_ms: number;
    expenseCategory: string;
}

interface DashboardProps {
    incomes: IncomeDataType[];
    expenses: ExpenseDataType[];
    goals: GoalDataType[];
    username: string;
}

interface Transaction {
    id: number;
    title: string;
    description: string;
    amount: number;
    date_ms: number;
    category: string;
    type: 'income' | 'expense';
    subCategory: string;
    balance?: number;
}

type TimePeriod = 'current' | 'last3' | 'year';

interface TimeFilter {
    label: string;
    value: TimePeriod;
    description: string;
}

const timeFilters: TimeFilter[] = [
    {
        label: 'Current Month',
        value: 'current',
        description: 'Statistics for the current month'
    },
    {
        label: 'Last 3 Months',
        value: 'last3',
        description: 'Overview of the past 3 months'
    },
    {
        label: 'Last Year',
        value: 'year',
        description: 'Annual overview of the past 12 months'
    }
];
const formatDateTime = (date: Date): string => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');

    return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
};


const Dashboard: React.FC<DashboardProps> = ({ incomes, expenses, goals, username }) => {
    // States
    const [selectedPeriod, setSelectedPeriod] = useState<TimePeriod>('current');
    const [currentDateTime, setCurrentDateTime] = useState(formatDateTime(new Date()));
    const [transactionsPerPage] = useState(10);
    const [showAllTransactions, setShowAllTransactions] = useState(false);

    // Update current date time
    useEffect(() => {
        const updateDateTime = () => {
            setCurrentDateTime(formatDateTime(new Date()));
        };

        updateDateTime();
        const timer = setInterval(updateDateTime, 1000);
        return () => clearInterval(timer);
    }, []);
    // Filter data based on selected time period
    const getFilteredData = (period: TimePeriod) => {
        const now = new Date();
        let startDate: Date;

        switch (period) {
            case 'current':
                startDate = new Date(now.getFullYear(), now.getMonth(), 1);
                break;
            case 'last3':
                startDate = new Date(now.getFullYear(), now.getMonth() - 2, 1);
                break;
            case 'year':
                startDate = new Date(now.getFullYear(), now.getMonth() - 11, 1);
                break;
            default:
                startDate = new Date(now.getFullYear(), now.getMonth(), 1);
        }

        const filteredIncomes = incomes.filter(income =>
            new Date(income.date_ms) >= startDate
        );
        const filteredExpenses = expenses.filter(expense =>
            new Date(expense.date_ms) >= startDate
        );

        return { filteredIncomes, filteredExpenses };
    };

    const { filteredIncomes, filteredExpenses } = useMemo(() =>
        getFilteredData(selectedPeriod),
        [selectedPeriod, incomes, expenses]
    );

    // Calculate statistics and chart data
    const stats = useMemo(() => {
        const totalIncome = filteredIncomes.reduce((sum, income) => sum + income.amount, 0);
        const totalExpense = filteredExpenses.reduce((sum, expense) => sum + expense.amount, 0);
        const balance = totalIncome - totalExpense;
        const savingsRate = totalIncome > 0 ? (balance / totalIncome) * 100 : 0;

        // Monthly data for charts
        const last6Months = Array.from({ length: 6 }, (_, i) => {
            const date = new Date();
            date.setMonth(date.getMonth() - i);
            return date;
        }).reverse();

        const monthlyData = last6Months.map(date => {
            const month = date.toLocaleString('default', { month: 'short' });
            const year = date.getFullYear();
            const startOfMonth = new Date(date.getFullYear(), date.getMonth(), 1).getTime();
            const endOfMonth = new Date(date.getFullYear(), date.getMonth() + 1, 0).getTime();

            const monthlyIncome = filteredIncomes
                .filter(income => income.date_ms >= startOfMonth && income.date_ms <= endOfMonth)
                .reduce((sum, income) => sum + income.amount, 0);

            const monthlyExpense = filteredExpenses
                .filter(expense => expense.date_ms >= startOfMonth && expense.date_ms <= endOfMonth)
                .reduce((sum, expense) => sum + expense.amount, 0);

            return {
                name: `${month} ${year}`,
                Income: monthlyIncome,
                Expenses: monthlyExpense,
                Savings: monthlyIncome - monthlyExpense
            };
        });

        // Distribution data for pie chart
        const distribution = [
            { name: 'Income', value: totalIncome, color: '#10B981' },
            { name: 'Expenses', value: totalExpense, color: '#EF4444' },
            { name: 'Saved', value: Math.max(0, balance), color: '#6366F1' }
        ];

        return {
            totalIncome,
            totalExpense,
            balance,
            savingsRate,
            monthlyData,
            distribution
        };
    }, [filteredIncomes, filteredExpenses]);

    // Prepare transactions data
    const transactions = useMemo(() => {
        const combined: Transaction[] = [
            ...filteredIncomes.map(income => ({
                id: income.id,
                title: income.title,
                description: income.description,
                amount: income.amount,
                date_ms: income.date_ms,
                category: 'Income',
                type: 'income' as const,
                subCategory: income.incomeCategory
            })),
            ...filteredExpenses.map(expense => ({
                id: expense.id,
                title: expense.title,
                description: expense.description,
                amount: -expense.amount,
                date_ms: expense.date_ms,
                category: 'Expense',
                type: 'expense' as const,
                subCategory: expense.expenseCategory
            }))
        ].sort((a, b) => b.date_ms - a.date_ms);

        // Calculate running balance
        let balance = 0;
        return combined.map(transaction => {
            balance += transaction.amount;
            return { ...transaction, balance };
        });
    }, [filteredIncomes, filteredExpenses]);

    const displayedTransactions = showAllTransactions
        ? transactions
        : transactions.slice(0, transactionsPerPage);

    // Goals progress calculation
    const goalsProgress = useMemo(() => {
        return goals.map(goal => {
            const collected = goal.collectedAmounts.reduce((sum, item) =>
                sum + item.amount, 0
            );
            const progress = (collected / goal.amount) * 100;
            return {
                ...goal,
                collected,
                progress,
                remaining: goal.amount - collected
            };
        });
    }, [goals]);
    return (
        <div className="min-h-screen bg-gray-50/50 p-4 sm:p-8">
            {/* Header Section */}
            <div className="max-w-7xl mx-auto mb-8">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center"
                >
                    <h1 className="text-3xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 
                            via-purple-600 to-indigo-600 bg-clip-text text-transparent">
                        Financial Dashboard
                    </h1>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-gray-600">
                        <div className="flex items-center gap-2">
                            <HiOutlineClock className="w-5 h-5" />
                            <span className="font-mono">{currentDateTime}</span>
                        </div>
                    </div>
                </motion.div>

                {/* Time Period Tabs */}
                <div className="mt-8">
                    <div className="flex flex-col space-y-4">
                        <div className="bg-white rounded-2xl shadow-lg p-2">
                            <div className="grid grid-cols-3 gap-2">
                                {timeFilters.map((filter) => (
                                    <motion.button
                                        key={filter.value}
                                        onClick={() => setSelectedPeriod(filter.value)}
                                        className={`
                                                relative px-4 py-3 rounded-xl transition-all
                                                ${selectedPeriod === filter.value
                                                ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg'
                                                : 'text-gray-600 hover:bg-gray-50'
                                            }
                                            `}
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                    >
                                        <span className="relative z-10 text-sm font-medium">
                                            {filter.label}
                                        </span>
                                        {selectedPeriod === filter.value && (
                                            <motion.div
                                                layoutId="activeTab"
                                                className="absolute inset-0 bg-gradient-to-r from-indigo-600 
                                                        to-purple-600 rounded-xl"
                                                initial={false}
                                                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                            />
                                        )}
                                    </motion.button>
                                ))}
                            </div>
                        </div>

                        {/* Period Description */}
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-center text-sm text-gray-600"
                        >
                            {timeFilters.find(f => f.value === selectedPeriod)?.description}
                        </motion.div>

                        {/* Main Stats Cards */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            {/* Income Card */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="bg-white p-6 rounded-2xl shadow-lg"
                            >
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center gap-2">
                                        <div className="p-2 bg-green-100 rounded-lg">
                                            <HiOutlineCash className="w-6 h-6 text-green-600" />
                                        </div>
                                        <h3 className="text-lg font-semibold text-gray-700">Total Income</h3>
                                    </div>
                                    <HiOutlineTrendingUp className="w-6 h-6 text-green-600" />
                                </div>
                                <p className="text-3xl font-bold text-gray-900">
                                    ₹{stats.totalIncome.toLocaleString()}
                                </p>
                            </motion.div>

                            {/* Expenses Card */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.1 }}
                                className="bg-white p-6 rounded-2xl shadow-lg"
                            >
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center gap-2">
                                        <div className="p-2 bg-red-100 rounded-lg">
                                            <HiOutlineCurrencyDollar className="w-6 h-6 text-red-600" />
                                        </div>
                                        <h3 className="text-lg font-semibold text-gray-700">Total Expenses</h3>
                                    </div>
                                    <HiOutlineTrendingDown className="w-6 h-6 text-red-600" />
                                </div>
                                <p className="text-3xl font-bold text-gray-900">
                                    ₹{stats.totalExpense.toLocaleString()}
                                </p>
                            </motion.div>

                            {/* Balance Card */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.2 }}
                                className="bg-white p-6 rounded-2xl shadow-lg"
                            >
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center gap-2">
                                        <div className="p-2 bg-blue-100 rounded-lg">
                                            <HiOutlineScale className="w-6 h-6 text-blue-600" />
                                        </div>
                                        <h3 className="text-lg font-semibold text-gray-700">Net Balance</h3>
                                    </div>
                                    {stats.balance >= 0 ? (
                                        <HiOutlineTrendingUp className="w-6 h-6 text-green-600" />
                                    ) : (
                                        <HiOutlineTrendingDown className="w-6 h-6 text-red-600" />
                                    )}
                                </div>
                                <p className={`text-3xl font-bold ${stats.balance >= 0 ? 'text-green-600' : 'text-red-600'
                                    }`}>
                                    ₹{Math.abs(stats.balance).toLocaleString()}
                                </p>
                            </motion.div>

                            {/* Savings Rate Card */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.3 }}
                                className="bg-white p-6 rounded-2xl shadow-lg"
                            >
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center gap-2">
                                        <div className="p-2 bg-purple-100 rounded-lg">
                                            <HiOutlineChartBar className="w-6 h-6 text-purple-600" />
                                        </div>
                                        <h3 className="text-lg font-semibold text-gray-700">Savings Rate</h3>
                                    </div>
                                    <HiOutlineChartPie className="w-6 h-6 text-purple-600" />
                                </div>
                                <p className="text-3xl font-bold text-gray-900">
                                    {Math.round(stats.savingsRate)}%
                                </p>
                            </motion.div>
                        </div>
                    </div>
                </div>
                {/* Charts Section */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-8">
                    {/* Distribution Chart */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-white p-6 rounded-2xl shadow-lg"
                    >
                        <h3 className="text-lg font-semibold text-gray-700 mb-4">
                            Financial Distribution
                        </h3>
                        <div className="h-[300px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={stats.distribution}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={80}
                                        paddingAngle={5}
                                        dataKey="value"
                                    >
                                        {stats.distribution.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip
                                        formatter={(value: number) => [`₹${value.toLocaleString()}`, '']}
                                    />
                                    <Legend />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    </motion.div>

                    {/* Monthly Trend Chart */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="bg-white p-6 rounded-2xl shadow-lg"
                    >
                        <h3 className="text-lg font-semibold text-gray-700 mb-4">
                            Monthly Trends
                        </h3>
                        <div className="h-[300px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={stats.monthlyData}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="name" />
                                    <YAxis />
                                    <Tooltip
                                        formatter={(value: number) => [`₹${value.toLocaleString()}`, '']}
                                    />
                                    <Legend />
                                    <Bar dataKey="Income" fill="#10B981" />
                                    <Bar dataKey="Expenses" fill="#EF4444" />
                                    <Bar dataKey="Savings" fill="#6366F1" />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </motion.div>
                </div>
                {/* Goals Progress Section */}
                <div className="mt-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                        className="bg-white p-6 rounded-2xl shadow-lg"
                    >
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-lg font-semibold text-gray-700">Financial Goals</h3>
                            <div className="flex items-center gap-2">
                                <HiOutlineFlag className="w-5 h-5 text-indigo-600" />
                                <span className="text-sm text-gray-600">
                                    {goalsProgress.length} Active Goals
                                </span>
                            </div>
                        </div>

                        <div className="grid gap-4">
                            {goalsProgress.map((goal, index) => (
                                <motion.div
                                    key={goal.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    className="p-4 border border-gray-100 rounded-xl hover:border-indigo-100 
                                        transition-colors"
                                >
                                    <div className="flex items-start justify-between mb-2">
                                        <div>
                                            <h4 className="font-medium text-gray-900">{goal.title}</h4>
                                            <p className="text-sm text-gray-500">{goal.description}</p>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <HiOutlineTag className="w-4 h-4 text-indigo-600" />
                                            <span className="text-sm text-gray-600">{goal.goalCategory}</span>
                                        </div>
                                    </div>

                                    <div className="mt-3">
                                        <div className="flex items-center justify-between text-sm mb-1">
                                            <span className="text-gray-600">Progress</span>
                                            <span className="font-medium text-indigo-600">
                                                {Math.round(goal.progress)}%
                                            </span>
                                        </div>
                                        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                animate={{ width: `${goal.progress}%` }}
                                                transition={{ duration: 1, delay: index * 0.1 }}
                                                className="h-full bg-indigo-600 rounded-full"
                                            />
                                        </div>
                                    </div>

                                    <div className="mt-3 flex items-center justify-between text-sm">
                                        <span className="text-gray-600">
                                            Collected: ₹{goal.collected.toLocaleString()}
                                        </span>
                                        <span className="font-medium text-gray-900">
                                            Target: ₹{goal.amount.toLocaleString()}
                                        </span>
                                    </div>

                                    <div className="mt-2 text-sm text-gray-500">
                                        Due: {new Date(goal.date_ms).toLocaleDateString()}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
                {/* Transaction History Section */}
                <div className="mt-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="bg-white p-6 rounded-2xl shadow-lg overflow-hidden"
                    >
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-lg font-semibold text-gray-700">Transaction History</h3>
                            <div className="flex items-center gap-4">
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 rounded-full bg-green-500" />
                                    <span className="text-sm text-gray-600">Income</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 rounded-full bg-red-500" />
                                    <span className="text-sm text-gray-600">Expense</span>
                                </div>
                            </div>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="border-b border-gray-200">
                                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Date & Time</th>
                                        <th className="px-4 py-3 text-right text-sm font-semibold text-gray-600">Amount</th>
                                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Category</th>
                                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Description</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {displayedTransactions.map((transaction, index) => (
                                        <motion.tr
                                            key={`${transaction.type}-${transaction.id}`}
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: index * 0.05 }}
                                            className={`
                        border-b border-gray-100 
                        ${index % 2 === 0 ? 'bg-gray-50/50' : 'bg-white'}
                        hover:bg-gray-50 transition-colors
                    `}
                                        >
                                            <td className="px-4 py-3 text-sm text-gray-600">
                                                {formatDateTime(new Date(transaction.date_ms))}
                                            </td>
                                            <td className={`px-4 py-3 text-sm font-medium text-right
                        ${transaction.type === 'income'
                                                    ? 'text-green-600'
                                                    : 'text-red-600'}`
                                            }>
                                                {transaction.type === 'income' ? '+' : '-'}₹
                                                {Math.abs(transaction.amount).toLocaleString()}
                                            </td>
                                            <td className="px-4 py-3">
                                                <div className="flex items-center gap-2">
                                                    <div
                                                        className={`w-2 h-2 rounded-full 
                                    ${transaction.type === 'income'
                                                                ? 'bg-green-500'
                                                                : 'bg-red-500'}`
                                                        }
                                                    />
                                                    <span className="text-sm text-gray-600">
                                                        {transaction.subCategory}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="px-4 py-3">
                                                <div className="flex flex-col">
                                                    <span className="text-sm font-medium text-gray-900">
                                                        {transaction.title}
                                                    </span>
                                                    <span className="text-xs text-gray-500">
                                                        {transaction.description}
                                                    </span>
                                                </div>
                                            </td>



                                        </motion.tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination Section */}
                        <div className="mt-4 flex items-center justify-between">
                            <p className="text-sm text-gray-600">
                                Showing {displayedTransactions.length} of {transactions.length} transactions
                            </p>
                            {transactions.length > transactionsPerPage && (
                                <button
                                    onClick={() => setShowAllTransactions(!showAllTransactions)}
                                    className="px-4 py-2 text-sm font-medium text-indigo-600 
                                        hover:text-indigo-800 transition-colors"
                                >
                                    {showAllTransactions ? 'Show Less' : 'View All Transactions'}
                                </button>
                            )}
                        </div>
                    </motion.div>
                </div>

            </div>
        </div>
    );
};

export default Dashboard;