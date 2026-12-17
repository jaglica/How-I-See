import { useState } from "react";
import type { ChangeEvent } from "react";
import Header from "./layout/Header";
import ImageEditor from "./editor/imageEditor";
import ImportImg from "./sections/ImportImg";

const imageStorageKey = "chosen-image";

function App() {
  const [imageUrl, setImageUrl] = useState<string | null>(() => {
    return sessionStorage.getItem(imageStorageKey);
  });
 

  

  function onFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
      if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== "string") return;
      const result = reader.result;

      try {
        sessionStorage.setItem(imageStorageKey, result);
      } catch {
        sessionStorage.removeItem(imageStorageKey);
      }

      setImageUrl(result);
    };
    reader.readAsDataURL(file);
  }

  return (
    <div className="flex min-h-dvh flex-col bg-white text-zinc-900 md:h-dvh dark:bg-zinc-950 dark:text-zinc-100">
      <Header />

      <main className="flex w-full flex-col md:min-h-0 md:flex-1 md:flex-row">
        <section className="flex min-w-0 items-center justify-center p-4 md:min-h-0 md:flex-1 md:overflow-hidden">
          {imageUrl ? (
            <ImageEditor imageUrl={imageUrl} />
          ) : (
            <div className="flex w-full max-w-lg flex-col items-center gap-6">
              <h1 className="text-center text-xl font-medium">
                Let the world see through your eyes
              </h1>
              <ImportImg
                imageUrl={imageUrl}
                inputId="chooseFileBtn"
                variant="drop"
                onFileChange={onFileChange}
              />
            </div>
          )}
        </section>

        
          <aside className="flex w-full flex-col border md:w-85 md:shrink-0 md:overflow-y-auto">            
            <div
              className="flex flex-col gap-6 p-4 "
             
            >
              <ImportImg
                imageUrl={imageUrl}
                inputId="replaceFileBtn"
                variant="compact"
                onFileChange={onFileChange}
              />
              
              <button 
              className="border items-center"
            >
              Submit
            </button><button 
              className="border items-center"
            >
              Submit
            </button><button 
              className="border items-center"
            >
              Submit
            </button><button 
              className="border items-center"
            >
              Submit
            </button><button 
              className="border items-center"
            >
              Submit
            </button><button 
              className="border items-center"
            >
              Submit
            </button><button 
              className="border items-center"
            >
              Submit
            </button><button 
              className="border items-center"
            >
              Submit
            </button><button 
              className="border items-center"
            >
              Submit
            </button><button 
              className="border items-center"
            >
              Submit
            </button><button 
              className="border items-center"
            >
              Submit
            </button><button 
              className="border items-center"
            >
              Submit
            </button><button 
              className="border items-center"
            >
              Submit
            </button><button 
              className="border items-center"
            >
              Submit
            </button><button 
              className="border items-center"
            >
              Submit
            </button><button 
              className="border items-center"
            >
              Submit
            </button><button 
              className="border items-center"
            >
              Submit
            </button><button 
              className="border items-center"
            >
              Submit
            </button><button 
              className="border items-center"
            >
              Submit
            </button><button 
              className="border items-center"
            >
              Submit
            </button><button 
              className="border items-center"
            >
              Submit
            </button>
            </div>

            
          </aside>
        
      </main>
    </div>
  );
}

export default App;
