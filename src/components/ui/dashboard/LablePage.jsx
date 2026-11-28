import clsx from "clsx"

function LablePage({children,className}) {
  return (
    <div className={clsx("flex text-sm items-center gap-2",className)}>
      <span className="w-full h-0.5 border border-accent/60 text-gray-300 block rounded-2xl"/>
      <div className="w-120 text-center text-accent/80">
      {children}
      </div>
      <span className="w-full h-0.5 border border-accent/60 text-gray-300 block rounded-3xl"/>
    </div>
  )
}

export default LablePage