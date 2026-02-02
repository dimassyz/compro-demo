import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4 text-center relative overflow-hidden">
      {/* Decorative Background Element */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-3xl opacity-20"></div>
      </div>

      <h1 className="text-9xl font-black text-slate-800/80 select-none relative z-10">404</h1>
      <h2 className="text-3xl font-bold text-slate-100 mt-4 relative z-10">Page Not Found</h2>
      <p className="text-slate-400 mt-2 max-w-md relative z-10">
        The industrial material you are looking for seems to be missing from our inventory.
      </p>
      
      <Link 
        href="/"
        className="mt-8 px-8 py-3 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-full transition-all hover:scale-105 relative z-10"
      >
        Back to Home
      </Link>
    </div>
  )
}
