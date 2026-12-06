import "./styles.css"

export default function OwlbearPage() {
    return (
        <div className="pageinfo w-full h-full bg-[#f2f2f2] flex">
            <div className="w-full h-full flex grideffectdark filter">
                <div className="grow m-3 border-4 border-dashed flex">
                    <div className="w-1/2 h-3/20 bg-[#f2f2f2] -mb-4 mt-auto -ml-4 border-t-3 border-r-3 flex-col">
                        <div className="h-1/2 w-full border-b-3"><div className="w-1/3 h-full border-r-3 flex"><p className="font-[grapeSoda] m-auto text-2xl">2026/27</p></div></div>
                        <p className="font-[grapeSoda] m-auto text-2xl text-center">About 3% done</p>
                    </div>
                    <div className="absolute font-[grapeSoda] text-7xl ml-3">owl/bear</div>
                    <div className="w-3xl h-5/6 top-1/6 absolute flex">
                        <div className="w-1/2 h-80 flex">
                            <div className="grow m-5 bg-[#f2f2f2] border-3 border-[#272727] flex basicshadow"><p className="m-auto text-4xl font-[nerdlol]">No image <br /> (yet :3)</p></div>
                        </div>
                        <div className="w-1/2 h-95 flex">
                            <div className="grow m-5 border-3 border-[#272727] bg-[#f2f2f2] font-[nerdlol] p-3 basicshadow">
                                my first shot at a combat robot, specifically one for the antweight class, which limits bots to 1 pound. this might change as i progress, but im currently planning for a bot that can switch between a compact undercutter and midcutter thwack archetype. its projected to cost upwards of $500 CAD ;-;
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}