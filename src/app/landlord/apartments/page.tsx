import ApartmentsList from "@/components/shared/landloard/apartments/ApartmentsList";
import React from "react";

const LandlordApartment = () => {
    return (
        <div className="py-8">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <div className="mb-6">
                    <h1 className="text-2xl font-semibold text-neutral-900">Your Apartments</h1>
                    <p className="text-sm text-neutral-500 mt-1">
                        Manage your listings — edit, update pricing, or view tenant enquiries.
                    </p>
                </div>

                <ApartmentsList />
            </div>
        </div>
    );
};

export default LandlordApartment;
