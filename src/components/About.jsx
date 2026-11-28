export default function About() {
    const tools = [
        { name: 'vscode', icon: './assets/vscode.png', },
        { name: 'firebase', icon: './assets/firebase.png', },
        { name: 'mongodb', icon: './assets/mongodb.png', },
        { name: 'figma', icon: './assets/figma.png', },
        { name: 'git', icon: './assets/git.png', },
    ];

    const data = [
        {
            name: 'Lenguajes',
            icon1: './assets/code-icon.png',
            icon2: './assets/code-icon-dark.png',
            description: 'Javascript, Typescript, Python, Java, C#, SQL, NoSQL, CSS',
        },
        {
            name: 'Educación',
            icon1: './assets/edu-icon.png',
            icon2: './assets/edu-icon-dark.png',
            description: 'Ing. Software en SENATI',
        },
        {
            name: 'Proyectos',
            icon1: './assets/project-icon.png',
            icon2: './assets/project-icon-dark.png',
            description: 'Construí más de 5 proyectos',
        },
    ];
    return (
        <div id="about" className="w-full px-[12%] py-10 scroll-mt-20 mt-10 sm:mt-4">
            <h4 className="text-center mb-2 text-lg font-courier text-lightAccent dark:text-primary">Introducción</h4>
            <h2 className="text-center text-5xl font-semibold tracking-tight">Acerca de mí</h2>

            <div className="flex w-full flex-col lg:flex-row items-center gap-20 my-20">
                <div className="max-w-max mx-auto relative">
                    <img src='https://images.unsplash.com/photo-1698155864576-f3a45665cdd3?q=80&w=683&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D' alt="" className="w-64 sm:w-80 rounded-3xl max-w-none" />

                    <div className="bg-white w-1/2 aspect-square absolute right-0 bottom-0 rounded-full translate-x-1/4 translate-y-1/3 shadow-soft flex items-center justify-center dark:bg-zinc-800">
                        <img src="./assets/developer-full.png" alt="" className="w-full rounded-full animate-spin_slow" />
                        <img src="./assets/dev-icon.png" alt="" className="w-1/2 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 " />
                    </div>
                </div>
                <div className="flex-1">
                    <p className="mb-10 max-w-2xl text-zinc-600 dark:text-zinc-300">Soy un desarrollador Fullstack apasionado por crear soluciones digitales. Manejo tanto la lógica y diseño de aplicaciones, lo que me permite construir productos robustos, escalables y centrados en el usuario. Si tienes una idea, puedo ayudarte a convertirla en código.</p>

                    <ul className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl">
                        {data.map((data) => (
                            <li key={data.name} className="border border-zinc-300 bg-white rounded-2xl p-6 cursor-pointer transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:hover:bg-zinc-700/70 duration-500 hover:-translate-y-1">
                                <img src={data.icon1} alt="" className="w-7 mt-3 dark:hidden" />
                                <img src={data.icon2} alt="" className="w-7 mt-3 hidden dark:block" />
                                <h3 className="my-4 font-semibold text-zinc-800 dark:text-zinc-50">{data.name}</h3>
                                <p className="text-zinc-600 text-sm dark:text-zinc-300">{data.description}</p>
                            </li>
                        ))}
                    </ul>
                    <h4 className="my-6 font-courier text-sm uppercase text-lightAccent dark:text-primary">Herramientas que uso</h4>

                    <ul className="flex items-center gap-3 sm:gap-5">
                        {tools.map((tool) => (
                            <li key={tool.name} className="flex items-center justify-center w-12 sm:w-14 aspect-square border border-zinc-300 bg-white dark:bg-zinc-800 dark:border-zinc-700 rounded-xl cursor-pointer transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-700 hover:-translate-y-1 duration-500">
                                <img src={tool.icon} alt={tool.name} className="w-5 sm:w-7" />
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    )
}
