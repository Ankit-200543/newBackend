import React from 'react'
import Header from '../Others/Header'

const AdminDashboard = () => {
  return (
    <div className='flex flex-col min-h-screen w-full max-w-screen-xl mx-auto px-4 py-5 gap-5'>
      <h1 className='font-heading text-xl font-bold text-zinc-50 sr-only'>
        Admin Dashboard
      </h1>

      <Header />

      {/* Task creation form card */}
      <div className='bg-zinc-900 border border-zinc-700 rounded-2xl p-6 w-full max-w-lg mx-auto flex flex-col gap-5'>

        <h2 className='font-heading text-xl font-bold text-zinc-50'>
          Create a Task
        </h2>

        <form className='flex flex-col gap-4'>
          {/* Task Title */}
          <div className='flex flex-col gap-1.5'>
            <label className='text-xs font-medium text-zinc-400 uppercase tracking-wide'>
              Task Title
            </label>
            <input
              type='text'
              placeholder='e.g. Design a UI component'
              className='
                w-full text-sm text-zinc-50
                bg-zinc-800 border border-zinc-700
                rounded-lg outline-none
                px-3 py-2.5
                placeholder:text-zinc-500
                focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500
                transition-colors duration-200
              '
            />
          </div>

          {/* Description */}
          <div className='flex flex-col gap-1.5'>
            <label className='text-xs font-medium text-zinc-400 uppercase tracking-wide'>
              Description
            </label>
            <textarea
              rows={5}
              defaultValue='Lorem ipsum dolor sit amet consectetur adipisicing elit. Corporis error tempora ducimus animi in vitae tempore voluptates doloremque odio excepturi asperiores molestias, a dolores non doloribus pariatur.'
              className='
                w-full text-sm text-zinc-50
                bg-zinc-800 border border-zinc-700
                rounded-lg outline-none
                px-3 py-2.5
                placeholder:text-zinc-500
                focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500
                transition-colors duration-200
                resize-none
              '
            />
          </div>

          {/* Date */}
          <div className='flex flex-col gap-1.5'>
            <label className='text-xs font-medium text-zinc-400 uppercase tracking-wide'>
              Due Date
            </label>
            <input
              type='date'
              className='
                w-full text-sm text-zinc-50
                bg-zinc-800 border border-zinc-700
                rounded-lg outline-none
                px-3 py-2.5
                focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500
                transition-colors duration-200
                [color-scheme:dark]
              '
            />
          </div>

          {/* Assign To */}
          <div className='flex flex-col gap-1.5'>
            <label className='text-xs font-medium text-zinc-400 uppercase tracking-wide'>
              Assign To
            </label>
            <input
              type='text'
              placeholder='Choose member'
              className='
                w-full text-sm text-zinc-50
                bg-zinc-800 border border-zinc-700
                rounded-lg outline-none
                px-3 py-2.5
                placeholder:text-zinc-500
                focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500
                transition-colors duration-200
              '
            />
          </div>

          {/* Category */}
          <div className='flex flex-col gap-1.5'>
            <label className='text-xs font-medium text-zinc-400 uppercase tracking-wide'>
              Category
            </label>
            <input
              type='text'
              placeholder='Choose category'
              className='
                w-full text-sm text-zinc-50
                bg-zinc-800 border border-zinc-700
                rounded-lg outline-none
                px-3 py-2.5
                placeholder:text-zinc-500
                focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500
                transition-colors duration-200
              '
            />
          </div>

          {/* Submit */}
          <button
            type='submit'
            className='
              w-full mt-1
              bg-emerald-600 hover:bg-emerald-500
              text-white text-sm font-medium font-sans
              py-2.5 rounded-lg
              transition-colors duration-200
              cursor-pointer
            '
          >
            Create Task
          </button>
        </form>
      </div>
    </div>
  )
}

export default AdminDashboard
