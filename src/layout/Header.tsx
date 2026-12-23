import Logo from "../components/Logo";
import LightToggleIcon from "../components/icons/LightToggleIcon";
import DarkToggleIcon from "../components/icons/DarkToggleIcon";
import { useState } from "react";
import { useEffect } from "react";




function Header({page}: {page: "simulator" | "about" }) {
  const [ isDark, setIsDark] = useState(() => {
  const saved = localStorage.getItem("theme");
  if (saved === "dark") return true;
  if (saved === "light") return false;
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
})

useEffect(() => {
  document.documentElement.classList.toggle("dark", isDark);
  localStorage.setItem("theme", isDark ? "dark" : "light");
}, [isDark]);
  return (
    <header className="flex shrink-0 justify-center border-b border-line bg-sidebar">

      <div className="flex w-full flex-wrap items-center justify-between gap-x-4 px-4 py-2 sm:flex-nowrap sm:px-8 sm:py-3">
        <Logo />

        <nav  aria-label="Main"
            className="order-last flex w-full gap-2 sm:order-0 sm:ml-auto sm:w-auto"
          >
          <a 
            href="/"
            aria-current={page === "simulator" ? "page" : undefined}
            className="inline-flex min-h-11 flex-1 border-b-2 border-transparent pb-1 items-center justify-center rounded-md px-3 hover:bg-panel
                      aria-[current=page]:font-medium
                    aria-[current=page]:border-accent
                    aria-[current=page]:bg-panel
                    
                      sm:flex-none"
          >
            Simulator
          </a>

          <a   
            href="/about"
            aria-current={page === "about" ? "page" : undefined}
            className="inline-flex min-h-11 flex-1 border-b-2 border-transparent pb-1 items-center justify-center rounded-md px-3 hover:bg-panel 
                      aria-[current=page]:font-medium
                      aria-[current=page]:border-accent
                      aria-[current=page]:bg-panel
                      sm:flex-none"
          >
            About How I See
          </a>
        </nav>

      <div className="flex items-end gap-2">
          <button 
            type="button" 
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            onClick={() => setIsDark((current) => !current)}
            className="flex size-11 shrink-0 items-center justify-center rounded-[20%] border border-line bg-raised text-ink"
          >
            {isDark ? (
              <LightToggleIcon className="size-8" />
                ) : (
              <DarkToggleIcon className="size-8" />
            )}
          </button>
        </div>
      </div>

      
    </header>
      
  )
}

export default Header;