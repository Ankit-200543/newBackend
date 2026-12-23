import React from 'react'
import { useState, useEffect } from 'react'
import Header from '../Others/Header'
import TaskListNumber from '../Others/TaskListNumber'
import TaskList from '../TaskList/TaskList'
import { getAllTasks } from '../../services/task.service'
import axios from 'axios'

const EmployeeDashboard = () => {

  const [tasks, setTasks] = useState([])
  useEffect(() => {
    (async () => {
      try {
        const response = await getAllTasks();
        setTasks(response.tasks)
      } catch (err) {
        console.log('something went wrong')
      }
    })()
  }, [])

  return (
    <div className='min-h-screen w-full bg-zinc-950 p-2'>
      <div className='max-w-md mx-auto space-y-6'>
        <Header />
        <TaskListNumber />
        <TaskList tasklist={tasks} />
      </div>
    </div>
  )
}

export default EmployeeDashboard
