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

                <h2 className="text-lg font-medium">
    How it works
</h2>
<p>
    How I See works out how far out of focus the eye is, then blurs your photo by that amount.
    The results are estimates for an average eye. They can't replace an eye exam.
</p>

<h3 id="how-estimate" className="scroll-mt-4 text-lg font-medium" tabIndex={-1}>
    How the 20/xx estimate works
</h3>
<p>
    20/60 means you have to be 20 feet away to see what most people see from 60 feet. The app combines
    the blur of both directions into one number, B, and then uses Raasch's formula:
</p>
<p className="relative">
    <span aria-hidden="true">
        B = √((first² + second²) ÷ 2)
        <br />
        logMAR = 0.48 + 1.07 × log₁₀(B) + 0.46 × log₁₀(B)²
        <br />
        20/xx, where xx = 20 × 10^logMAR
    </span>
    <span className="sr-only">
        To get B, square the blur of each direction, add the two, divide by 2, and take the square root.
        Then, logMAR is 0.48, plus 1.07 times the base 10 logarithm of B, plus 0.46 times the square of that
        logarithm. The second number in 20/xx is 20 times 10 to the power of logMAR.
    </span>
</p>
<p>
    The formula was made from measurements of nearsighted eyes, and people with the same prescription can
    see quite differently. Source:{" "}
    <a href="https://core.ac.uk/download/78896493.pdf" className="underline">
        Study on how prescription, age and pupil size affect vision without glasses (PDF)
    </a>
</p>

<h3 id="how-age" className="scroll-mt-4 text-lg font-medium" tabIndex={-1}>
    How age works
</h3>
<p>
    Young eyes can focus on close things, and that range shrinks with age. The app uses Hofstetter's
    average, 18.5 − 0.3 × age, and takes half of it, because people can't comfortably use their full range
    for long. That leaves about 5.8 diopters at 23, 1.8 at 50 and almost none after 60.
</p>



<h3 id="how-diopters" className="scroll-mt-4 text-lg font-medium" tabIndex={-1}>
    How diopters work
</h3>
<p>
    Diopters measure focusing power. A minus value means the eye is nearsighted, and a plus value means
    it's farsighted. Looking at something closer needs more focus: 1 ÷ the distance in meters.
</p>
<p>
    Focus needed = diopters + 1 ÷ distance. If that's 0, the photo is sharp. For example, an eye with −2.50
    is sharp at 40 cm, because 1 ÷ 0.4 = 2.5. If the result is above 0, the eye can focus through some or all
    of it, depending on age. If it's below 0, focusing doesn't help. What's left over becomes the blur.
</p>
<p>
    To draw the blur, the app assumes a 4 mm pupil and a photo that covers 60° of your view.
</p>

<h3 id="how-cylinder" className="scroll-mt-4 text-lg font-medium" tabIndex={-1}>
    How cylinder works
</h3>
<p>
    With astigmatism, the eye focuses differently in two directions. The first direction uses the diopters
    value, and the second uses diopters + cylinder. Each one gets its own blur, so the photo smears more in
    one direction than in the other. Focusing moves both together, so it can't remove astigmatism.
</p>

<h3 id="how-axis" className="scroll-mt-4 text-lg font-medium" tabIndex={-1}>
    How axis works
</h3>
<p>
    Axis turns the two directions, from 0 to 180 degrees. It changes where the photo smears, not how much.
    For example, with 0 diopters and a cylinder of −2, an axis of 180 smears the photo up and down, and an
    axis of 90 smears it sideways.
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