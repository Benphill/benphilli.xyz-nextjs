import Link from "next/link";
import "./styles.css"
import Head from 'next/head'
import Image from "next/image";
import Kindle from "../kindlescreensaver";
import { db } from "@/src/db";
import { posts } from "@/src/db/schema";
import { desc } from "drizzle-orm";
import PostSelector from "./PostSelector";

export const revalidate = 0;
export let Selpost = 0;

export const metadata = {
  title: 'Ben ~ Jasper',
  description: 'Ben&apos;s Site',
};


export default async function BlogPage() {
  
    const allPosts = await db
    .select()
    .from(posts)
    .orderBy(desc(posts.createdAt));
    
    return (
      <div className="w-full h-screen bg-white">
          <div className="w-full flex justify-center absolute top-0 bg-white">
            <Link href="/home" className="font-[grapeSoda] text-2xl ml-auto mr-auto">
              Home
            </Link>
            <Link href="/portfolio" className="font-[grapeSoda] text-2xl ml-auto mr-auto">
              Portfolio
            </Link>
            <Link href="/collection" className="font-[grapeSoda] text-2xl ml-auto mr-auto">
              Collection
            </Link>
            <Link href="/credits" className="font-[grapeSoda] text-2xl ml-auto mr-auto">
              Credits
            </Link>
          </div>
          <PostSelector posts={allPosts} />
        </div>
  );
}