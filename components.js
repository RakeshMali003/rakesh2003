// --- Shared Components for Rakesh Mali Portfolio (Frameblox Site) ---
const { useState, useEffect, useRef } = React;
const { motion, AnimatePresence } = window.Motion;

// Global Calendly Link config - change this variable to update all links
const CALENDLY_LINK = "https://calendly.com/rakeshmali46529/30min";
window.CALENDLY_LINK = CALENDLY_LINK;

// --- 1. Custom Interactive Pointer ---
const CustomCursor = () => {
    const cursorDotRef = useRef(null);
    const [hidden, setHidden] = useState(true);

    useEffect(() => {
        const isTouch = window.matchMedia('(pointer: coarse)').matches;
        if (isTouch) return;

        const onMouseMove = (e) => {
            setHidden(false);
            const { clientX, clientY } = e;
            if (cursorDotRef.current) {
                cursorDotRef.current.style.transform = `translate3d(${clientX}px, ${clientY}px, 0)`;
            }
        };

        const onMouseLeave = () => setHidden(true);
        const onMouseEnter = () => setHidden(false);

        window.addEventListener('mousemove', onMouseMove);
        document.addEventListener('mouseleave', onMouseLeave);
        document.addEventListener('mouseenter', onMouseEnter);

        return () => {
            window.removeEventListener('mousemove', onMouseMove);
            document.removeEventListener('mouseleave', onMouseLeave);
            document.removeEventListener('mouseenter', onMouseEnter);
        };
    }, []);

    if (hidden) return null;

    return (
        <div
            ref={cursorDotRef}
            className="fixed top-0 left-0 w-2 h-2 rounded-full bg-orangeAccent pointer-events-none z-[9999] transition-transform duration-75 ease-out -translate-x-1/2 -translate-y-1/2"
        />
    );
};

// --- 2. Scroll Progress bar ---
const ScrollProgress = () => {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
            if (totalScroll > 0) {
                setProgress((window.scrollY / totalScroll) * 100);
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div className="fixed top-0 left-0 right-0 h-1 bg-orangeAccent/10 z-[100] origin-left">
            <div className="h-full bg-orangeAccent" style={{ width: `${progress}%` }} />
        </div>
    );
};

