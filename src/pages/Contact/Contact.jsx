import React from 'react';

const Contact = () => {
    return (
        <div className="container mx-auto px-4 py-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {/* Contact Form */}
                <div>
                    <h1 className="text-4xl font-bold mb-8">Get in <span className="text-neonBlue">Touch</span></h1>
                    <form className="space-y-6 glass-card p-8">
                        <div>
                            <label className="block text-gray-400 mb-2">Name</label>
                            <input type="text" className="input-field" placeholder="Your Name" />
                        </div>
                        <div>
                            <label className="block text-gray-400 mb-2">Email</label>
                            <input type="email" className="input-field" placeholder="your@email.com" />
                        </div>
                        <div>
                            <label className="block text-gray-400 mb-2">Phone</label>
                            <input type="tel" className="input-field" placeholder="+1 (555) 000-0000" />
                        </div>
                        <div>
                            <label className="block text-gray-400 mb-2">Message</label>
                            <textarea className="input-field h-32" placeholder="I'm interested in..."></textarea>
                        </div>
                        <button type="submit" className="btn-primary w-full">Send Message</button>
                    </form>
                </div>

                {/* Contact Info & Map */}
                <div className="space-y-8">
                    <div className="glass-card p-8">
                        <h3 className="text-xl font-bold mb-4 text-neonBlue">Visit Our Showroom</h3>
                        <p className="text-gray-300 mb-2">123 Luxury Lane</p>
                        <p className="text-gray-300 mb-2">Beverly Hills, CA 90210</p>
                        <p className="text-gray-300 mb-6">United States</p>

                        <h3 className="text-xl font-bold mb-4 text-neonBlue">Contact Info</h3>
                        <p className="text-gray-300 mb-2">Phone: +1 (555) 123-4567</p>
                        <p className="text-gray-300">Email: sales@carengineers.com</p>
                    </div>

                    <div className="h-80 rounded-xl overflow-hidden border border-white/10">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3305.715220362685!2d-118.40035638478506!3d34.07623698059946!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2bc04d6d147ab%3A0xd6c7c379fd081ed1!2sBeverly%20Hills%2C%20CA%2090210!5e0!3m2!1sen!2sus!4v1645488723456!5m2!1sen!2sus"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                        ></iframe>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
