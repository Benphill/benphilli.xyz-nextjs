"use client"

import "./styles.css"
import Image from "next/image"
import Draggable from 'react-draggable';
import React, { useRef } from 'react';
import { DraggableCore } from 'react-draggable';
import OwlbearPage from "./owlbear";
let ztrack = 3;

export default function portfolio(){

    const nodeRef = useRef(null);
    const [showHardware, setShowHardware] = React.useState(false);
    

    function handleHardwareClick() {
        setShowHardware(true);
        console.log("hardware clicked")
    }

    function adjustZ({id}: {id: string}) {
        document.getElementById(id)!.style.zIndex = String(ztrack)
        ztrack++
        console.log(ztrack)
    }

    return(
        <div className="w-full h-screen main bg fixed flex">
            <div className="absolute w-[800px] h-[500px] z-{ztrack}" id="owlbear">
                <OwlbearPage />
            </div>
            
            <Draggable nodeRef={nodeRef} onStart={() => adjustZ({id: "owlbear"})}>
                <div className="paper absolute w-[40%] h-[80%] z-{ztrack}">
                    {showHardware && <OwlbearPage />}
                </div>
            </Draggable>
            <Draggable nodeRef={nodeRef} onStart={() => adjustZ({id: "software"})}>
                <div className="file absolute flex" id="software" ref={nodeRef}>
                    <img className="fileimg" src="https://cdn.hackclub.com/01a234ef-e887-751b-8062-d6fe05b14251/SoftwareFile.png" alt="File folder labeled 'Software'" width={500} height={450} draggable={false} />
                </div>
            </Draggable>
            <Draggable nodeRef={nodeRef} onStart={() => adjustZ({id: "hardware"})}>
                <div className="file absolute" id="hardware" ref={nodeRef}>
                    <img className="fileimg" src="https://cdn.hackclub.com/01a234ef-d412-70dd-9b10-7e6f0baad887/HardwareFile.png" alt="File folder labeled 'Hardware'" width={500} height={450} draggable={false} />
                    <div className="flex h-20 w-30 -translate-x-40 font-[grapeSoda] text-5xl place-items-center justify-center ff6-2 cursor-pointer" id="hardwarebutton" onClick={handleHardwareClick}>Open</div>
                </div>
            </Draggable>
            <div className="leftside flex">
                <img src={'/chalk.png'} className="absolute w-30 left-[4%] top-[60%] -rotate-50 z-1"></img>
                <div className="chalkboard bg-[#111111] w-full h-[60%] flex flex-col mb-20 ml-35 mr-35 mt-auto">
                    <a className="text-white ml-3" href="/home">Back Home</a>
                    <div className="grow min-h-0 w-full">
                        <img src="/chalkboardsite.png" alt="chalkboard saying 'My Work :3'" />
                    </div>
                </div>
            </div>
            <div className=" blueprint bg-[#113A99] mr-10 ml-auto mt-10 mb-10 border-4 border-white">
                <div className="grideffect grid">
                    <div className="info mb-0 mt-auto ml-0 mr-auto bg-[#113A99] border-white border-t-4 border-r-4 flex-col">
                        <div className="h-1/2 border-b-4 border-white">
                            <p className="ml-5 mt-auto mb-auto font-[grapeSoda] text-white text-4xl align-middle">
                                Ben ~ Jasper
                            </p>
                        </div>
                        <div className="flex w-full h-1/2">
                            <div className="w-2/3 border-r-4 border-white flex">
                                <p className="align-middle mt-auto mb-auto ml-5 text-white text-xl">cassandra x ankarna</p>
                            </div>
                            <p className="align-middle mt-auto mb-auto ml-5 text-white text-xl">1225</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}