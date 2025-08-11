import { useState } from 'react'
import GoalForm from './components/GoalForm'
import GoalList from './components/GoalList'
import Quote from './components/Quote'

function App() {
  const [goals, setGoals] = useState([])
  
  const addGoal = (goalText) => {
    setGoals([...goals, { 
      id: Date.now(),
      text: goalText, 
      completed: false 
    }])
  }

  const toggleComplete = (id) => {
    setGoals(goals.map(goal => 
      goal.id === id ? { ...goal, completed: !goal.completed } : goal
    ))
  }

  const deleteGoal = (id) => {
    setGoals(goals.filter(goal => goal.id !== id))
  }

  return (
    <div className="app">
      <h1>📝 Daily Goals Tracker</h1>
      <Quote />
      <GoalForm addGoal={addGoal} />
      <GoalList 
        goals={goals} 
        toggleComplete={toggleComplete} 
        deleteGoal={deleteGoal} 
      />
    </div>
  )
}

export default App