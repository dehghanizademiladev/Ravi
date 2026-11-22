
import { Link } from "react-router";

function NotFound() {
  return (
    <main
      dir="rtl"
      className="relative min-h-screen overflow-hidden bg-Background flex items-start justify-center px-5 py-8"
    >
      {/* Background decorations */}
      <div className="absolute -top-30 -right-32 w-80 h-80 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-accent/10 blur-3xl" />

      <div className="relative z-10 w-full max-w-6xl mx-auto grid md:grid-cols-2 items-center gap-12 mt-20">

        {/* Text section */}
        <section className="order-2 md:order-1 text-center md:text-right">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-primary font-bold text-3xl mb-12 font-morabba"
          >
        
            راوی
          </Link>

          <div className="text-accent font-semibold tracking-widest text-sm mb-4">
            THE LOST PAGE
          </div>

          <h1 className="text-8xl md:text-9xl font-black text-primary leading-none mb-6">
            404
          </h1>

          <h2 className="text-2xl md:text-3xl font-bold text-text mb-4">
            این صفحه لابه‌لای کتاب‌ها گم شده!
          </h2>

          <p className="text-[#756F66] text-base md:text-lg leading-9 max-w-lg mx-auto md:mx-0 mb-9">
            انگار کتابی که دنبالش می‌گردی از قفسه افتاده و
            راهش را گم کرده! نگران نباش، هنوز کلی داستان
            خواندنی در راوی منتظر تو هستند.
          </p>

          <div className="flex flex-wrap justify-center md:justify-start gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-xl bg-primary hover:bg-[#115E59] text-white px-7 py-3.5 font-semibold transition-all duration-300 hover:-translate-y-1 shadow-lg shadow-primary/15"
            >
              <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="2">
                <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-6v-7h-4v7H4a1 1 0 0 1-1-1z" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              بازگشت به خانه
            </Link>

            <Link
              to="/bestSeller"
              className="inline-flex items-center gap-2 rounded-xl border border-[#D9CBB7] text-text hover:bg-[#EFE7DA] px-7 py-3.5 font-semibold transition-all duration-300"
            >
              کتاب‌های پرفروش
            </Link>
          </div>
        </section>

        {/* Illustration section */}
        <section className="order-1 md:order-2 relative flex justify-center items-center min-h-80 md:min-h-120">

          {/* Decorative circle */}
          <div className="absolute w-72.5 h-72.5 md:w-105 md:h-105 rounded-full border border-accent/30" />
          <div className="absolute w-60 h-60 md:w-87.5 md:h-87.5 rounded-full border border-dashed border-primary/20" />

          {/* Floating stars */}
          <span className="absolute top-10 right-10 text-accent text-3xl animate-pulse">✦</span>
          <span className="absolute bottom-12 left-12 text-primary text-2xl animate-pulse">✧</span>
          <span className="absolute top-24 left-10 text-accent text-xl">✦</span>

          {/* Book illustration */}
          <div className="relative z-10 w-67.5 h-72.5 md:w-85 md:h-87.5">

            {/* Back book */}
            <div className="absolute top-20 right-5 w-44 h-60 bg-[#8B5E3C] rounded-r-xl rounded-l-md shadow-xl rotate-[-13deg]">
              <div className="absolute inset-y-0 right-4 w-2 bg-accent/70" />
              <div className="absolute inset-4 border border-[#E8D1A0]/40 rounded-md" />
            </div>

            {/* Middle book */}
            <div className="absolute top-16 left-3 w-44 h-60 bg-accent rounded-l-xl rounded-r-md shadow-xl rotate-12">
              <div className="absolute inset-y-0 left-4 w-2 bg-[#8B5E3C]/50" />
              <div className="absolute inset-4 border border-Background/50 rounded-md" />
            </div>

            {/* Main book */}
            <div className="absolute top-12 left-1/2 -translate-x-1/2 w-48 h-64 md:w-52 md:h-72 bg-primary rounded-xl shadow-2xl -rotate-3deg overflow-hidden">
              <div className="absolute inset-3 border border-[#E5D6B7]/50 rounded-lg" />
              <div className="absolute inset-y-0 right-5 w-1 bg-[#E5D6B7]/30" />

              <div className="relative h-full flex flex-col items-center justify-center text-Background">
                <span className="text-5xl font-black">404</span>
                <div className="w-16 h-px bg-accent my-4" />
                <span className="text-xl font-bold">کتاب گمشده</span>
                <span className="text-xs mt-3 tracking-widest text-[#E5D6B7]">
                  RAVI BOOKSTORE
                </span>
              </div>
            </div>

            {/* Floating magnifier */}
            <div className="absolute -bottom-2 right-0 w-20 h-20 rounded-full bg-Background border-[7px] border-accent shadow-xl flex items-center justify-center rotate-[-20deg]">
              <svg viewBox="0 0 24 24" fill="none" className="w-9 h-9 text-primary" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="7" />
                <path d="m16 16 5 5" strokeLinecap="round" />
              </svg>
            </div>
          </div>
        </section>
      </div>

      {/* Footer */}
      <div className="absolute bottom-15 lg:bottom-30 text-center text-xs text-[#9B9184]">
        راوی؛ جایی برای عاشقان کتاب
      </div>
    </main>
  );
}

export default NotFound;
