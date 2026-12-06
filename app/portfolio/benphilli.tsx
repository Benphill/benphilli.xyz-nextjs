import "./styles.css"

export default function WebsitePage() {
    return (
        <div className="pageinfo w-full h-full bg-[#f2f2f2] flex">
            <div className="w-full h-full flex grideffectdark filter">
                <div className="grow m-3 border-4 border-dashed flex">
                    <div className="w-1/2 h-3/20 bg-[#f2f2f2] -mb-4 mt-auto -ml-4 border-t-3 border-r-3 flex-col">
                        <div className="h-1/2 w-full border-b-3"><div className="w-1/3 h-full border-r-3 flex"><p className="font-[grapeSoda] m-auto text-2xl">2026/27</p></div></div>
                        <p className="font-[grapeSoda] m-auto text-2xl text-center">About 40% done</p>
                    </div>
                    <div className="absolute font-[grapeSoda] text-7xl ml-3">benphilli.xyz</div>
                    <div className="w-3xl h-5/6 top-1/6 absolute flex">
                        <div className="w-1/2 h-80 flex">
                            <div className="projectimg grow m-5 bg-[#f2f2f2] border-3 border-[#272727] flex basicshadow"></div>
                        </div>
                        <div className="w-1/2 h-95 flex">
                            <div className="grow m-5 border-3 border-[#272727] bg-[#f2f2f2] font-[nerdlol] p-3 basicshadow">
                                i dont know if youve heard, but i actually have a website! :no_way: yes its true, containing a blog, portfolio, and eventually an about me page, ive been working on this for almost two years, initially inspired by the indie web movement! :3 its hosted with vercel, made with nextjs, and on a domain that costs me $3 a year :p
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}