import React from "react";

const TabContent = ({ content }) => {
    return (
        <div className="bg-gray-700 p-4 rounded-xl h-48 overflow-y-auto text-sm leading-relaxed">
            {content}
        </div>
    );
};

export default TabContent;
