import "./style.css"
import { db } from "@/src/db"
import { NewSign, SelectSign } from "@/src/db/schema"
import { getAllSigns, getSignsById } from "@/src/queries/selectssigns"

export default async function guestbook() {
    return(
        <div className="w-full h-screen bg-white">
            <div></div>
        </div>
    )
}