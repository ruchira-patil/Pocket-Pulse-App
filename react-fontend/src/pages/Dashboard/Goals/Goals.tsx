import React, { useEffect } from 'react'
import { GoalDataType } from '../../../types/goal'
import GoalsList from './Goal'
import CreateGoalButton from './AddGoalButton'
import { useUser } from '@clerk/clerk-react';
import { backendURL } from '../../../App';
import { DummyGoalsData } from './DummyGoalData';

type Props = {}

function Goals({ }: Props) {
    const { user } = useUser();

    const [goalsList, setGoalsList] = React.useState<GoalDataType[]>([])
    useEffect(() => {
        console.log("Goals List: ", goalsList);
    }
        , [goalsList])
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
        } catch (error) {
            console.error("Error fetching incomes:", error);
        }
    }
    useEffect(() => {
        fetchGoals();
    }
        , [user]);

    async function addGoal(goal: Omit<GoalDataType, "id" | "createdAt">) {
        try {
            const response = await fetch(`${backendURL}/api/goal/create-goal`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    ...goal,
                    userId: user?.id,
                }),
            });
            const data = await response.json();
            console.log(data);
            setGoalsList((prev) => [
                ...prev,
                {
                    ...goal,
                    id: prev.length + 1,
                    createdAt: Date.now(),
                },
            ]);
        } catch (error) {
            console.error("Error adding expense:", error);
        }
    }

    async function updateGoal(goal: GoalDataType) {
        try {
            const response = await fetch(`${backendURL}/api/goal/update-goal/${goal._id}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    ...goal,
                    userId: user?.id,
                }),
            });
            const data = await response.json();
            console.log(data);
        } catch (error) {
            console.error("Error adding expense:", error);
        }
    }
    async function deleteGoal(goal: GoalDataType) {
        try {
            const response = await fetch(`${backendURL}/api/goal/delete-goal/${goal._id}`, {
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
            setGoalsList((prev) => prev.filter((item) => item._id !== goal._id));
        }
        catch (error) {
            console.error("Error deleting expense:", error);
        }
    }
    return (
        <div>
            <CreateGoalButton onCreateGoal={addGoal} />
            <GoalsList goals={goalsList} updateGoals={(newGoals) => {
                setGoalsList(newGoals)
            }} updateGoal={updateGoal} deleteGoal={deleteGoal} />
        </div>
    )
}

export default Goals