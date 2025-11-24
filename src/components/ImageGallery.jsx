import React, { useState } from 'react';

const ImageGallery = ({ images }) => {
    const [selectedIndex, setSelectedIndex] = useState(0);

    const nextImage = () => {
        setSelectedIndex((prev) => (prev + 1) % images.length);
    };

    const prevImage = () => {
        setSelectedIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
    };

    return (
        <div className="space-y-4">
            <div className="relative h-[500px] rounded-xl overflow-hidden border border-white/50 group shadow-card bg-gray-100">
                <img
                    src={images[selectedIndex]}
                    alt="Car Detail"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Navigation Buttons */}
                <button
                    onClick={(e) => { e.stopPropagation(); prevImage(); }}
                    className="absolute top-1/2 left-4 -translate-y-1/2 p-2 rounded-full bg-white/80 hover:bg-white text-primary shadow-lg transition-all opacity-0 group-hover:opacity-100"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                </button>
                <button
                    onClick={(e) => { e.stopPropagation(); nextImage(); }}
                    className="absolute top-1/2 right-4 -translate-y-1/2 p-2 rounded-full bg-white/80 hover:bg-white text-primary shadow-lg transition-all opacity-0 group-hover:opacity-100"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                </button>
            </div>

            <div className="grid grid-cols-5 gap-2">
                {images.map((img, index) => (
                    <div
                        key={index}
                        onClick={() => setSelectedIndex(index)}
                        className={`cursor-pointer rounded-lg overflow-hidden border-2 h-24 transition-all duration-300 ${selectedIndex === index ? 'border-primary ring-2 ring-primary/30' : 'border-transparent hover:border-primary/50'
                            }`}
                    >
                        <img src={img} alt={`Thumbnail ${index + 1}`} className="w-full h-full object-cover" />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ImageGallery;
