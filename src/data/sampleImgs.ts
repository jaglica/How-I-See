export type Sample = {label: string; src: string; thumb: string, distance: number};

export const samples: Sample[] = [
    {label: "Daytime Park", src: "/sampleImg/park.webp", thumb: "/sampleImg/park_thumb.webp", distance: Infinity },
    {label: "Food Menu", src: "/sampleImg/menu.webp", thumb: "/sampleImg/menu_thumb.webp", distance: 0.4},
    {label: "Sunset Road", src: "/sampleImg/sunsetRoad.webp", thumb: "/sampleImg/sunsetRoad_thumb.webp", distance: Infinity},
    {label: "Night Street", src: "/sampleImg/nightStreet.webp", thumb: "/sampleImg/nightStreet_thumb.webp", distance: Infinity},
]