import {
    ClipboardList,
    Loader,
    CheckCircle,
    Clock,
} from "lucide-react";

export const PROJECT_STATS = [
    { title: "All Projects", value: 128, icon: ClipboardList },
    { title: "Pending", value: 12, icon: Clock },
    { title: "In Progress", value: 34, icon: Loader },
    { title: "Completed", value: 82, icon: CheckCircle },
];

export const PROJECT_LIST = [
    {
        id: 1,
        title: "Luxury Apartments – Downtown",
        status: "In Progress",
        thumbnail: "/bg-auth.jpg",
        description: "High-end apartment project located in the city center.",
    },
    {
        id: 2,
        title: "Riverside Villas",
        status: "Completed",
        thumbnail: "/bg-auth.jpg",
        description: "Exclusive modern villas on the riverside.",
    },
    {
        id: 3,
        title: "Office Tower Renovation",
        status: "Pending",
        thumbnail: "/bg-auth.jpg",
        description: "Full renovation of a 12-floor business tower.",
    },
    {
        id: 4,
        title: "Office Tower Renovation",
        status: "Pending",
        thumbnail: "/bg-auth.jpg",
        description: "Full renovation of a 12-floor business tower.",
    },
];
