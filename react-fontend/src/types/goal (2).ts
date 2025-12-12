export type GoalCategory = 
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

export interface CollectedAmount {
    date_ms: number;
    amount: number;
    _id?: string
}

export interface GoalDataType {
    _id: string;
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
