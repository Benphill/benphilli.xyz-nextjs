"use client"

import "./styles.css"
import Image from "next/image"
import Draggable from 'react-draggable';
import React, { useRef } from 'react';
import { DraggableCore } from 'react-draggable';

export default function portfolio(){

    const nodeRef = useRef(null);

    return(
        <div className="w-full h-screen main bg fixed">
            <div className="casewrapper">
                <div className="caseheader">
                </div>
                <div className="case">
                </div>
            </div>
            {/*<div className="corkboard mr-10 mt-10 ml-auto">
                hi
            </div>*/}
            
            <Draggable nodeRef={nodeRef}>
                <div className="file absolute" id="software" ref={nodeRef}>
                    <img className="fileimg" src="https://cdn.hackclub.com/01a234ef-e887-751b-8062-d6fe05b14251/SoftwareFile.png" alt="File folder labeled 'Software'" width={500} height={450} draggable={false} />
                </div>
            </Draggable>
            <Draggable nodeRef={nodeRef}>
                <div className="file absolute" id="hardware" ref={nodeRef}>
                    <img className="fileimg" src="https://cdn.hackclub.com/01a234ef-d412-70dd-9b10-7e6f0baad887/HardwareFile.png" alt="File folder labeled 'Hardware'" width={500} height={450} draggable={false} />
                </div>
            </Draggable>
        </div>
    )
}