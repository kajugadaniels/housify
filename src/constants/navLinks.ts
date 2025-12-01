import {
    Home,
    Building2,
    Users,
    CreditCard,
    BarChart3,
    UserCircle,
    Settings,
    LogOut,
} from "lucide-react";

export const ADMIN_NAV_LINKS = [
    {
        name: "Dashboard",
        href: "/dashboard",
        icon: Home,
    },
    {
        name: "Apartments",
        href: "/apartments",
        icon: Building2,
    },
    {
        name: "Tenants",
        href: "/tenants",
        icon: Users,
    },
    {
        name: "Payments",
        href: "/payments",
        icon: CreditCard,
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
