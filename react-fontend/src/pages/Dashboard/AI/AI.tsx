import React, { useEffect } from 'react'
import GooglePayButton from './GooglePayButton'
import { GoalDataType } from '../../../types/goal';
import { IncomeDataType } from '../../../types/income';
import { ExpenseCategory, ExpenseDataType } from '../../../types/expense';
import MarkdownRenderer from './Markdown';
import { useUser } from '@clerk/clerk-react';
import { backendURL, MLBackendURL } from '../../../App';
import LoaderComponent from '../../../components/Loader';
import { DummyGoalsData } from '../Goals/DummyGoalData';
import { DummyExpenses } from '../Expenses/DummyExpenses';
import { DummyIncomes } from '../Incomes/DummyIncomes';

type Props = {}

function AI({ }: Props) {
    const [loading, setLoading] = React.useState(false);
    const [error, setError] = React.useState<boolean>(false);
    const [incomePredictions, setIncomePredictions] = React.useState<string>();
    const [expensePredictions, setExpensePredictions] = React.useState<string>();
    const [goalPredictions, setGoalPredictions] = React.useState<string>();
    const { user } = useUser();

    const [goalsList, setGoalsList] = React.useState<GoalDataType[]>([])
    const [incomesData, setIncomesData] = React.useState<IncomeDataType[]>([]);
    const [expensesList, setExpensesList] = React.useState<ExpenseDataType[]>([]);

    async function fetchGoals() {
        try {
            const response = await fetch(`${backendURL}/api/goal/get-goals`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    userId: user?.id,
                }),
            });
            const data = await response.json();
            console.log(data);

            setGoalsList([...data, ...DummyGoalsData].sort((a, b) => b.createdAt - a.createdAt));
            // setLoading(false);

        } catch (error) {
            console.error("Error fetching incomes:", error);
            // setLoading(false);
            setError(true);
        }
    }
    async function fetchExpenses() {
        try {
            const response = await fetch(`${backendURL}/api/expense/get-expenses`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    userId: user?.id,
                }),
            });
            const data = await response.json();
            console.log(data);
            console.log(data.map((expense: any, index: number) => ({
                ...expense,
                id: expense._id,
                userId: index + 1,
                createdAt: new Date(expense.createdAt),
            })));

            setExpensesList([...data, ...DummyExpenses.sort((a, b) => b.createdAt - a.createdAt)]);
            // setLoading(false);

        } catch (error) {
            console.error("Error fetching incomes:", error);
            // setLoading(false);  
            setError(true);
        }
    }
    async function fetchIncomes() {
        try {

            const response = await fetch(`${backendURL}/api/income/get-incomes`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    userId: user?.id,
                }),
            });
            const data = await response.json();
            console.log(data);

            setIncomesData(() => [...data, ...DummyIncomes].sort((a, b) => b.createdAt - a.createdAt));
            // setLoading(false);
        } catch (error) {
            console.error("Error fetching incomes:", error);
            // setLoading(false);
            setError(true);
        }
    }
    useEffect(() => {
        !loading && setLoading(true);
        fetchGoals();
        fetchExpenses();
        fetchIncomes();
    }
        , [user]);
    async function fetchIncomePredictions() {
        try {
            const response = await fetch(`${MLBackendURL}/generate_response`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    text_input: `${JSON.stringify(incomesData)} \n\n\n give me the forecasting of the incomes for the next 3 months, based on the data above. don't give any code only explanation of data, give total income value for each month. don't show any code variable names, give income summary for current scenario and comment on the income position (amounts are in Rupees)`
                }),
            });
            const data = await response.json() as { response: string };
            setIncomePredictions(data.response.split("\n").slice(1).join("\n"));
            console.log("Income Predictions: ", data.response);
        } catch (error) {
            console.error("Error fetching income predictions:", error);
            setError(true);
        }
        setLoading(false);
    }

    async function fetchExpensePredictions() {
        try {
            const response = await fetch("/generate_response", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    text_input: `${JSON.stringify(expensesList)} \n\n\n give me the forecasting of the expenses for the next 3 months, based on the data above. don't give any code only explanation of data. give total expense value for each month. don't show any code variable names, give expense summary for current scenario and comment on the expense position (amounts are in Rupees)`
                }),
            });
            const data = await response.json() as { response: string };
            setExpensePredictions(data.response.split("\n").slice(1).join("\n"));
            console.log("Expense Predictions: ", data.response);
        }
        catch (error) {
            console.error("Error fetching expense predictions:", error);
            setError(true);
        }
        setLoading(false);
    }

    async function fetchGoalPredictions() {
        try {
            const response = await fetch("/generate_response", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    text_input: `${JSON.stringify(goalsList)} \n\n\n give me the excepted date of completion of the goals based on the data above. don't give any code only explanation of data. don't show any code variable names, give goal summary for current scenario and comment on the goal position (amounts are in Rupees) give overdue status and future excepted completion date`
                }),
            });
            const data = await response.json() as { response: string };
            setGoalPredictions(data.response.split("\n").slice(1).join("\n"));
            console.log("Goal Predictions: ", data.response);
        }
        catch (error) {
            console.error("Error fetching goal predictions:", error);
            setError(true);
        }
        setLoading(false);
    }
    useEffect(() => {
        if (incomesData.length > 0) {
            fetchIncomePredictions();
        }
    }, [incomesData]);
    useEffect(() => {
        if (expensesList.length > 0) {
            fetchExpensePredictions();
        }
    }
        , [expensesList]);
    useEffect(() => {
        if (goalsList.length > 0) {
            fetchGoalPredictions();
        }
    }
        , [goalsList]);
    return (
        <div>
            {
                loading && <LoaderComponent text='Loading AI Response...' />
            }
            {incomePredictions && <h3 className='text-2xl font-bold text-center'>Income Predictions</h3>}
            {incomePredictions && <MarkdownRenderer content={incomePredictions} />}
            {expensePredictions && <h3 className='text-2xl font-bold text-center'>Expense Predictions</h3>}
            {expensePredictions && <MarkdownRenderer content={expensePredictions} />}
            {goalPredictions && <h3 className='text-2xl font-bold text-center'>Goal Predictions</h3>}
            {goalPredictions && <MarkdownRenderer content={goalPredictions} />}
        </div>
    )
}

export default AI