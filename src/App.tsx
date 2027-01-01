import { useState, useEffect } from "react";
import type { ReactNode } from "react";
import Header from "./layout/Header";
import About from "./sections/About";
import ImageEditor from "./editor/imageEditor";
import { EmptyState } from "./sections/EmptyState";
import { shrinkImage } from "./utils/shrinkImage";
import { loadControls, saveControls } from "./utils/savedControls";
import SidebarMenu from "./sections/SidebarMenu";
import { samples, type Sample } from "./data/sampleImgs";

export type Eye = { diopters: number; cylinder: number; axis: number };
export type EyeChoice = "both" | "right" | "left";
export type Prescription = { right: Eye; left: Eye; age: number };
const imageStorageKey = "chosen-image";
const getPage = (): "simulator" | "about" => 
  window.location.pathname === "/about" ? "about" : "simulator";

function App() {
    const [saved] = useState(loadControls); // read once, when the app starts
    const [prescription, setPrescription] = useState<Prescription>(
    saved?.prescription ?? {
      right: { diopters: 0, cylinder: 0, axis: 90 },
      left: { diopters: 0, cylinder: 0, axis: 90 },
      age: 23,
    }
  );
  const [ colorVision, setColorVision ] = useState(saved?.colorVision ?? "none");
  const [eye, setEye] = useState<EyeChoice>(saved?.eye ?? "both");
  const [ notSaved, setNotSaved ] = useState(false);
  const [ distanceM, setDistanceM] = useState(
    () =>
      saved?.distanceM ??
      samples.find((s) => s.src === sessionStorage.getItem(imageStorageKey))?.distance ??
      Infinity
  );

  // Save whenever a value changes, so a reload keeps it
  useEffect(() => {
    saveControls({ prescription, eye, distanceM, colorVision });
  }, [prescription, eye, distanceM, colorVision]);
  const [ page, setPage ] = useState(getPage);
  useEffect(() => {
    // Handles clicks on in-app links without reloading the page
  const onClick = (e: MouseEvent) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const link = (e.target as Element).closest("a");
    if (!link || link.origin !== window.location.origin || link.target) return;
    if (link.pathname === window.location.pathname && link.hash) return;
    e.preventDefault();
    window.history.pushState(null,"", link.href);
    setPage(getPage());
  }
    const onPopState = () => 
      setPage(getPage()); // Back and forward buttons 
    
    document.addEventListener("click", onClick);
    window.addEventListener("popstate", onPopState);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("popstate", onPopState); 
    };
  }, []);

  // The initializer only reads storage now
  const [imageUrl, setImageUrl] = useState<string | null>(() =>
    sessionStorage.getItem(imageStorageKey)
  );
  const [error, setError] = useState<ReactNode>(null);
  const [status, setStatus] = useState("");

  const loadFile = (file?: File) => {
    if (!file) return;
    const extension = file.name.split(".").pop()?.toLowerCase() ?? "";
    const isHeicOrTiff =
      ["heic", "heif", "tif", "tiff"].includes(extension) ||
      /image\/(heic|heif|tiff)/.test(file.type);
    const kind = ["heic", "heif", "tif", "tiff"].includes(extension)
      ? extension.toUpperCase()
      : file.type === "image/tiff" ? "TIFF" : "HEIC";

    if (!file.type.startsWith("image/") && !isHeicOrTiff) {
      setError("That file isn't an image. Choose a JPG, PNG, WebP or other image file");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== "string") return;
      const url = reader.result;
      const test = new Image();
      test.onload = () => {
        const small = shrinkImage(test);
        let saved = true;
        try {
          sessionStorage.setItem(imageStorageKey, small);
        } catch { // too big for storage, still shows it but doesn't keep it
           sessionStorage.removeItem(imageStorageKey);
           saved = false;
        }
        setImageUrl(small);
        setNotSaved(!saved);
        setDistanceM(Infinity); // Imported image starts at "Far away"
        setError(null);
        setStatus(saved ? "Image loaded, controls are ready"
          : "Image loaded, controls are ready but the image is too large to keep after reload");
      };
      test.onerror = () =>
        setError(
        isHeicOrTiff
          ? (
          <>
            <strong>{file.name}</strong> is a {kind} file, which this browser can't open.
              Convert it to JPG or PNG and import it again.{" "}
            <a  href="/about#convert-photo" 
                className="underline"
            >
              How to convert existing {kind} files
            </a>
          </>
          ) : (
            <>
            <strong>{file.name}</strong> couldn't be opened in this browser. Try a JPG, PNG or WebP.{" "}
              <a  href="/about#accepted-formats" 
                  className="underline"
              >
                Acceptable image formats 
              </a>
            </>
          )
        ); 
      test.src = url;
    };
      reader.onerror = () => 
      setError("That file couldn't be read. Please try again or choose another file.");
      reader.readAsDataURL(file);
  }

    const loadSample = (sample: Sample) => {
      try{
        sessionStorage.setItem(imageStorageKey, sample.src)
      } catch {
        sessionStorage.removeItem(imageStorageKey);
      } 
      setImageUrl(sample.src);
      setDistanceM(sample.distance); // sample image has it's own distance
      setNotSaved(false);
      setError(null);
      setStatus(`${sample.label} sample loaded, controls are ready`);
    };

    const removeImg = () => {
      sessionStorage.removeItem(imageStorageKey);
        setImageUrl(null);
        setNotSaved(false);
        setError(null);
        setStatus("Image removed");
  };

  return (
    <div className="flex min-h-dvh flex-col bg-page text-ink md:h-dvh">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-50 focus:rounded-md focus:bg-accent focus:px-3 focus:py-2 focus:text-on-accent"
      >
        Skip to main content
      </a>

      <Header page={page}/>

    {page === "about" ? (
      <About /> 
    ) :
    (
      <main className="flex w-full flex-col md:min-h-0 md:flex-1 md:flex-row">
        <section
          className={`flex min-w-0 justify-center p-4 md:min-h-0 md:flex-1 ${
            imageUrl 
            ? "items-center bg-stage max-md:sticky max-md:top-0 max-md:z-10 max-md:p-2 md:overflow-hidden" 
            : "bg-page md:overflow-y-auto"
          }`}
        >
          {imageUrl ? (
            <ImageEditor 
              imageUrl={imageUrl} 
              prescription={prescription} 
              eye={eye}
              distanceM={distanceM}
              colorVision={colorVision}
            />
          ) : (
            <EmptyState 
              onFile={loadFile} 
              onPickSample={loadSample}
              error={error} />
          )}
        </section>
        
        <SidebarMenu 
                imageUrl={imageUrl} 
                onFile={loadFile} 
                onPickSample={loadSample}
                onRemove={removeImg}
                notSaved={notSaved}
                error={error}
                eye={eye}
                prescription={prescription}
                distanceM={distanceM}
                colorVision={colorVision}
                onPrescriptionChange={setPrescription}
                onDistanceChange={setDistanceM}
                onEyeChange={setEye}
                onColorVisionChange={setColorVision}               
        />
        <div aria-live="polite" className="sr-only">{status}</div>
      </main>
    )}
      
    </div>
  );
}

export default App;
