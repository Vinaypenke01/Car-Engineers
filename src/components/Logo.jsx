import React from 'react';

const Logo = () => {
    return (
        <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center transform rotate-3 hover:rotate-0 transition-transform duration-300 shadow-soft">
                <span className="text-white font-orbitron font-bold text-xl">C</span>
            </div>
            <div className="flex flex-col">
                <span className="text-xl font-orbitron font-bold text-textMain leading-none">
                    CAR<span className="text-primary">ENGINEERS</span>
                </span>
                <span className="text-[0.6rem] text-textLight tracking-widest uppercase">Premium Auto Sales</span>
            </div>
        </div>
    );
};

export default Logo;
