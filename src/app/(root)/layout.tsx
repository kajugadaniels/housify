import AdminNavbar from "@/components/shared/admin/Navbar";
import React from "react";
import type { ReactNode } from "react";

export default function AdminLayout({
    children,
}: Readonly<{ children: ReactNode }>) {
    return (
        <div
            className="
        relative min-h-screen w-full
        bg-white
        flex flex-col
        overflow-x-hidden
      "
        >
            {/* Main scrollable content area */}
            <main
                className="
          flex-1 w-full
          px-14 sm:px-14 md:px-14 lg:px-14 xl:px-14
          pt-10 sm:pt-10 md:pt-10
          pb-34 sm:pb-34 md:pb-34
          overflow-y-auto
          scroll-smooth
          scrollbar-thin scrollbar-thumb-neutral-300 scrollbar-thumb-rounded-full
        "
            >
                <div className="mx-auto w-full">
                    {children}
                </div>
            </main>

            {/* Fixed bottom navbar (does not move) */}
            <AdminNavbar />
        </div>
    );
}
