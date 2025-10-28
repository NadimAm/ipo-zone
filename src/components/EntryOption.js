

import React from 'react'

export default function EntryOption({entries ,setEntries}) {
  return (

    <select className=' h-10 px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 
                   bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 
                   shadow-sm hover:border-blue-500 focus:ring-2 focus:ring-blue-400 
                   focus:outline-none transition '
                   value={entries}
                   onChange={(e)=>{setEntries(Number(e.target.value))}}
                   defaultChecked={50}>
        <option>10</option>
        <option>30</option>
        <option>50</option>
        <option>100</option>
    </select>
  )
}
