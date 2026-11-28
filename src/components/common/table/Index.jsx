import clsx from "clsx"

function Table({children,className}) {
  return (
    <div className={clsx("primary-border *:p-2 rounded-xl w-full min-w-0  shadow-md",className)}>
        {children}
    </div>
  )
}

export default Table