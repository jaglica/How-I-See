import { useEffect } from "react";

function About() {
    useEffect(() => {
        const target = document.getElementById(window.location.hash.slice(1));
        target?.scrollIntoView();
        target?.focus();
    }, []);
    return (
        <main
            className="w-full p-4 md:min-h-0 md:flex-1 md:overflow-y-auto"
        >
            <div className="mx-auto flex max-w-2xl flex-col gap-6 py-8">
                <h1 className="text-xl font-medium"
                    id="main-content"
                    tabIndex={-1}
                >
                    About How I See
                </h1>

                <p>
                    What the app does?
                </p>

                <h2 className="text-lg font-medium "
                >
                    How It Works?
                </h2>

                <p>
                    Explanation
                </p>

                <h2 id="accepted-formats"
                    className="text-lg font-medium "
                    tabIndex={-1}
                >
                    Acceptable image formats
                </h2>
                <p>
                    How I See opens JPG (also called JPEG), PNG, WebP, GIF, AVIF and BMP images in
                        any browser. iPhones and some Android phones save photos as HEIC (also called HEIF on Samsung devices), and some
                        cameras and scanners save TIFF. Currently only Safari can open those formats, so in
                        other browsers you need to convert the photo first.
                </p>

                <h3 className="text-lg font-medium"
                    id="convert-photo"
                    tabIndex={-1}
                >
                    Convert an existing HEIC, HEIF or TIFF file to JPG (JPEG)
                </h3>
                <p>
                    On Windows, open the photo in the Photos app, choose Save as, and pick JPEG.{" "}
                    On a Mac, open it in Preview, choose File › Export, and pick JPEG.{" "}
                    On a phone, sharing the photo by AirDrop, email or the Gallery app usually sends a JPEG (JPG) copy.  
                    
                </p>

                <h3 className="text-lg font-medium "
                >
                    Save new phone photos as JPG (JPEG)
                </h3>
                    <p>                 
                    On an iPhone, go to Settings › Camera › Formats and choose Most Compatible.
                    Photos you already took stay HEIC, while new photos will then be saved as JPG.
                </p>

                <p>
                    On a Samsung device, open the
                    Settings › Apps › Camera › Camera settings and turn off High
                    efficiency pictures. Photos you already took stay HEIF, while new photos will then be saved as JPG.
                </p>
                
            </div>

        </main>
    );
}

export default About;