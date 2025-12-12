export type IncomeCategoryType = "Salary" | "Investment" | "Other" | "Gift" | "Savings" | string;

export interface IncomeDataType {
    _id: string;
    id: number;
    title: string;
    description: string;
    amount: number;
    date_ms: number;
    category: string;
    userId: string;
    createdAt: number;
    incomeCategory: IncomeCategoryType;
    image: string;
}