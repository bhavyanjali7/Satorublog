import Article from "@/components/Articles/Article";
import CategoryBar from "@/components/CategoryBar/CategoryBar";
import axios from "axios";
import { getServerSession } from "next-auth";
import { authOptions, getAuthSession } from "./api/auth/[...nextauth]/route";
import { useSearchTextStore } from "../../store/useSearchTextStore";
import Feed from "@/components/feed/Feed";

const fetchPosts = async () => {
  try {
    const { data } = await axios.get(`${process.env.NEXT_URL}/api/post/fetch`);

     console.log("=== FETCH POSTS DEBUG ===");
    console.log("1. Full API response:", data);
    console.log("2. data.posts:", data.posts);
    console.log("3. data.posts length:", data.posts?.length);
    console.log("4. First post:", data.posts?.[0]);

    return data.posts;
  } catch (error) {
    console.log(error);
  }
};

export default async function Home() {
  const posts = await fetchPosts();
    console.log("Home component - data:", posts); // ADD THIS
  console.log("Home component - data length:", posts?.length);
  return (
    <main className=" p-5  xl:w-[65%]">
      <link rel="icon" href="favicon.ico" sizes="any" />
      <CategoryBar />

    

      <Feed data={posts} />
    </main>
  );
}
