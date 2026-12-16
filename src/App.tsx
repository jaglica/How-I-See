import { useState } from "react";
import Header from "./layout/Header";
import ImportImg from "./sections/ImportImg";
import OrientationChoice from "./sections/OrientationChoice";
import type { Orientation } from "./sections/OrientationChoice";

function App() {
  const [orientation, setOrientation] = useState<Orientation>("landscape");

  return (
    <div className="min-h-screen bg-white text-zinc-900 dark:bg-zinc-950 dark:border-white dark:text-zinc-100">
      
        <div className="max-w-full">
          <Header />
        </div>
        
      <main>
  
        <div className="max-w-full">
          <div className="flex justify-center pt-10">
            <OrientationChoice orientation={orientation} onChange={setOrientation} />
          </div>

          <div className="flex justify-center  pt-10">
            <div className="flex w-full max-w-lg justify-center px-4 mx-4 py-6 border-2 rounded-2xl">
              <ImportImg orientation={orientation} />
            </div>
          </div>

        </div>

      </main>
      </div>
      
  )
}

export default App
