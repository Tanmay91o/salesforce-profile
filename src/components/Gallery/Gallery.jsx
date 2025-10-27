import React, { useState } from "react";
import ImageCard from "./ImageCard";

const Gallery = () => {
    const [images, setImages] = useState([
        "https://picsum.photos/200/150?1",
        "https://picsum.photos/200/150?2",
        "https://picsum.photos/200/150?3",
    ]);

    const handleAddImage = () => {
        const newImage = `https://picsum.photos/200/150?random=${Math.random()}`;
        setImages([...images, newImage]);
    };

    return (
        <div className="bg-gray-800 p-6 rounded-2xl shadow-lg">
            <div className="flex justify-between items-center mb-4">
                <h2 className="bg-gray-700 px-4 py-2 rounded-full font-semibold">Gallery</h2>
                <button
                    onClick={handleAddImage}
                    className="bg-gray-700 px-3 py-1 rounded-lg hover:bg-gray-600 transition"
                >
                    + Add Image
                </button>
            </div>

            <div className="flex overflow-x-auto space-x-4 pb-2">
                {images.map((src, index) => (
                    <ImageCard key={index} src={src} />
                ))}
            </div>
        </div>
    );
};

export default Gallery;
