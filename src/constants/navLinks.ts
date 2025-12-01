import {
    Home,
    Building2,
    BarChart3,
    UserCircle,
    Settings,
    LogOut,
    UserIcon,
    FileBadge,
} from "lucide-react";

export const ADMIN_NAV_LINKS = [
    {
        name: "Dashboard",
        href: "/dashboard",
        icon: Home,
    },
    {
        name: "Projects",
        href: "/projects",
        icon: Building2,
    },
    {
        name: "Clients",
        href: "/clients",
        icon: UserIcon,
    },
    {
        name: "Complaints",
        href: "/complaints",
        icon: FileBadge,
    },
    {
        name: "Reports",
        href: "/reports",
        icon: BarChart3,
    },
];

export const ADMIN_PROFILE_DROPDOWN = [
    {
        name: "Edit Profile",
        href: "/profile",
        icon: UserCircle,
    },
    {
        name: "Settings",
        href: "/settings",
        icon: Settings,
    },
    {
        name: "Logout",
        href: "/sign-in",
        icon: LogOut,
        isLogout: true,
    },
];
