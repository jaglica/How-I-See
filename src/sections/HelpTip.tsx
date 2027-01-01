import { useId } from "react"; 
import type { Help } from "../data/help";

function HelpTip ({ help }: {help: Help}) {
    const id = useId();

    return (
        <>
        <button 
            type="button"
            popoverTarget={id}
            aria-label={`Help: ${help.topic}`}
            className="relative flex size-4 shrink-0 items-center justify-center rounded-full border border-line bg-raised text-sm text-ink before:absolute before:-inset-2"
        >
            ?
        </button>
        
        <div
            id={id}
            popover="auto"
            className="help-tip rounded-md border border-line bg-raised pt-3 px-2 py-2 text-sm text-ink shadow-lg" 
        >
            <p>{help.text}</p>
            <a 
                href={`/about#${help.aboutId}`}
                className="mt-1 inline-flex min-h-6 items-center text-accent underline"
            >
                {help.linkText}
            </a>

        </div>
        </>
    );
}

export default HelpTip;