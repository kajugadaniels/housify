// src/constants/apartments.ts
export const APARTMENTS = [
    {
        id: "46c165dc-1744-4d2d-a7e5-6429db1d0174",
        title: "Bright 1BR in Downtown",
        location: "Downtown, Kigali",
        image:
            "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200&q=80&auto=format&fit=crop",
        beds: 1,
        baths: 1,
        price: 420,
    },
    {
        id: "acea94a8-a226-401d-af60-8125caa4bbf5",
        title: "Modern Studio with City View",
        location: "Muhima, Kigali",
        image:
            "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80&auto=format&fit=crop",
        beds: 0,
        baths: 1,
        price: 300,
    },
    {
        id: "7cd042a2-3f58-4010-b2cc-5c7317b293ab",
        title: "Family 3BR Near Park",
        location: "Nyarugenge, Kigali",
        image:
            "https://images.unsplash.com/photo-1505691723518-36a73b4c89f7?w=1200&q=80&auto=format&fit=crop",
        beds: 3,
        baths: 2,
        price: 980,
    },
    {
        id: "c87fcd11-b031-4a1f-957f-26a92520d1b7",
        title: "Cozy 2BR - Quiet Street",
        location: "Kicukiro, Kigali",
        image:
            "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=1200&q=80&auto=format&fit=crop",
        beds: 2,
        baths: 1,
        price: 650,
    },
    {
        id: "34766ae8-baf4-4de3-a7b1-da877e52b190",
        title: "Loft Apartment with Terrace",
        location: "Gisenyi",
        image:
            "https://images.unsplash.com/photo-1560448204-0f1b8b9b8c40?w=1200&q=80&auto=format&fit=crop",
        beds: 1,
        baths: 1,
        price: 560,
    },
    // Add more mock apartments as needed (use IDs from your data.json)
];

export function getApartmentsByIds(ids: string[]) {
    return APARTMENTS.filter((a) => ids.includes(a.id));
}
