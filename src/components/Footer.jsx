export default function Footer() {
    return (
        <div className="mt-20">
            <div className="text-center">
                <a href="#top">
                    <img src="/assets/marca_claro.png" alt="" className="w-36 mx-auto mb-2 dark:hidden" />
                    <img src="/assets/marca_oscuro.png" alt="" className="w-36 mx-auto mb-2 hidden dark:block" />
                </a>


                <div className="w-max flex items-center gap-2 mx-auto font-courier text-sm">
                    <img src="./assets/mail_icon.png" alt="" className="w-5 dark:hidden" />
                    <img src="./assets/mail_icon_dark.png" alt="" className="w-5 hidden dark:block" />

                    <a href="mailto:contact@prebuiltui.com">diegogabo17@gmail.com</a>
                </div>
            </div>
            <div className="text-center sm:flex items-center justify-between border-t border-zinc-300 dark:border-zinc-700 mx-[10%] mt-12 py-3 text-sm text-zinc-600 dark:text-zinc-300">
                <p>© {new Date().getFullYear()} <a href="https://prebuiltui.com">DL</a>. All rights reserved.</p>
                <ul className="flex items-center gap-10 justify-center mt-4 sm:mt-0 font-courier">
                    <li><a target='_blank' href="https://github.com/calledmeDiego">GitHub</a></li>
                    <li><a target='_blank' href="https://www.linkedin.com/in/diego-gabriel-6a5109276/">LinkedIn</a></li>
                </ul>
            </div>
        </div>
    )
}
