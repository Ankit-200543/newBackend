import React, { useState } from 'react';

/**
 * TaskListNumber — filter tabs only (counter boxes removed).
 * No logic changes; only styling updated.
 */
const TaskListNumber = () => {
  const [active, setActive] = useState('new');
  const tabs = ['all','new', 'in-progress', 'completed','failed']

  return (
<div id='tabs' className='flex gap-2  w-full p-2 overflow-x-auto'>      
  {tabs.map((tab, index) => (
        <button
          key={index}
          onClick={() => setActive(tab)}
          className={`flex items-baseline px-3 py-1 text-sm transition-colors duration-200 border-2 border-amber-50 rounded-md shrink-0 whitespace-nowrap ${
            active === tab ? 'bg-amber-50 text-black' : 'bg-transparent text-white'
          }`}
        >
          {tab === '' ? 'all' : tab}
        </button>
      ))}
    </div>
  );
};

export default TaskListNumber;