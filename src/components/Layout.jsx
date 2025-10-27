import React from "react";
import Tabs from "./Tabs/Tabs";
import Gallery from "./Gallery/Gallery";

const Layout = () => {
    return (
        <div className="grid grid-cols-2 gap-8 w-full max-w-6xl">
            {/* Left side (empty but responsive) */}
            <div className="hidden md:block"></div>

            {/* Right side */}
            <div className="flex flex-col gap-8">
                <Tabs />
                <Gallery />
            </div>
        </div>
    );
};

export default Layout;
