export const APARTMENTS = [
    {
        id: "46c165dc-1744-4d2d-a7e5-6429db1d0174",
        title: "Modern Studio Apartment",
        location: "Kigali, Rwanda",
        price: 650,
        beds: 0,
        image: "/apartments/apt1.jpg",
    },
    {
        id: "acea94a8-a226-401d-af60-8125caa4bbf5",
        title: "Luxury Downtown Loft",
        location: "Kigali City Center",
        price: 1200,
        beds: 1,
        image: "/apartments/apt2.jpg",
    },
    {
        id: "7cd042a2-3f58-4010-b2cc-5c7317b293ab",
        title: "Two Bedroom Modern Apartment",
        location: "Remera, Kigali",
        price: 850,
        beds: 2,
        image: "/apartments/apt3.jpg",
    },
    {
        id: "c87fcd11-b031-4a1f-957f-26a92520d1b7",
        title: "Bright & Airy Family Home",
        location: "Kicukiro, Kigali",
        price: 950,
        beds: 3,
        image: "/apartments/apt4.jpg",
    },
    {
        id: "34766ae8-baf4-4de3-a7b1-da877e52b190",
        title: "Furnished Apartment With Balcony",
        location: "Nyarutarama, Kigali",
        price: 1100,
        beds: 2,
        image: "/apartments/apt5.jpg",
    },
    {
        id: "cde4ede2-0bd3-47f2-bacc-e99761a09fa6",
        title: "Green View Apartment",
        location: "Gikondo, Kigali",
        price: 780,
        beds: 1,
        image: "/apartments/apt6.jpg",
    },
    {
        id: "265f5637-d083-4d1a-8b27-d4d970476ae2",
        title: "Luxury Penthouse",
        location: "Rugando, Kigali",
        price: 2000,
        beds: 3,
        image: "/apartments/apt7.jpg",
    },
    {
        id: "c8a6ca3c-1e36-4b5b-8549-ed22a108d947",
        title: "Minimalist Apartment Suite",
        location: "Kanombe, Kigali",
        price: 700,
        beds: 1,
        image: "/apartments/apt8.jpg",
    },
    {
        id: "1e096f31-4674-4361-bf1e-02eae42e3277",
        title: "Garden Side Apartment",
        location: "Gisozi, Kigali",
        price: 820,
        beds: 2,
        image: "/apartments/apt9.jpg",
    },
    {
        id: "9324067b-244c-47fd-b7a3-0a7b8651dfee",
        title: "Elegant Designer Loft",
        location: "Kacyiru, Kigali",
        price: 1400,
        beds: 1,
        image: "/apartments/apt10.jpg",
    },
];

// Utility to get multiple apartments by IDs
export const getApartmentsByIds = (ids: string[]) => {
    return APARTMENTS.filter((apt) => ids.includes(apt.id));
};
