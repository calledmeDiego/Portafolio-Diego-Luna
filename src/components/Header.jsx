export default function Header() {
    return (
        <div className="w-11/12 max-w-3xl text-center mx-auto h-screen flex flex-col items-center justify-center gap-4">
            <img  alt="" className="rounded-full w-32 mt-8" />
            <h3 className="flex items-end gap-2 text-xl md:text-2xl mb-3 font-courier">
                ¡Hola! Soy<span className="dark:text-yellow-400 text-zinc-900 font-bold">Diego Luna</span>
                <img src="./assets/hand-icon.png" alt="" className="w-6 mb-1" />
            </h3>
            <h1 className="text-3xl sm:text-6xl lg:text-[66px] font-semibold leading-tight tracking-tight text-zinc-900 dark:text-zinc-50">Construyendo experiencias digitales que funcionan.</h1>
            <p className="max-w-2xl mx-auto text-zinc-600 dark:text-zinc-300">Soy un desarrollador Fullstack con experiencia construyendo aplicaciones web completas. Creo código limpio y experiencias de usuario excepcionales.</p>

            <div className="flex flex-col sm:flex-row items-center gap-4 mt-4">
                <a href="#contact"
                    className="px-10 py-2.5 border border-zinc-900/15 rounded-full bg-primary text-zinc-900 flex items-center gap-2 font-courier uppercase transition-colors hover:bg-buttonHover dark:border-zinc-50/10">
                    Contactame<img src="./assets/right-arrow-white.png" alt="" className="w-4 brightness-0" />
                </a>

                {/* <a href="https://drive.google.com/file/d/1hE5hC3NXpmgRtAr1lgS_FlUmrhj55Zaq/view" target="_blank"
                    className="px-10 py-2.5 rounded-full border border-fieldBorder hover:bg-zinc-100 dark:hover:bg-darkHover flex items-center gap-2 bg-white dark:bg-transparent dark:text-zinc-50 font-courier uppercase">
                    Mi CV <img src="./assets/download-icon.png" alt="" className="w-4 dark:invert" />
                </a> */}
            </div>
        </div>
    )
}
