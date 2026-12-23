import React from 'react'

/**
 * TaskList — horizontal scrollable list of task cards.
 * No logic changes; only styling updated per minimal design spec.
 */
const TaskList = ({ tasklist }) => {

  // Priority dot color
  const priorityDot = (priority) => {
    switch ((priority || '').toLowerCase()) {
      case 'high':   return 'bg-red-500'
      case 'medium': return 'bg-orange-500'
      case 'low':    return 'bg-zinc-500'
      default:       return 'bg-zinc-500'
    }
  }

  // Format date string — returns null if missing
  const formatDate = (dateStr) => {
    if (!dateStr) return null
    try {
      return new Date(dateStr).toLocaleDateString('en-GB', {
        day: '2-digit', month: 'short', year: 'numeric',
      })
    } catch {
      return dateStr
    }
  }

  // Check if a date is in the past
  const isOverdue = (dateStr) => {
    if (!dateStr) return false
    return new Date(dateStr) < new Date()
  }

  return (
    <div
      id='taskList'
      className='overflow-x-auto w-full flex items-stretch justify-start gap-3 snap-x snap-mandatory scroll-smooth pb-1'
    >
      {tasklist.map((task, index) => {
        const dateLabel = formatDate(task.dueDate || task.date)
        const overdue   = isOverdue(task.dueDate || task.date)
        const priority  = task.priority || 'High'

        return (
          <div
            key={task.id || index}
            className='flex-shrink-0 flex flex-col justify-between md:w-72 w-[80vw] bg-zinc-900 border border-zinc-800 rounded-xl p-5 snap-start'
          >
            {/* Top row: priority dot + label, due date */}
            <div>
              <div className='flex justify-between items-center'>
                <span className='flex items-center gap-1.5'>
                  <span className={`w-2 h-2 rounded-full flex-shrink-0 ${priorityDot(priority)}`} />
                  <span className='text-xs text-zinc-400'>
                    {priority.charAt(0).toUpperCase() + priority.slice(1)}
                  </span>
                </span>

                {dateLabel && (
                  <span className={`text-xs ${overdue ? 'text-red-400' : 'text-zinc-500'}`}>
                    {dateLabel}
                  </span>
                )}
              </div>

              {/* Title */}
              <h2 className='text-base font-medium text-zinc-50 mt-3'>
                {task.title}
              </h2>

              {/* Description */}
              <p className='text-sm text-zinc-400 mt-1 line-clamp-2'>
                {task.description}
              </p>
            </div>

            {/* Accept button */}
            <button className='w-full mt-5 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-medium py-2.5 rounded-lg transition-colors duration-200 cursor-pointer'>
              Accept the Task
            </button>
          </div>
        )
      })}
    </div>
  )
}

export default TaskList