'use client'
import { useState, useEffect } from 'react';

type LinkItem = { id: string; label: string };

const links: LinkItem[] = [
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "performance", label: "Performance" },
    { id: "contact", label: "Contact" },
];

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const scrollToId = (id: string) => {
        const el = document.getElementById(id);
        if (!el) return;

        el.scrollIntoView({ behavior: "smooth", block: "start" });
        setIsOpen(false);
    };

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 768) {
                setIsOpen(false);
            }
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => { document.body.style.overflow = ''; };
    }, [isOpen]);

    return (
        <>
            <nav className="fixed top-6 left-1/2 -translate-x-1/2 bg-white/5 backdrop-blur-lg border border-white/10 px-6 py-3 rounded-full z-50 hidden md:flex gap-6 text-sm text-gray-300">
                <a href="/" className="hover:text-white transition">Home</a>
                {links.map((l) => (
                    <a
                        key={l.id}
                        href={`#${l.id}`}
                        onClick={(e) => {
                            e.preventDefault();
                            scrollToId(l.id);
                        }}
                        className="hover:text-white transition"
                    >
                        {l.label}
                    </a>
                ))}
            </nav>

            <button
                onClick={() => setIsOpen(!isOpen)}
                className="cursor-pointer fixed top-6 right-6 z-50 md:hidden bg-white/5 backdrop-blur-lg border border-white/10 p-3 rounded-full transition-all duration-300 hover:bg-white/10"
                aria-label="Toggle menu"
            >
                <div className="w-5 h-4 flex flex-col justify-between">
                    <span
                        className={`block h-0.5 bg-gray-300 rounded transition-all duration-300 origin-center ${isOpen ? 'rotate-45 translate-y-[7px]' : ''
                            }`}
                    />
                    <span
                        className={`block h-0.5 bg-gray-300 rounded transition-all duration-300 ${isOpen ? 'opacity-0 scale-0' : ''
                            }`}
                    />
                    <span
                        className={`block h-0.5 bg-gray-300 rounded transition-all duration-300 origin-center ${isOpen ? '-rotate-45 -translate-y-[7px]' : ''
                            }`}
                    />
                </div>
            </button>

            <div
                className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden transition-opacity duration-300 ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
                    }`}
                onClick={() => setIsOpen(false)}
            />

            <div
                className={`fixed top-0 right-0 h-full w-72 bg-linear-to-b from-gray-900/95 to-black/95 backdrop-blur-xl border-l border-white/10 z-40 md:hidden transition-transform duration-300 ease-out ${isOpen ? 'translate-x-0' : 'translate-x-full'
                    }`}
            >
                <div className="flex flex-col pt-24 px-6">
                    <a
                        href="/"
                        className="py-4 text-lg text-gray-300 hover:text-white transition border-b border-white/10"
                        onClick={() => setIsOpen(false)}
                    >
                        Home
                    </a>
                    {links.map((l, index) => (
                        <a
                            key={l.id}
                            href={`#${l.id}`}
                            onClick={(e) => {
                                e.preventDefault();
                                scrollToId(l.id);
                            }}
                            className="py-4 text-lg text-gray-300 hover:text-white transition border-b border-white/10"
                            style={{
                                animationDelay: `${index * 50}ms`,
                            }}
                        >
                            {l.label}
                        </a>
                    ))}
                </div>
            </div>
        </>
    );
}

export default Navbar;

