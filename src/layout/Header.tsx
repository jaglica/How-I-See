import Logo from "../components/Logo";
import LightToggleIcon from "../components/icons/LightToggleIcon";
import DarkToggleIcon from "../components/icons/DarkToggleIcon";
import { useState } from "react";
import { useEffect } from "react";




function Header() {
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
    <header className="flex shrink-0 justify-center border-b-2 border-zinc-500 dark:border-zinc-500">
      
      <div className="flex mx-4 w-full items-center justify-between px-4 py-3">
        <Logo />

      <div className="flex items-end gap-2">
          <button 
            type="button" 
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            onClick={() => setIsDark((current) => !current)}
            className="flex size-11 shrink-0 items-center justify-center rounded-[20%] border-2 border-zinc-600  dark:border-zinc-400"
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