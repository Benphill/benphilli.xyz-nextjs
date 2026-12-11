import "./style.css"
import Link from "next/link"
import { getAllSigns } from "@/src/queries/selectssigns"


export default function CreditsPage() {
    return (
        <div className="maincredits w-full h-screen fixed flex">
            <div className="creditsborder border-2 border-gray-700">
                <div className="w-full h-8 border-b-2 bg-[#ffffffe6] border-gray-700 flex justify-end">
                    <div className="w-5 h-5 bg-[#a5f869] mt-auto mb-auto mr-3 border-2 border-gray-400"></div>
                    <div className="w-5 h-5 bg-[#f8e569] mt-auto mb-auto mr-3 border-2 border-gray-400"></div>
                    <div className="w-5 h-5 bg-[#ff6c6c] mt-auto mb-auto mr-3 border-2 border-gray-400"></div>
                </div>
                <div className="credits flex-col p-8 pt-4 overflow-y-scroll">
                    <h1 className="font-[grapeSoda] text-6xl text-[#f997f8]">Credits</h1>
                    <h1 className="font-[nerdlol] text-l text-black">These are other resources that I used a lot while making this site, make sure to check them out if you're thinking of making your own! :3</h1>
                    <ul className="mt-5 font-[nerdlol] reslist">
                        <li><Link href="https://littleabyss.nekoweb.org/res2.html" className="underline">little abyss resources</Link><br /> An awesome list of resources for styling (and many other things besides web design) i also took inspiration from the main site itself</li>
                        <li><Link href="https://www.w3schools.com/css/default.asp" className="underline">just all of w3schools css</Link><br /> I can't count how may times I had to reference this for the most basic stuff</li>
                        <li><Link href="https://react.dev/learn/adding-interactivity" className="underline">react interactivity docs</Link><br /> As this was my first time really trying javascript these docs were sooo helpful</li>
                        <li><Link href="https://nekoweb.org/explore" className="underline">nekoweb</Link><br /> I got so many ideas just scrolling through all these amazing websites</li>
                        <li><Link href="https://beaus-silly-folder.nekoweb.org/pages/resources/resources" className="underline">beaus silly folder resources</Link><br /> A great site in general, but with really useful resources for graphics and styling</li>
                    </ul>
                    <h1 className="font-[grapeSoda] text-6xl mt-5 text-[#f997f8]">Fonts Used</h1>
                    <ul className="mt-5 font-[nerdlol] reslist">
                        <li><Link href="https://github.com/NikSneMC/JetBrainsMono-Nerd-Font" className="underline text-3xl">Jetbrains Mono Nerd Font</Link></li>
                        <li><Link href="https://www.dafont.com/grapesoda-2.font" className="underline font-[grapeSoda] text-4xl">Grape Soda</Link><br /> by jeti</li>
                        <li><Link href="https://react.dev/learn/adding-interactivity" className="underline font-[typewriter] text-3xl">XTypewriter</Link></li>
                    </ul>
                </div>
            </div>
        </div>
    )
}