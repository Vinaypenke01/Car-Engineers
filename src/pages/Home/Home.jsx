import React from 'react';
import { Link } from 'react-router-dom';
import { useCars } from '../../context/CarContext';
import CarCard from '../../components/CarCard';
import HeroCarousel from '../../components/HeroCarousel';

const Home = () => {
    const { cars } = useCars();
    const featuredCars = cars.filter(car => car.status === 'available').slice(0, 3);

    return (
        <div className="pb-0">
            {/* Hero Section */}
            <HeroCarousel />

            {/* About Section - Light */}
            <section className="section-light py-20">
                <div className="container mx-auto px-4">
                    <div className="glass-card-light p-8 md:p-12 flex flex-col md:flex-row items-center gap-12">
                        <div className="md:w-1/2">
                            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-primary">Who We Are</h2>
                            <p className="text-textLight mb-4 leading-relaxed">
                                At CarEngineers, we don't just sell cars; we curate experiences. Specializing in high-end performance and luxury vehicles, we ensure every car in our inventory meets the highest standards of quality and performance.
                            </p>
                            <p className="text-textLight leading-relaxed">
                                Our team of expert engineers rigorously inspects every vehicle, guaranteeing that your dream car performs as beautifully as it looks.
                            </p>
                        </div>
                        <div className="md:w-1/2 relative">
                            <div className="absolute inset-0 bg-primary blur-[100px] opacity-20"></div>
                            <img
                                src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=1000"
                                alt="About Us"
                                className="relative rounded-xl shadow-card border border-gray-200 z-10"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Cars - Dark */}
            <section className="section-dark py-20">
                <div className="container mx-auto px-4">
                    <div className="flex justify-between items-end mb-12">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-bold mb-2 text-white">Featured <span className="text-primary">Inventory</span></h2>
                            <p className="text-gray-400">Handpicked for performance and luxury</p>
                        </div>
                        <Link to="/stock" className="hidden md:block text-primary hover:text-white transition-colors">
                            View All Cars →
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {featuredCars.map(car => (
                            <CarCard key={car.id} car={car} />
                        ))}
                    </div>

                    <div className="mt-8 text-center md:hidden">
                        <Link to="/stock" className="text-primary hover:text-white transition-colors">
                            View All Cars →
                        </Link>
                    </div>
                </div>
            </section>

            {/* Testimonials - Light */}
            <section className="section-light py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-dark">Client <span className="text-primary">Stories</span></h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { name: "James Wilson", role: "Entrepreneur", text: "The service at CarEngineers is unmatched. They found me my dream Porsche in pristine condition." },
                            { name: "Sarah Chen", role: "Architect", text: "Professional, transparent, and efficient. The best car buying experience I've ever had." },
                            { name: "Michael Ross", role: "Collector", text: "Their attention to detail is impressive. Every car is a masterpiece." }
                        ].map((testimonial, index) => (
                            <div key={index} className="glass-card-light p-8 relative">
                                <div className="text-primary text-4xl absolute top-4 left-4 opacity-50">"</div>
                                <p className="text-textLight mb-6 relative z-10 pt-4 italic">{testimonial.text}</p>
                                <div>
                                    <h4 className="font-bold text-dark">{testimonial.name}</h4>
                                    <span className="text-sm text-primary">{testimonial.role}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
