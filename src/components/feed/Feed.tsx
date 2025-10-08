// "use client";
// import React, { useEffect, useState } from "react";
// import Article from "../Articles/Article";
// import { useSearchTextStore } from "../../../store/useSearchTextStore";

// const Feed = ({ data }: { data: [] }) => {
//   console.log("Feed received data:", data); // ADD THIS LINE
//   console.log("Data length:", data?.length);
//   const [filteredpost, setFilteredPost] = useState([]);
//   const { text }: any = useSearchTextStore();

//   useEffect(() => {
//     const filter = data?.filter((post: any) => {
//       return post.title.toLowerCase().includes(text.toLowerCase());
//     });

//     if (filter?.length > 0) {
//       setFilteredPost(filter);
//     } else {
//     }
//   }, [text]);

//   return (
//     <div>
//       {filteredpost.length > 0
//         ? filteredpost.map((item: any) => (
//             <Article key={item._id} props={item} />
//           ))
//         : data?.map((item: any) => <Article key={item._id} props={item} />)}
//     </div>
//   );
// };

// export default Feed;

"use client";
import React, { useEffect, useState } from "react";
import Article from "../Articles/Article";
import { useSearchTextStore } from "../../../store/useSearchTextStore";

const Feed = ({ data }: { data: [] }) => {
  console.log("=== FEED DEBUG ===");
  console.log("1. Raw data received:", data);
  console.log("2. Data type:", typeof data);
  console.log("3. Is array?", Array.isArray(data));
  console.log("4. Data length:", data?.length);
  
  const [filteredpost, setFilteredPost] = useState([]);
  const { text }: any = useSearchTextStore();

  useEffect(() => {
    const filter = data?.filter((post: any) => {
      return post.title.toLowerCase().includes(text.toLowerCase());
    });

    if (filter?.length > 0) {
      setFilteredPost(filter);
    }
  }, [text, data]);

  console.log("5. Filtered posts length:", filteredpost.length);
  console.log("6. Should render data.map with", data?.length, "items");

  return (
    <div>
      <div className="bg-yellow-100 p-4 mb-4 rounded">
        <p><strong>Debug Info:</strong></p>
        <p>Data length: {data?.length || 0}</p>
        <p>Filtered posts: {filteredpost.length}</p>
        <p>Search text: "{text}"</p>
      </div>
      
      {filteredpost.length > 0
        ? filteredpost.map((item: any) => {
            console.log("Rendering filtered post:", item._id, item.title);
            return <Article key={item._id} props={item} />;
          })
        : data?.map((item: any) => {
            console.log("Rendering post:", item._id, item.title);
            return <Article key={item._id} props={item} />;
          })}
    </div>
  );
};

export default Feed;
