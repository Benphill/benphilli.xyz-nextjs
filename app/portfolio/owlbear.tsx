import "./styles.css"

export default function OwlbearPage() {
    return (
        <div className="pageinfo w-full h-full bg-[#f2f2f2] flex">
            <div className="grow m-3 border-4 border-dashed flex">
                <div className="w-1/2 h-3/20 bg-[#f2f2f2] -mb-4 mt-auto -ml-4 border-t-3 border-r-3 flex-col">
                    <div className="h-1/2 w-full border-b-3"><div className="w-1/3 h-full border-r-3 flex"><p className="font-[grapeSoda] m-auto text-2xl">2026/27</p></div></div>
                    <p className="font-[grapeSoda] m-auto text-2xl text-center">About 3% done</p>
                </div>
                <div className="absolute font-[grapeSoda] text-5xl ml-3">owl/bear</div>
                <div className="w-[768px] h-5/6 top-1/6 absolute flex">
                    <div className="w-1/2 h-80 flex">
                        <div className="grow m-5 bg-gray-200"></div>
                    </div>
                    <div className="w-1/2 h-95 flex">
                        <div className="grow m-5 bg-amber-500"></div>
                    </div>
                </div>
            </div>
            
        </div>
    )
}