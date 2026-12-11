import "./style.css"
import { getAllSigns, getSignsById } from "@/src/queries/selectssigns"

export default async function guestbook() {
    
    let allsigns = getAllSigns();

    return(
        <div className="w-full h-screen bg-white fixed">
            <div className="w-1/2 mr-30 ml-auto mt-30">
                {(await allsigns).map(signSel => (
                    <div>
                        <h1 className="font-[grapeSoda] text-4xl">
                            {signSel.name} <span className="text-gray-500 font-[Typewriter] text-lg">({signSel.timesigned})</span>
                        </h1>
                        <p>
                            {signSel.text}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    )
}