import { useEffect, useRef } from 'react'

export default function Navbar() {
    const sideMenuRef = useRef();
    const navRef = useRef();
    const navLinkRef = useRef();

    const openMenu = () => {
        sideMenuRef.current.style.transform = 'translateX(-16rem)';
    }
    const closeMenu = () => {
        sideMenuRef.current.style.transform = 'translateX(16rem)';
    }
    const toggleTheme = () => {

        document.documentElement.classList.toggle('dark');

        if (document.documentElement.classList.contains('dark')) {
            localStorage.theme = 'dark';
        } else {
            localStorage.theme = 'light';
        }
    }

    useEffect(() => {

        window.addEventListener('scroll', () => {
            if (scrollY > 50) {
                navRef.current.classList.add('bg-white', 'bg-opacity-50', 'backdrop-blur-lg', 'shadow-sm', 'dark:bg-darkTheme', 'dark:shadow-white/20');
                navLinkRef.current.classList.remove('bg-white', 'shadow-sm', 'bg-opacity-50', 'dark:border', 'dark:border-white/30', "dark:bg-transparent");
            } else {
                navRef.current.classList.remove('bg-white', 'bg-opacity-50', 'backdrop-blur-lg', 'shadow-sm', 'dark:bg-darkTheme', 'dark:shadow-white/20');
                navLinkRef.current.classList.add('bg-white', 'shadow-sm', 'bg-opacity-50', 'dark:border', 'dark:border-white/30', "dark:bg-transparent");
            }
        })

        // -------- light mode and dark mode -----------

        if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
            document.documentElement.classList.add('dark')
        } else {
            document.documentElement.classList.remove('dark')
        }
    }, [])

    return (
        <>
            <nav ref={navRef} className="w-full fixed px-5 lg:px-8 xl:px-[8%] py-4 flex items-center justify-between z-50 transition-colors">

                <a href="#top">
                    <img src="./assets/marca_claro.png" alt="Logo" className="w-28 cursor-pointer mr-14 dark:hidden" />
                    <img src="./assets/marca_oscuro.png" alt="Logo" className="w-28 cursor-pointer mr-14 hidden dark:block" />
                </a>

                <ul ref={navLinkRef} className="hidden md:flex items-center gap-6 lg:gap-8 rounded-full px-12 py-3 bg-white/80 shadow-sm font-courier text-sm dark:border dark:border-zinc-600 dark:bg-zinc-900/80 ">
                    <li><a className='transition hover:text-lightAccent dark:hover:text-primary' href="#top">Inicio</a></li>
                    <li><a className='transition hover:text-lightAccent dark:hover:text-primary' href="#about">Sobre mí</a></li>
                    <li><a className='transition hover:text-lightAccent dark:hover:text-primary' href="#services">Servicios</a></li>
                    <li><a className='transition hover:text-lightAccent dark:hover:text-primary' href="#work">Mi trabajo</a></li>
                    
                </ul>

                <div className="flex items-center gap-4">
                    <button onClick={toggleTheme}>
                        <img src="./assets/moon_icon.png" alt="" className="w-5 dark:hidden" />
                        <img src="./assets/sun_icon.png" alt="" className="w-5 hidden dark:block" />
                    </button>

                    <a href="#contact" className="hidden lg:flex items-center gap-3 px-8 py-1.5 border border-fieldBorder hover:bg-zinc-100 dark:hover:bg-darkHover rounded-full ml-4 font-courier text-sm dark:border-fieldBorder">
                        Contacto
                        <img src="./assets/arrow-icon.png" alt="" className="w-3 dark:hidden" />
                        <img src="./assets/arrow-icon-dark.png" alt="" className="w-3 hidden dark:block" />
                    </a>

                    <button className="block md:hidden ml-3" onClick={openMenu}>
                        <img src="./assets/menu-black.png" alt="" className="w-6 dark:hidden" />
                        <img src="./assets/menu-white.png" alt="" className="w-6 hidden dark:block" />
                    </button>

                </div>
                {/* -- ----- mobile menu ------  -- */}
                <ul ref={sideMenuRef} className="flex md:hidden flex-col gap-4 py-20 px-10 fixed -right-64 top-0 bottom-0 w-64 z-50 h-screen bg-zinc-50 transition duration-500 font-courier text-zinc-900 dark:bg-darkHover dark:text-zinc-50">

                    <div className="absolute right-6 top-6 cursor-pointer" onClick={closeMenu}>
                        <img src="./assets/close-black.png" alt="" className="w-5 cursor-pointer dark:hidden" />
                        <img src="./assets/close-white.png" alt="" className="w-5 cursor-pointer hidden dark:block" />
                    </div>

                    <li><a href="#top" onClick={closeMenu}>Inicio</a></li>
                    <li><a href="#about" onClick={closeMenu}>Sobre mí</a></li>
                    <li><a href="#services" onClick={closeMenu}>Servicios</a></li>
                    <li><a href="#services" onClick={closeMenu}>Habilidades</a></li>
                    <li><a href="#work" onClick={closeMenu}>Mi trabajo</a></li>
                    <li><a href="#contact" onClick={closeMenu} className="divide-none">Contacto</a></li>
                </ul>
            </nav>
        </>
    )
}
