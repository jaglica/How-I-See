import EyeIcon from "./icons/EyeIcon"
import { onInPageLinkClick, onInPageLinkKeyDown } from "../utils/inPageLinks"


function Logo() {
    return (
        <div >
            <a
                href="#top"
                onClick={onInPageLinkClick}
                onKeyDown={onInPageLinkKeyDown}
                className="inline-flex min-h-11 items-center gap-2 rounded-md py-1 px-1 font-logo"
            >
            <span className="text-xl font-medium ">How </span>
            <span className="sr-only">I</span> 
            <EyeIcon className="h-9 w-9 -translate-y-0.5" />
            <span className="text-xl font-medium ">See</span>   
            </a>
        </div>
    )
}

export default Logo;