// ============================================================
// Shared Components — Rakesh Mali Portfolio (Frameblox Site)
// Plain JS (React.createElement) — NO Babel/JSX required
// Load as: <script src="shared_components.js"></script>
// ============================================================
(function () {
    'use strict';

    var h = React.createElement;
    var useState = React.useState;
    var useEffect = React.useEffect;
    var useRef = React.useRef;
    var motion = window.Motion.motion;
    var AnimatePresence = window.Motion.AnimatePresence;

    var CALENDLY_LINK = 'https://calendly.com/rakeshmali46529/30min';
    window.CALENDLY_LINK = CALENDLY_LINK;

    // ── 1. Custom Cursor ──────────────────────────────────────────
    var CustomCursor = function () {
        var ref = useRef(null);
        var hiddenState = useState(true);
        var hidden = hiddenState[0];
        var setHidden = hiddenState[1];

        useEffect(function () {
            if (window.matchMedia('(pointer: coarse)').matches) return;
            var move = function (e) {
                setHidden(false);
                if (ref.current) {
                    ref.current.style.transform = 'translate3d(' + e.clientX + 'px,' + e.clientY + 'px,0)';
                }
            };
            window.addEventListener('mousemove', move, { passive: true });
            document.addEventListener('mouseleave', function () { setHidden(true); });
            document.addEventListener('mouseenter', function () { setHidden(false); });
            return function () { window.removeEventListener('mousemove', move); };
        }, []);

        if (hidden) return null;
        return h('div', {
            ref: ref,
            className: 'fixed top-0 left-0 w-2 h-2 rounded-full bg-orangeAccent pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2'
        });
    };

    // ── 2. Scroll Progress Bar ────────────────────────────────────
    var ScrollProgress = function () {
        var pState = useState(0);
        var p = pState[0];
        var setP = pState[1];

        useEffect(function () {
            var handler = function () {
                var total = document.documentElement.scrollHeight - window.innerHeight;
                if (total > 0) setP((window.scrollY / total) * 100);
            };
            window.addEventListener('scroll', handler, { passive: true });
            return function () { window.removeEventListener('scroll', handler); };
        }, []);

        return h('div', { className: 'fixed top-0 left-0 right-0 h-[3px] bg-orangeAccent/10 z-[100]' },
            h('div', {
                className: 'h-full bg-orangeAccent transition-all duration-150 shadow-[0_0_8px_rgba(255,94,58,0.6)]',
                style: { width: p + '%' }
            })
        );
    };

    // ── 3. Smart Navbar ───────────────────────────────────────────
    var Nav = function (props) {
        var activePage = props.activePage || 'home';
        var scrolledState = useState(false);
        var scrolled = scrolledState[0];
        var setScrolled = scrolledState[1];

        var isDarkState = useState(function() {
            return document.documentElement.classList.contains('dark');
        });
        var isDark = isDarkState[0];
        var setIsDark = isDarkState[1];

        var toggleTheme = function() {
            var next = !isDark;
            setIsDark(next);
            if (next) {
                document.documentElement.classList.add('dark');
                localStorage.theme = 'dark';
            } else {
                document.documentElement.classList.remove('dark');
                localStorage.theme = 'light';
            }
        };

        var pages = [
            { key: 'home',     label: 'Home',     url: 'index.html',    icon: 'fa-solid fa-house' },
            { key: 'about',    label: 'About',    url: 'about.html',    icon: 'fa-solid fa-user' },
            { key: 'services', label: 'Services', url: 'services.html', icon: 'fa-solid fa-wand-magic-sparkles' },
            { key: 'projects', label: 'Projects', url: 'projects.html', icon: 'fa-solid fa-folder-open' },
            { key: 'pricing',  label: 'Pricing',  url: 'pricing.html',  icon: 'fa-solid fa-tag' },
            { key: 'contact',  label: 'Contact',  url: 'contact.html',  icon: 'fa-solid fa-envelope' }
        ];

        useEffect(function () {
            var onScroll = function () { setScrolled(window.scrollY > 420); };
            window.addEventListener('scroll', onScroll, { passive: true });
            return function () { window.removeEventListener('scroll', onScroll); };
        }, []);

        // Top horizontal nav bar
        var topNav = h(motion.nav, {
            key: 'top-nav',
            initial: { opacity: 0, y: -28 },
            animate: { opacity: 1, y: 0 },
            exit:    { opacity: 0, y: -28 },
            transition: { duration: 0.35, ease: 'easeOut' },
            className: 'fixed top-4 z-[60] flex items-center gap-2 px-4 py-2.5 bg-white dark:bg-[#0b0c10]/90 dark:bg-[#050505]/90 border border-black/5 dark:border-white/5 rounded-full backdrop-blur-lg shadow-[0_8px_32px_rgba(15,23,42,0.09)] dark:shadow-none font-mono transition-colors',
            style: { left: 'max(50%, 200px)', right: '16px' }
        },
            // Logo
            h('a', { href: 'index.html', className: 'flex items-center gap-2 shrink-0 text-textDark dark:text-white hover:text-orangeAccent transition-colors' },
                h('img', { src: 'logo.png', alt: 'Logo', className: 'w-7 h-7 rounded-lg object-contain' }),
                h('span', { className: 'hidden xl:inline text-[11px] font-bold uppercase tracking-widest' }, 'Rakesh Mali')
            ),
            // Nav links (lg+)
            h('div', { className: 'hidden lg:flex items-center gap-4 flex-1 justify-center' },
                pages.map(function (p) {
                    var active = activePage === p.key;
                    return h('a', {
                        key: p.key,
                        href: p.url,
                        className: 'relative text-[10px] font-bold uppercase tracking-wider transition-colors py-0.5 whitespace-nowrap ' +
                            (active ? 'text-orangeAccent' : 'text-textMuted dark:text-white/60 hover:text-textDark dark:text-white dark:hover:text-white')
                    },
                        p.label,
                        active ? h(motion.span, {
                            layoutId: 'navUnderline',
                            className: 'absolute -bottom-0.5 left-0 right-0 h-[2px] bg-orangeAccent rounded-full',
                            transition: { type: 'spring', stiffness: 380, damping: 30 }
                        }) : null
                    );
                })
            ),
            // Spacer (pushes CTA right on small screens)
            h('div', { className: 'flex-1 lg:hidden' }),
            // Theme Toggle
            h('button', {
                onClick: toggleTheme,
                className: 'shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/20 text-textDark dark:text-white transition-colors'
            }, h('i', { className: isDark ? 'fa-solid fa-moon text-[11px]' : 'fa-solid fa-sun text-[11px]' })),
            // Book Call CTA
            h('a', {
                href: CALENDLY_LINK,
                target: '_blank',
                rel: 'noopener noreferrer',
                className: 'shrink-0 px-4 py-2 bg-textDark dark:bg-white hover:bg-orangeAccent dark:hover:bg-orangeAccent text-white dark:text-[#050505] dark:hover:text-white rounded-full text-[11px] font-bold uppercase tracking-wider transition-colors whitespace-nowrap flex items-center gap-1 shadow-sm'
            }, 'Book Call ', h('span', { className: 'text-[9px]' }, '↗'))
        );

        // Side vertical icon dock (after scroll)
        var sideNav = h(motion.div, {
            key: 'side-nav',
            initial: { opacity: 0, x: 70 },
            animate: { opacity: 1, x: 0 },
            exit:    { opacity: 0, x: 70 },
            transition: { duration: 0.35, ease: 'easeOut' },
            className: 'fixed right-4 inset-y-0 my-auto h-fit z-[60] flex flex-col gap-1 bg-[#0f172a] border border-white/10 rounded-2xl p-2 shadow-2xl'
        },
            pages.map(function (p) {
                var active = activePage === p.key;
                return h('a', {
                    key: p.key,
                    href: p.url,
                    className: 'relative group flex items-center justify-center w-10 h-10 rounded-xl transition-all duration-200 ' +
                        (active ? 'bg-orangeAccent text-white' : 'text-white/40 hover:text-white'),
                    style: active ? {} : { '--hover-bg': 'rgba(255,255,255,0.08)' }
                },
                    h('i', { className: p.icon + ' text-[13px]' }),
                    // Tooltip
                    h('span', {
                        className: 'absolute right-[calc(100%+10px)] top-1/2 -translate-y-1/2 bg-[#0f172a] border border-white/15 text-white text-[10px] font-mono font-semibold px-2.5 py-1.5 rounded-lg whitespace-nowrap pointer-events-none opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 shadow-xl'
                    }, p.label)
                );
            }),
            // Theme Toggle icon
            h('div', { className: 'border-t border-white/10 mt-0.5 pt-1.5' },
                h('button', {
                    onClick: toggleTheme,
                    className: 'relative group flex items-center justify-center w-10 h-10 rounded-xl transition-all duration-200 text-white/40 hover:text-white',
                    style: { '--hover-bg': 'rgba(255,255,255,0.08)' }
                },
                    h('i', { className: isDark ? 'fa-solid fa-moon text-[13px]' : 'fa-solid fa-sun text-[13px]' }),
                    h('span', {
                        className: 'absolute right-[calc(100%+10px)] top-1/2 -translate-y-1/2 bg-[#0f172a] border border-white/15 text-white text-[10px] font-mono font-semibold px-2.5 py-1.5 rounded-lg whitespace-nowrap pointer-events-none opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 shadow-xl'
                    }, isDark ? 'Dark Mode' : 'Light Mode')
                )
            ),
            // Book Call icon
            h('div', { className: 'border-t border-white/10 mt-0.5 pt-1.5' },
                h('a', {
                    href: CALENDLY_LINK,
                    target: '_blank',
                    rel: 'noopener noreferrer',
                    className: 'relative group flex items-center justify-center w-10 h-10 rounded-xl bg-orangeAccent hover:bg-orange-600 text-white transition-all duration-200'
                },
                    h('i', { className: 'fa-solid fa-calendar-check text-[13px]' }),
                    h('span', {
                        className: 'absolute right-[calc(100%+10px)] top-1/2 -translate-y-1/2 bg-orangeAccent text-white text-[10px] font-mono font-semibold px-2.5 py-1.5 rounded-lg whitespace-nowrap pointer-events-none opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 shadow-xl'
                    }, 'Book Call')
                )
            )
        );

        return h(AnimatePresence, { mode: 'wait' },
            !scrolled ? topNav : sideNav
        );
    };

    // ── 4. Footer ─────────────────────────────────────────────────
    var Footer = function () {
        return h('footer', {
            className: 'bg-[#0b0c10] text-[#8f9aa8] px-4 md:px-8 py-10 relative overflow-hidden text-left'
        },
            // Red crosshairs (+) at the top borders
            h('div', { className: 'absolute top-0 left-8 md:left-16 text-[#801010] text-3xl font-light -translate-y-1/2 bg-[#0b0c10] px-2 select-none' }, '+'),
            h('div', { className: 'absolute top-0 left-1/2 text-[#801010] text-3xl font-light -translate-x-1/2 -translate-y-1/2 bg-[#0b0c10] px-2 hidden md:block select-none' }, '+'),
            h('div', { className: 'absolute top-0 right-8 md:right-16 text-[#801010] text-3xl font-light -translate-y-1/2 bg-[#0b0c10] px-2 select-none' }, '+'),
            h('div', { className: 'absolute top-0 left-0 w-full h-[1px] bg-white dark:bg-[#0b0c10]/10' }), // Top border line

            h('div', { className: 'max-w-7xl mx-auto relative z-10 pt-10' },
                // Upper grid
                h('div', { className: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 items-start mb-12' },
                    // Left: Brand / Intro
                    h('div', { className: 'lg:col-span-5 flex gap-3 group cursor-default' },
                        h('span', { className: 'text-white text-2xl leading-none mt-1 group-hover:rotate-180 transition-transform duration-500' }, '*'),
                        h('div', null,
                            h('div', { className: 'text-white font-mono text-sm md:text-base leading-snug tracking-tight mb-4 group-hover:text-orangeAccent transition-colors duration-500' },
                                'Designing with clarity,', h('br'), 'culture, and craft.'
                            ),
                            h('p', { className: 'text-[#8f9aa8]/60 text-xs font-mono leading-relaxed max-w-sm' },
                                'We Transform Ideas Into Stunning Websites. Elevate your online presence with custom designs and cutting-edge development.'
                            )
                        )
                    ),
                    
                    // Middle: Pages (Platform)
                    h('div', { className: 'lg:col-span-2 space-y-4 font-mono text-xs' },
                        h('h4', { className: 'text-white font-bold uppercase tracking-widest mb-6' }, 'Pages'),
                        ['Home', 'Services', 'Projects', 'Pricing', 'About', 'Contact'].map(function(item) {
                            var linkMap = { 'Home': 'index.html', 'Services': 'services.html', 'Projects': 'projects.html', 'Pricing': 'pricing.html', 'About': 'about.html', 'Contact': 'contact.html' };
                            return h('a', { 
                                key: item, 
                                href: linkMap[item], 
                                className: 'block hover:text-white hover:translate-x-2 transition-all duration-300' 
                            }, item);
                        })
                    ),

                    // Middle 2: Contact Info
                    h('div', { className: 'lg:col-span-3 space-y-4 font-mono text-xs' },
                        h('h4', { className: 'text-white font-bold uppercase tracking-widest mb-6' }, 'Contact Info'),
                        h('a', { href: 'mailto:rakeshmali46529@gmail.com', className: 'block hover:text-white hover:translate-x-2 transition-all duration-300' }, 'rakeshmali46529@gmail.com'),
                        h('a', { href: 'tel:+917600404831', className: 'block hover:text-white hover:translate-x-2 transition-all duration-300' }, '+91 76004 04831') // Phone updated
                    ),

                    // Right: Social & Designed By
                    h('div', { className: 'lg:col-span-2 flex flex-col items-start lg:items-end font-mono text-xs' },
                        h('div', { className: 'flex gap-4 text-white text-lg mb-6 items-center' },
                            h('a', { href: 'https://www.linkedin.com/in/rakeshmali1303/', target: '_blank', rel: 'noopener noreferrer', className: 'hover:text-orangeAccent hover:-translate-y-1 hover:scale-110 transition-all duration-300' }, h('i', { className: 'fa-brands fa-linkedin' })),
                            h('a', { href: 'https://x.com/rakesh_mali03', target: '_blank', rel: 'noopener noreferrer', className: 'hover:text-orangeAccent hover:-translate-y-1 hover:scale-110 transition-all duration-300' }, h('i', { className: 'fa-brands fa-x-twitter' })),
                            h('a', { href: 'https://github.com/RakeshMali003', target: '_blank', rel: 'noopener noreferrer', className: 'hover:text-orangeAccent hover:-translate-y-1 hover:scale-110 transition-all duration-300' }, h('i', { className: 'fa-brands fa-github' })),
                            h('a', { href: 'https://www.fiverr.com/rakesh_intech?public_mode=true', target: '_blank', className: 'flex items-center justify-center w-5 h-5 bg-white dark:bg-[#0b0c10] text-black hover:text-white hover:bg-orangeAccent hover:-translate-y-1 hover:scale-110 transition-all duration-300 rounded-full font-bold text-[10px]' }, 'fi'),
                            h('a', { href: 'https://contra.com/rakesh_mali_omtu97to?r=rakesh_mali_omtu97to', target: '_blank', className: 'flex items-center justify-center w-5 h-5 bg-white dark:bg-[#0b0c10] text-black hover:text-white hover:bg-orangeAccent hover:-translate-y-1 hover:scale-110 transition-all duration-300 rounded-full font-bold text-[10px]' }, 'C')
                        ),
                        h('div', { className: 'text-[#8f9aa8]/60 lg:text-right group cursor-default leading-relaxed' },
                            'Designed by ', h('strong', { className: 'text-white group-hover:text-orangeAccent transition-colors' }, 'Rakesh Mali'), '.'
                        )
                    )
                ),

                // Bottom: Giant Brand + Book Call Button
                h('div', { className: 'flex flex-col xl:flex-row justify-between items-end gap-8 border-t border-white/5 pt-8' },
                    
                    // Giant Text
                    h('div', { className: 'flex flex-col text-left font-display font-black leading-[0.85] tracking-tighter text-[3rem] md:text-[5rem] xl:text-[7rem] select-none w-full group cursor-default' },
                        h('span', { className: 'text-[#e63900] group-hover:translate-x-4 transition-transform duration-700 ease-out' }, 'RAKESH'),
                        h('span', { className: 'text-white group-hover:-translate-x-4 transition-transform duration-700 ease-out' }, 'MALI')
                    ),

                    // Interactive Book Call Button
                    h('div', { className: 'w-full xl:w-[480px] shrink-0 pb-4' },
                        h('a', {
                            href: CALENDLY_LINK,
                            target: '_blank',
                            rel: 'noopener noreferrer',
                            className: 'relative flex items-center justify-between w-full h-14 md:h-20 bg-gradient-to-r from-[#801010] to-[#e63900] rounded-full p-2 group overflow-hidden transition-all shadow-[0_0_40px_rgba(220,38,38,0.2)] hover:shadow-[0_0_60px_rgba(255,94,58,0.4)] border border-white/10 hover:border-white/30'
                        },
                            // Sliding Image
                            h('div', {
                                className: 'absolute left-2 group-hover:left-[calc(100%-3rem)] md:group-hover:left-[calc(100%-4.5rem)] w-10 h-10 md:w-16 md:h-16 z-20 transition-all duration-700 ease-[cubic-bezier(0.87,0,0.13,1)]'
                            },
                                h('img', {
                                    src: 'image.jpg',
                                    alt: 'Book Call',
                                    className: 'w-full h-full rounded-full object-cover group-hover:rotate-[360deg] transition-all duration-700 ease-[cubic-bezier(0.87,0,0.13,1)] shadow-xl'
                                })
                            ),
                            // Sliding Text - Padding adjusts smoothly to shift the text out of the image's way!
                            h('div', {
                                className: 'w-full flex justify-center pl-[3rem] md:pl-[4.5rem] pr-2 group-hover:pl-2 group-hover:pr-[3rem] md:group-hover:pr-[4.5rem] transition-all duration-700 ease-[cubic-bezier(0.87,0,0.13,1)] z-10'
                            },
                                h('span', {
                                    className: 'text-white font-display font-black text-lg md:text-2xl tracking-wide uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)] whitespace-nowrap'
                                }, 'BOOK A CALL')
                            )
                        )
                    )
                ),

                // Copyright
                h('div', { className: 'flex justify-center items-center text-[10px] font-mono text-[#8f9aa8]/40 mt-8 pt-4 border-t border-white/5' },
                    h('div', null, '\u00A9 2026 Rakesh Mali. All rights reserved.')
                )
            )
        );
    };

    // Expose to all pages
    window.SharedComponents = { CustomCursor: CustomCursor, ScrollProgress: ScrollProgress, Nav: Nav, Footer: Footer };

})();
