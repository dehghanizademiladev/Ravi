import React, { Children } from 'react'

function TableToolbar({children}) {
  return (
    <div className='flex items-center justify-between min-h-16 px-10! border-b border-zinc-200 font-bold text-xl'>
      {children}</div>
  )
}

export default TableToolbar