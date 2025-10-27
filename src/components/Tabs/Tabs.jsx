import React, { useState } from "react";
import TabContent from "./TabContent";
import aboutData from "../../data/aboutData";
import experienceData from "../../data/experienceData";
import recommendedData from "../../data/recommendedData";

const Tabs = () => {
    const [activeTab, setActiveTab] = useState("about");

    const tabs = [
        { id: "about", label: "About Me", data: aboutData },
        { id: "experience", label: "Experiences", data: experienceData },
        { id: "recommended", label: "Recommended", data: recommendedData },
    ];

    return (
        <div className="bg-gray-800 rounded-2xl p-6 shadow-lg">
            <div className="flex space-x-4 mb-4">
                {tabs.map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`px-4 py-2 rounded-full transition ${activeTab === tab.id
                            ? "bg-gray-700 text-white shadow-inner"
                            : "bg-gray-600 text-gray-300 hover:bg-gray-500"
                            }`}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            <TabContent content={tabs.find(tab => tab.id === activeTab).data} />
        </div>
    );
};

export default Tabs;
