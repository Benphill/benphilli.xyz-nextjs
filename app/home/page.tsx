import Link from "next/link";
import "./styles.css"
import Head from 'next/head'
import ImageMarquee from "../buttonscroll";
import Image from "next/image";
import Kindle from "../kindlescreensaver";
import NewPost from "../newPost";
import { db } from "@/src/db";
import { posts } from "@/src/db/schema";
import { desc } from "drizzle-orm";

export const metadata = {
  title: 'Ben ~ Jasper',
  description: 'Ben&apos;s Site',
};

export const dynamic = 'force-dynamic';


export default async function Home() {
  
    const allPosts = await db
    .select()
    .from(posts)
    .orderBy(desc(posts.createdAt));
      

  return (
    <div className="w-[55%] h-min rounded-t-3xl flex ml-auto mr-auto">
      <div>
        <Image src="/overlays/Nine.png" alt="Pioneer 9" width={200} height={200} className="absolute top-40 left-20 h-auto animate-shake" style={{ pointerEvents: "none" }} />
        <Image src="/overlays/Ten.png" alt="Pioneer 9" width={200} height={200} className="absolute top-100 right-50 h-auto animate-shake" style={{ pointerEvents: "none" }} />
        <Image src="/overlays/JUICE.png" alt="Pioneer 9" width={200} height={200} className="absolute top-200 left-30 h-auto animate-shake" style={{pointerEvents: "none"}} />
      </div>
      <div className="w-full h-min text-(--color-highlight) mt-20 mb-20">
        <div className="bg-maincol basis-full border-3 border-dashed border-(--color-bordercol) h-52 flex justify-items-start">
          <div className="mt-auto mb-auto ml-3">
            <p className="text-7xl font-[grapeSoda] ml-5">ben ~ jasper</p>
            <br />
            <p className="ml-5 z-50">please dont look at this on a phone</p>
          </div>
          <div className="lg:visible invisible lg:relative absolute text-end">
            <Kindle />
          </div>
        </div>
        <div className="h-min basis-1/1 lg:flex items-start pb-5 min-w-0 max-w-full">          
          <div className="basis-3/10 mt-3">
            <div className="bg-maincol mt-1 p-2 border-3 border-dashed border-(--color-bordercol)">
              <div className="flex w-full justify-items-center">
                <p className="text-3xl font-[grapeSoda]">~ status   </p>
                <Image src="https://web.archive.org/web/20060309092017if_/http://www.geocities.com/dazed_mirage/flowerpuffspin.gif" alt="flower spin" width={20} height={20} className="h-[20px] mt-auto mb-auto mr-auto ml-2"/>
              </div>
              {/* @ts-expect-error*/}
              <ws-widget type="status" iid="17683" />
            </div>
            <div className="bg-maincol mt-4 p-2 border-3 border-dashed border-(--color-bordercol)">
              <div className="flex w-full justify-items-center">
                <p className="text-3xl font-[grapeSoda]">~ navigation</p>
                <Image src="https://web.archive.org/web/20060309092017if_/http://www.geocities.com/dazed_mirage/flowerpuffspin.gif" alt="flower spin" width={20} height={20} className="h-[20px] mt-auto mb-auto mr-auto ml-2"/>
              </div>
              <Link href="/blogv2" className="hover:text-shadow-[0px_0px_2px_#500724]">
                blog <br />
              </Link>
              <Link href="/portfolio" className="hover:text-shadow-[0px_0px_2px_#500724]">
                portfolio <span className="font-[grapeSoda]">NEW!</span> <br />
              </Link>
              <Link href="/collection" className="hover:text-shadow-[0px_0px_2px_#500724]">
                collection (interests) <span className="font-[grapeSoda]">NEW!</span> <br />
              </Link>
              <Link href="/credits" className="hover:text-shadow-[0px_0px_2px_#500724]">
                credits <span className="font-[grapeSoda]">NEW!</span> <br />
              </Link>
              <p title="Coming soon" /*href="/obsessions"*/ className="hover:text-shadow-[0px_0px_2px_#500724]">
                obsessions<Image src="/clock-1.png" alt="Clock" width={20} height={20} className="float-right"/>
              </p>
              <p title="Coming soon" /*href="/guestbook"*/ className="hover:text-shadow-[0px_0px_2px_#500724]">
                guestbook<Image src="/clock-1.png" alt="Clock" width={20} height={20} className="float-right"/>
              </p>
            </div>
            <div className="bg-maincol mt-4 p-2 border-3 border-dashed border-(--color-bordercol)">
              <div className="flex w-full justify-items-center">
                <p className="text-3xl font-[grapeSoda]">~ visits</p>
                <Image src="https://web.archive.org/web/20060309092017if_/http://www.geocities.com/dazed_mirage/flowerpuffspin.gif" alt="flower spin" width={20} height={20} className="h-5 mt-auto mb-auto mr-auto ml-2"/>
              </div>
              {/* @ts-expect-error*/}
              <ws-widget type="hc" iid="17708"></ws-widget>
            </div>
            <div className="bg-maincol mt-4 p-2 border-3 border-dashed border-(--color-bordercol)">
              <div className="flex w-full justify-items-center">
                <p className="text-3xl font-[grapeSoda]">~ like it?</p>
                <Image src="https://web.archive.org/web/20060309092017if_/http://www.geocities.com/dazed_mirage/flowerpuffspin.gif" alt="flower spin" width={20} height={20} className="h-5 mt-auto mb-auto mr-auto ml-2"/>
              </div>
              <div className="text-center">
                {/* @ts-expect-error*/}
                <ws-widget type="like" iid="22987"></ws-widget>
              </div>
            </div>
            <div className="w-full flex justify-end">
              <div className="h-min max-w-25 justify-end mt-4">
                {/* @ts-expect-error */}
                <ws-widget type="comments" iid="29596" width="400px" className="ml-[-400]"></ws-widget>
              </div>
            </div>
          </div>
          <div className="lg:ml-3 flex-1 min-w-0">
            <div className="bg-maincol mt-4 border-3 border-dashed border-(--color-bordercol) h-min overflow-hidden mb-10">
              <p className="text-4xl  font-[grapeSoda] text-center mt-4">~ welcome ~</p>

              <div className="absolute right-[25%] top-58.5">
                  <Image src="/overlays/zoneout.gif" alt="SiffrinZone Out" width={150} height={200} className="h-auto pixel" />
              </div>

              <div id="marquee">
                <ImageMarquee />
              </div>

              <hr className="mt-6 mb-4 border-t-3 border-(--color-bordercol) border-dashed w-full max-w-md ml-auto mr-auto"/>
              
              <div className="p-4 justify-center">
                <p className="text-xl">hey, i&apos;m ben! <span className="wave-container font-[grapeSoda]"><span className="text-red-600">(</span><span className="text-orange-600">h</span><span className="text-yellow-500">e</span><span className="text-green-600">/</span><span className="text-blue-600">h</span><span className="text-indigo-600">i</span><span className="text-purple-600">m</span><span className="text-pink-600">)</span></span> this is my personal website where i might post some stuff idk</p>
                <br /> 
                
                <div className="mr-auto ml-auto w-full max-w-md border-3 border-black border- outline-white outline-3 bg-white font-[grapeSoda] shadow-[10px_10px_0px_#00000030]">
                  <header className="w-full h-8 bg-black flex justify-items-end-safe">
                    <div className="ml-3 text-white font-[grapeSoda] text-2xl">
                      music
                    </div>  
                    <div className="font-[Typewriter] mr-3 ml-auto text-white text-l mt-auto mb-auto">
                      - ☐ X
                    </div>
                  </header>
                  {/* @ts-expect-error*/}
                  <ws-widget type="lastfm" iid="18843"></ws-widget>
                </div>
                <br />
                <p className="text-4xl font-[grapeSoda]">about me</p>
                <br />
                <p className="text-xl">i&apos;m a student currently pursuing a career in engineering, and i really like gaming and overly long video essays. i&apos;m also a part of the <span className="font-[grapeSoda] text-[#BB090A] text-2xl">2702</span> <span className="font-[grapeSoda] text-black text-2xl">Rebels</span> FIRST robotics team, where i&apos;ve developed a passion for design. customizing profiles is the only thing I do on social media, so this site is really just a permanent way to obsess about that customization with no limits <span className="font-[grapeSoda] text-2xl">:3</span> you can read more about me when i get around to making that page~</p>
                {/*<a href="/obsessions" className="text-lg underline">Read More</a>*/}
                <br />

                <hr className="mt-6 mb-4 border-t-3 border-(--color-bordercol) border-dashed w-full max-w-md ml-auto mr-auto"/>
                <br />

                {/*<p className="text-xl">i also host any shitty pages i make for school:</p>
                <ul className="list-disc list-inside text-xl">
                  <li><Link href="/school/lotr" className="underline hover:text-shadow-[0px_0px_2px_#500724]">Lord of the Rings Creative Summative</Link></li>
                </ul>*/}

                <div className="text-center">
                  {/* @ts-expect-error*/}
                  <ws-widget type="adbank" iid="17604" embed="iframe"></ws-widget>
                </div>
              </div>
            </div>

            <div className="border-3 border-black outline-4 outline-white bg-white w-full h-50 justify-start shadow-[10px_10px_0px_#00000030]">
              <header className="w-full h-8 bg-black flex">
                  <div className="ml-3 text-white font-[grapeSoda] text-2xl">
                    Blog
                  </div>  
                  <div className="mr-3 ml-auto text-white text-2xl">
                    - ☐ X
                  </div>
              </header>
              <div className="w-full font-[grapeSoda] text-3xl mt-3 ml-5 text-[#3e9be3]">
                Latest Blog Post
              </div>
              <div>
                <NewPost posts={allPosts.slice(0, 1)} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}