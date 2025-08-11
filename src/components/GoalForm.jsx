import { useRef } from 'react'

const GoalForm = ({ addGoal }) => {
  const inputRef = useRef()

  const handleSubmit = (e) => {
    e.preventDefault()
    const text = inputRef.current.value.trim()
    if (text) {
      addGoal(text)
      inputRef.current.value = ''
    }
  }

  return (
    <form onSubmit={handleSubmit} className="goal-form">
      <input
        type="text"
        ref={inputRef}
        placeholder="What's your goal today?"
        required
        autoFocus
      />
      <button type="submit">Add Goal</button>
    </form>
  )
}

export default GoalForm