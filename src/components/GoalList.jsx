import { useEffect } from 'react'

const GoalList = ({ goals, toggleComplete, deleteGoal }) => {
  // Add staggered animation delays
  useEffect(() => {
    const items = document.querySelectorAll('.goal-list li')
    items.forEach((item, index) => {
      item.style.animationDelay = `${index * 0.1}s`
    })
  }, [goals])

  return (
    <div className="goal-list">
      {goals.length === 0 ? (
        <p className="no-goals">✨ Your goals will appear here ✨</p>
      ) : (
        <ul>
          {goals.map(goal => (
            <li 
              key={goal.id} 
              className={goal.completed ? 'completed' : ''}
            >
              <span onClick={() => toggleComplete(goal.id)}>
                {goal.text}
              </span>
              <button 
                onClick={() => deleteGoal(goal.id)}
                aria-label="Delete goal"
                className="delete-btn"
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default GoalList