import React from "react";

const ImageCard = ({ src }) => {
    return (
        <div className="min-w-[200px] h-[150px] rounded-xl overflow-hidden shadow-md hover:scale-105 transition">
            <img src={src} alt="Gallery" className="w-full h-full object-cover" />
        </div>
    );
};

export default ImageCard;
