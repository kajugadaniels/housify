// src/constants/projectDetails.ts
export interface ProjectDetails {
    id: number;
    slug: string;
    title: string;
    shortDescription: string;
    longDescription: string;
    status: "Pending" | "In Progress" | "Completed";
    progress: number; // 0-100
    startDate: string; // ISO
    endDate?: string | null; // ISO
    client: string;
    budget: string;
    address: string;
    coordinates?: { lat: number; lng: number };
    images: string[]; // image paths
    team: { id: number; name: string; role: string; avatar?: string }[];
    milestones: { id: number; title: string; date: string; completed: boolean }[];
    stats: { label: string; value: number }[];
    documents: { id: number; name: string; href: string }[];
}

export const PROJECT_DETAILS: ProjectDetails[] = [
    {
        id: 1,
        slug: "luxury-apartments-downtown",
        title: "Luxury Apartments – Downtown",
        shortDescription: "High-end apartment project located in the city center.",
        longDescription:
            `<p>This is a flagship residential project designed to offer premium urban living. The development includes 120 units across two towers, rooftop amenities, landscaped courtyards, and retail at podium level. The architecture focuses on maximizing daylight and cross-ventilation while offering generous private terraces.</p>
<p>Key features include: high-spec kitchens, energy-efficient glazing, secure underground parking, a residents' lounge, concierge service, and integrated smart-home features. Construction follows a phased approach to reduce community disruption and allow early occupancy for completed wings.</p>
<p><strong>Design notes:</strong></p>
<ul>
  <li>High-performance façade for thermal comfort</li>
  <li>Rainwater harvesting for irrigation</li>
  <li>EV charging in basement parking</li>
</ul>
<p>This page shows the project's progress, team, milestones, images and location.</p>`,
        status: "In Progress",
        progress: 62,
        startDate: "2024-03-18",
        endDate: null,
        client: "UrbanCore Developments Ltd.",
        budget: "$18,500,000",
        address: "12 Central Ave, Downtown City, Country",
        coordinates: { lat: -1.9579, lng: 30.1127 },
        images: [
            "/bg-auth.jpg",
            "/project1-1.jpg",
            "/project1-2.jpg",
            "/project1-3.jpg",
            "/project1-4.jpg",
        ],
        team: [
            { id: 1, name: "Alice Mwangi", role: "Project Manager", avatar: "/avatar1.jpg" },
            { id: 2, name: "John Doe", role: "Lead Architect", avatar: "/avatar2.jpg" },
            { id: 3, name: "Fatima K.", role: "Site Engineer", avatar: "/avatar3.jpg" },
        ],
        milestones: [
            { id: 1, title: "Design sign-off", date: "2024-04-10", completed: true },
            { id: 2, title: "Groundworks", date: "2024-06-01", completed: true },
            { id: 3, title: "Structure (50%)", date: "2024-11-01", completed: false },
            { id: 4, title: "Roof & façade", date: "2025-03-15", completed: false },
        ],
        stats: [
            { label: "All Tasks", value: 128 },
            { label: "Open Issues", value: 9 },
            { label: "Team Members", value: 12 },
            { label: "Subcontractors", value: 6 },
        ],
        documents: [
            { id: 1, name: "Design Pack (v4).pdf", href: "/docs/design-pack-v4.pdf" },
            { id: 2, name: "Permit - City Council.pdf", href: "/docs/permit.pdf" },
        ],
    },

    // Example second project
    {
        id: 2,
        slug: "riverside-villas",
        title: "Riverside Villas",
        shortDescription: "Exclusive modern villas on the riverside.",
        longDescription:
            "<p>Riverside development with private gardens and river access. Focus on landscape integration.</p>",
        status: "Completed",
        progress: 100,
        startDate: "2022-01-10",
        endDate: "2023-12-05",
        client: "Riverside Estates",
        budget: "$4,200,000",
        address: "Riverside Lane, River City",
        coordinates: { lat: -1.9300, lng: 30.0700 },
        images: ["/project2-1.jpg", "/project2-2.jpg", "/project2-3.jpg"],
        team: [
            { id: 4, name: "Mark Spencer", role: "Project Lead", avatar: "/avatar4.jpg" },
            { id: 5, name: "Sally W", role: "Landscape Architect", avatar: "/avatar5.jpg" },
        ],
        milestones: [
            { id: 1, title: "Planning Approval", date: "2022-03-22", completed: true },
            { id: 2, title: "Build complete", date: "2023-12-05", completed: true },
        ],
        stats: [
            { label: "Units", value: 8 },
            { label: "Open Issues", value: 0 },
            { label: "Team Members", value: 6 },
        ],
        documents: [{ id: 1, name: "Handover Pack.pdf", href: "/docs/handover.pdf" }],
    },
];
