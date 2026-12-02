import { Task } from '../types/Task';
import { useReducer } from 'react';
import { useState } from 'react';

type tasksAction =
  | { type: 'ADD_TASK'; text: string }
  | { type: 'TOGGLE_TASK'; id: number }
  | { type: 'REMOVE_TASK'; id: number }

function taskReducer(state: Task[], action: tasksAction) {
  switch (action.type) {
    case 'ADD_TASK':
      return [
        {
          id: Date.now(),
          text: action.text,
          completed: 0
        },
        ...state,
      ]
    case 'TOGGLE_TASK':
      return state.map((task) =>
        task.id === action.id ? 
      { ...task,
           completed: task.completed === 0 ? 1 : 0 } 
           : task
      )

    case 'REMOVE_TASK':
      return state.filter((task) => task.id !== action.id)

    default:
      return state
  }
}

export default function useTodos() {

  const [input, setInput] = useState<string>('')

  const [tasks, dispatch] = useReducer(taskReducer, [])

  const addTask = () => {
    if (!input.trim()) return

    dispatch({
      type: 'ADD_TASK',
      text: input.trim()
    })
    setInput('')
  }

  const toggleTask = (id: number) => {
    dispatch({
      type: 'TOGGLE_TASK',
      id
    })
  }

  const removeTask = (id: number) => {
    dispatch({
      type: 'REMOVE_TASK',
      id
    })
  }

  return { input, setInput, tasks, addTask, toggleTask, removeTask }
}
