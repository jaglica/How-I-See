import ImportImg from "./ImportImg";


type SidebarProps = {
  imageUrl: string | null;
  onFile: (file?: File) => void;
  onRemove: () => void;
  error: string | null;
  // onPickSample: (sample: Sample) => void;
};

function SidebarMenu({imageUrl, onFile, onRemove, error }: SidebarProps) {
    return (
        <aside className="flex w-full flex-col border-t border-line bg-sidebar md:w-85 md:shrink-0 md:border-t-0 md:border-l md:overflow-y-auto">            
            <div
              className="flex flex-col gap-6 p-4 "
             
            > {imageUrl && (
              <ImportImg
                imageUrl={imageUrl}
                inputId="replaceFileBtn"
                variant="compact"
                onFile={onFile}
              />
            )}

            {imageUrl && (
              <button 
              type="button"
              onClick={onRemove}
              className="rounded-md border border-line bg-panel px-3 py-2 text-ink"
            >
              Remove image
            </button>
            )}

            {imageUrl && error && (
              <p
                role="alert"
                className="text-sm font-medium text-danger"              
              >
                  {error}
              </p>
            )}
          </div>

            
          </aside>
          
    )
}

export default SidebarMenu;