// --- 3. Curved Floating Nav capsule ---
const Nav = ({ activePage = "home" }) => {
    const pages = [
        { key: "home", label: "Home", url: "index.html" },
        { key: "about", label: "About", url: "about.html" },
        { key: "services", label: "Services", url: "services.html" },
        { key: "projects", label: "Projects", url: "projects.html" },
        { key: "pricing", label: "Pricing", url: "pricing.html" },
        { key: "contact", label: "Contact", url: "contact.html" }
    ];

    return (
        <motion.div 
            initial={{ y: -100, x: "-50%", opacity: 0 }}
            animate={{ y: 0, x: "-50%", opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="fixed top-5 left-1/2 z-50 flex items-center justify-between w-[96%] max-w-[1200px] px-6 md:px-8 py-3.5 bg-white/90 border border-black/5 rounded-full backdrop-blur-md shadow-[0_8px_32px_rgba(15,23,42,0.05)] text-xs font-mono"
        >
            {/* Left: Brand logo & Watermark */}
            <div className="flex items-center gap-3 text-textDark shrink-0">
                <a href="index.html" className="font-bold tracking-widest uppercase flex items-center gap-1.5 hover:text-orangeAccent transition-colors">
                    <span className="w-6 h-6 rounded bg-textDark text-white flex items-center justify-center font-display text-[10px]">RM</span>
                    Rakesh Mali <span className="hidden lg:inline text-textMuted font-normal">| Digital Architect</span>
                </a>
            </div>

            {/* Center: Nav links */}
            <div className="hidden md:flex space-x-4 lg:space-x-6 text-textMuted font-bold uppercase tracking-wider items-center">
                {pages.map((p) => {
                    const isActive = activePage.toLowerCase() === p.key;
                    return (
                        <a 
                            key={p.key} 
                            href={p.url} 
                            className={`transition-colors relative py-1 hover:text-textDark ${
                                isActive ? "text-orangeAccent font-bold" : "text-textMuted"
                            }`}
                        >
                            {p.label}
                            {isActive && (
                                <motion.span 
                                    layoutId="activeUnderline" 
                                    className="absolute bottom-0 left-0 w-full h-[2px] bg-orangeAccent"
                                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                                />
                            )}
                        </a>
                    );
                })}
            </div>

            {/* Right: CTA Booking */}
            <a 
                href={CALENDLY_LINK} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="shrink-0 px-5 py-2.5 bg-textDark hover:bg-orangeAccent text-white hover:text-white rounded-full font-bold uppercase tracking-wider transition-colors flex items-center gap-1.5 whitespace-nowrap"
            >
                Book Call <span className="text-[10px]">↗</span>
            </a>
        </motion.div>
    );
};

// --- 4. Massive Alex Walker Style Footer ---
const Footer = () => {
    return (
        <footer className="bg-[#0b0c10] text-[#8f9aa8] px-4 md:px-8 py-20 relative overflow-hidden border-t border-white/5 text-left">
            <div className="max-w-7xl mx-auto relative z-10">
                
                {/* Upper Section */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
                    
                    {/* Left Brand info */}
                    <div className="lg:col-span-5">
                        <div className="text-white flex items-center gap-2 font-mono text-xs uppercase tracking-widest font-bold mb-4">
                            <span className="w-2.5 h-2.5 bg-orangeAccent rounded-full animate-pulse"></span>
                            Designing with clarity, culture, and craft.
                        </div>
                        <p className="text-[#8f9aa8]/80 text-xs font-mono leading-relaxed max-w-sm">
                            We Transform Ideas Into Stunning Websites. Elevate your online presence with custom designs, seamless user experiences, and cutting-edge development.
                        </p>
                    </div>

                    {/* Middle Pages Navigation */}
                    <div className="lg:col-span-2 space-y-3 font-mono text-xs">
                        <h4 className="text-white uppercase tracking-wider font-bold mb-4">Platform</h4>
                        <a href="index.html" className="block hover:text-orangeAccent transition-colors">Home</a>
                        <a href="services.html" className="block hover:text-orangeAccent transition-colors">Services</a>
                        <a href="projects.html" className="block hover:text-orangeAccent transition-colors">Projects</a>
                        <a href="pricing.html" className="block hover:text-orangeAccent transition-colors">Pricing</a>
                    </div>

                    {/* Middle Contact Info */}
                    <div className="lg:col-span-2 space-y-3 font-mono text-xs">
                        <h4 className="text-white uppercase tracking-wider font-bold mb-4">Company</h4>
                        <a href="about.html" className="block hover:text-orangeAccent transition-colors">About</a>
                        <a href="contact.html" className="block hover:text-orangeAccent transition-colors">Contact</a>
                        <a href="#" className="block hover:text-orangeAccent transition-colors">Privacy Policy</a>
                    </div>

                    {/* Right Socials & Built Info */}
                    <div className="lg:col-span-3 space-y-4 font-mono text-xs text-left lg:text-right">
                        <h4 className="text-white uppercase tracking-wider font-bold mb-4">Social Connect</h4>
                        <div className="flex flex-wrap lg:justify-end gap-3 text-lg text-white">
                            <a href="https://www.linkedin.com/in/rakeshmali1303/" target="_blank" rel="noopener noreferrer" className="hover:text-orangeAccent transition-colors" title="LinkedIn"><i className="fa-brands fa-linkedin"></i></a>
                            <a href="https://x.com/rakesh_mali03" target="_blank" rel="noopener noreferrer" className="hover:text-orangeAccent transition-colors" title="Twitter"><i className="fa-brands fa-x-twitter"></i></a>
                            <a href="https://github.com/RakeshMali003" target="_blank" rel="noopener noreferrer" className="hover:text-orangeAccent transition-colors" title="GitHub"><i className="fa-brands fa-github"></i></a>
                            <a href="https://www.fiverr.com/rakesh_intech?public_mode=true" target="_blank" rel="noopener noreferrer" className="hover:text-orangeAccent transition-colors" title="Fiverr">
                                <span className="text-sm font-black font-display tracking-tighter">fi</span>
                            </a>
                            <a href="https://contra.com/rakesh_mali_omtu97to?r=rakesh_mali_omtu97to" target="_blank" rel="noopener noreferrer" className="hover:text-orangeAccent transition-colors" title="Contra">
                                <span className="text-sm font-black font-display tracking-tighter">C</span>
                            </a>
                            <a href="https://www.freelancer.in/u/rakeshintech1303" target="_blank" rel="noopener noreferrer" className="hover:text-orangeAccent transition-colors" title="Freelancer">
                                <span className="text-sm font-black font-display tracking-tighter">Fr</span>
                            </a>
                        </div>
                        <p className="text-[10px] text-[#8f9aa8]/60 mt-4">
                            Designed by <strong className="text-white">Rakesh Mali</strong>
                        </p>
                    </div>
                </div>

                {/* Lower section containing Big Typography Logo and the Giant Capsule Button */}
                <div className="flex flex-col xl:flex-row justify-between items-center border-t border-white/5 pt-12 gap-8">
                    
                    {/* Alex Walker Style big brand text logotype */}
                    <div className="text-left font-display font-black leading-none text-white tracking-tighter text-5xl md:text-7xl xl:text-8xl select-none">
                        RAKESH <span className="text-orangeAccent">MALI</span>
                    </div>

                    {/* New Design: Red background image capsule booking button */}
                    <a 
                        href={CALENDLY_LINK} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="relative flex items-center justify-center w-full lg:max-w-[480px] h-20 md:h-24 rounded-[3rem] overflow-hidden group interactive border-2 border-red-900/50 shadow-[0_0_40px_rgba(220,38,38,0.2)]"
                    >
                        {/* Background Image with Red Overlay */}
                        <div className="absolute inset-0 z-0">
                            <img 
                                src="image.jpg" 
                                alt="Book Call Background" 
                                className="w-full h-auto object-cover object-[center_30%] group-hover:scale-105 transition-transform duration-1000 min-h-full" 
                            />
                            {/* Deep red tint overlay */}
                            <div className="absolute inset-0 bg-red-800/70 mix-blend-multiply group-hover:bg-red-700/60 transition-colors duration-500"></div>
                            {/* Edge glow overlay */}
                            <div className="absolute inset-0 bg-gradient-to-r from-red-900/90 via-transparent to-red-900/90 pointer-events-none"></div>
                            <div className="absolute inset-0 border-[4px] border-white/5 rounded-[3rem] pointer-events-none"></div>
                            <div className="absolute inset-2 border-[1px] border-white/10 rounded-[2.5rem] pointer-events-none"></div>
                        </div>

                        <span className="relative z-10 text-white font-display font-black text-2xl md:text-3xl tracking-widest select-none uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
                            BOOK A CALL
                        </span>
                    </a>
                </div>

                {/* Under bar copyright */}
                <div className="flex flex-col sm:flex-row justify-between items-center text-[10px] font-mono text-[#8f9aa8]/40 mt-12 gap-4">
                    <div>&copy; 2026 Rakesh Mali. All rights reserved.</div>
                    <div className="flex gap-4">
                        <a href="about.html" className="hover:text-white">About</a>
                        <a href="projects.html" className="hover:text-white">Projects</a>
                        <a href="contact.html" className="hover:text-white">Terms</a>
                    </div>
                </div>

            </div>
        </footer>
    );
};

// Expose shared components to the global window space
window.SharedComponents = { CustomCursor, ScrollProgress, Nav, Footer };
