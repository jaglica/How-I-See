import { useState, useEffect } from "react";
import Header from "./layout/Header";
import About from "./sections/About";
import ImageEditor from "./editor/imageEditor";
import { EmptyState } from "./sections/EmptyState";
import SidebarMenu from "./sections/SidebarMenu";

const imageStorageKey = "chosen-image";
const getPage = (): "simulator" | "about" => 
  window.location.hash === "#about" ? "about" : "simulator";

function App() {
  const [ page, setPage ] = useState(getPage);
  useEffect(() => {
    const onHashChange = () =>
      setPage(getPage());
    window.addEventListener("hashchange", onHashChange);
    return () =>
      window.removeEventListener("hashchange", onHashChange); 
  }, []);

  // The initializer only reads storage now
  const [imageUrl, setImageUrl] = useState<string | null>(() =>
    sessionStorage.getItem(imageStorageKey)
  );
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState("");

  const loadFile = (file?: File) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Please choose an image file (JPG, PNG, WebP).");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== "string") return;
      const url = reader.result;
      const test = new Image();
      test.onload = () => {
        try {
          sessionStorage.setItem(imageStorageKey, url);
        } catch { // too big for storage, still shows it but doesn't keep it
           sessionStorage.removeItem(imageStorageKey);
        }
        setImageUrl(url);
        setError(null);
        setStatus("Image loaded, controls are ready")
      };
      test.onerror = () => 
        setError("Your browser can't open this image. Try a JPG, PNG or WebP.");
      test.src = url;
    };
      reader.onerror = () => 
    setError("That file couldn't be opened.");
      reader.readAsDataURL(file);
  }
    const removeImg = () => {
      sessionStorage.removeItem(imageStorageKey);
        setImageUrl(null);
        setError(null);
        setStatus("Image removed");
  };

  return (
    <div className="flex min-h-dvh flex-col bg-page text-ink md:h-dvh">
      <Header page={page}/>


    {page === "about" ? (
      <About /> 
    ) :
    (
      <main className="flex w-full flex-col md:min-h-0 md:flex-1 md:flex-row">
        <section
          className={`flex min-w-0 items-center justify-center p-4 md:min-h-0 md:flex-1 md:overflow-hidden ${
            imageUrl ? "bg-stage" : "bg-page"
          }`}
        >
          {imageUrl ? (
            <ImageEditor imageUrl={imageUrl} />
          ) : (
            <EmptyState onFile={loadFile} onSample={() => {}} error={error} />
          )}
        </section>
        
        <SidebarMenu 
                imageUrl={imageUrl} 
                onFile={loadFile} 
                onRemove={removeImg}
                error={error}
                
        />
        <div aria-live="polite" className="sr-only">{status}</div>
      </main>
    )}
      
    </div>
  );
}

export default App;
