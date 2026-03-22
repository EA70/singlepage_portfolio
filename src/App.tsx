import photo from './assets/hero.jpeg'
import Footer from './components/Footer'


function BackgroundVectors() {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      aria-hidden={true}
    >
 

      <svg
        className="absolute right-[6%] top-[10%] h-44 w-44 text-[#1e3a5f]/28 sm:h-72 sm:w-72"
        viewBox="0 0 200 200"
        fill="none"
      >
        <circle cx="100" cy="100" r="78" stroke="currentColor" strokeWidth="1" />
        <circle cx="100" cy="100" r="52" stroke="currentColor" strokeWidth="0.75" opacity={0.65} />
      </svg>

    </div>
  )
}

function App() {
  return (
    <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden text-center text-stone-600 max-sm:h-full sm:min-h-dvh">
      <BackgroundVectors />

      <main className="relative z-10 flex min-h-0 flex-1 flex-col items-center justify-center gap-1 px-3 py-2 sm:gap-3 sm:px-5 sm:pb-4 sm:pt-8">
        <div className="mb-0 shrink-0 sm:mb-2">
          <img
            src={photo}
            className="aspect-square w-[min(42vw,9.5rem)] rounded-full border-2 border-stone-200 object-cover shadow-[0_6px_12px_-4px_rgba(0,0,0,0.08)] sm:w-[min(250px,55vw)] sm:shadow-[0_10px_15px_-3px_rgba(0,0,0,0.08),0_4px_6px_-2px_rgba(0,0,0,0.04)]"
            width={220}
            height={220}
            alt="Portrait du développeur"
          />
        </div>
        <div className="flex shrink-0 flex-col items-center gap-1 sm:gap-3">
          <h1 className="m-0 max-w-[18ch] bg-gradient-to-br from-[#0f1f35] via-[#1e3a5f] to-[#2a4f7a] bg-clip-text text-[clamp(1.35rem,6.5vw,3.5rem)] font-bold leading-[1.05] tracking-[-0.03em] text-transparent sm:leading-[1.08]">
            Mando Elie
          </h1>
          <span
            className="h-0.5 w-10 rounded-full bg-gradient-to-r from-[#3d5a80] via-[#1e3a5f] to-[#2c5282] shadow-sm shadow-[#1e3a5f]/20 sm:h-1 sm:w-14"
            aria-hidden={true}
          />
        </div>
        <div className="m-0 max-w-[min(100%,24rem)] px-1 text-[clamp(0.625rem,2.6vw,1.125rem)] leading-snug text-stone-600 sm:max-w-2xl sm:px-0 sm:text-base sm:leading-relaxed">
          <p className="m-0 font-medium text-stone-700 sm:text-lg">
            Développeur front-end
          </p>
          <p className="mt-0.5 text-balance text-stone-500 sm:mt-1.5 sm:text-[0.95rem]">
            React · TypeScript · JavaScript · Sass · WordPress · Figma
          </p>
        </div>
      </main>

      <Footer />
      
    </div>
  )
}

export default App
