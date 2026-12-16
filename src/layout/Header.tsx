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
    <div className="flex items-center justify-around py-4 border-b-2">
      
      <Logo />

      <div className="flex items-end gap-2">
        <div>
          <button 
            type="button" 
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            onClick={() => setIsDark((current) => !current)}
            className="flex rounded-[20%] border-2 border-black p-1 dark:border-white"
          >
            {isDark ? (
              <LightToggleIcon className="h-12 w-12" />
                ) : (
              <DarkToggleIcon className="h-12 w-12" />
            )}
          </button>
        </div>
        
      </div>
    </div>
      
  )
}

export default Header;