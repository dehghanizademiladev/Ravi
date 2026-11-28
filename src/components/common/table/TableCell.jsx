import React from 'react'

function TableCell({children}) {
  return (
    <div className="flex-1 px-3 shrink text-sm text-center">{children}</div>
  )
}

export default TableCell