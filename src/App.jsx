import { Box, Columns2, List, WalletCards } from 'lucide-react';
import React, { useEffect, useState } from 'react'

function App() {
  const [posts , setPosts] = useState([]);
  console.log(posts)
  const [loading , setLoading] = useState(false)
  const [error , setError] = useState(null) 
  const [veiwToggle , setViewToggle] = useState(true)
  const [currentPage , setCurrentPage] = useState(1)
  const limit = 6
  const lastIndex = currentPage * limit
  const firstIndex = lastIndex - limit

  const [active , setActive] = useState(true)

  const fetchPosts = async() => {
     setLoading(true)
     setError(null)

     try{
       const res = await fetch("https://jsonplaceholder.typicode.com/posts")
       const data = await res.json();
       setPosts(Array.isArray(data) ? data: data.posts || []);
       setLoading(false)
     }catch (error){
       console.log(error)
       setError(error)
       setLoading(false)

     }

     
     
  }

  useEffect(() => {
    fetchPosts();
  },[]);


  const toggleButton = () =>  {
     setViewToggle(prev => (prev === 'card' ? 'list' : 'card'));
  }


  const currentPostPage = posts.slice(firstIndex , lastIndex);

  {loading && <p>Loading....</p>}
  {error && <p>{error}</p>}

  return (
    <div className="container mx-auto p-4">
      <div className="flex gap-4 justify-center items-start">
        {/* sidebar */}
        <div className="w-68  flex flex-col gap-5 bg-slate-100 rounded-2xl shadow-lg h-screen p-5">
          <div className="flex items-center gap-2 bg-white shadow-lg p-4 rounded">
            <div className="size-14 bg-gray-200 rounded-full"></div>{" "}
            <div className="flex flex-col gap-1">
              <h1 className="text-lg font-semibold">Hi reader</h1>
              <p className="text-sm font-medium">here's your news </p>
            </div>
          </div>
          <div className="flex flex-col gap-3 justify-center items-center bg-white shadow-lg p-5">
            <p className="text-xl font-bold capitalize">view toggle</p>
            <div className="flex  items-center">
              <button
                onClick={toggleButton}
                className="p-4 bg bg-gray-200 rounded-2xl"
              >
                <Columns2 />
              </button>
              <button
                onClick={toggleButton}
                className="p-4 bg bg-gray-200 rounded-2xl"
              >
                <List />
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-4 bg-white shadow-lg  p-4">
            <p> have a feedback?</p>
            <div className="p-3 bg-teal-500 text-neutral-700">
              we are listings!
            </div>
          </div>
        </div>

        {/* list  */}
        <div className="flex-1 bg-gray-100 rounded-2xl ">
          <div
            className={`grid ${veiwToggle === "list" ? "grid-cols-1" : "grid-cols-3"} gap-3 `}
          >
            {posts && posts.length > 0 ? (
              currentPostPage?.map((post) => (
                <div
                  key={post.id}
                  className="bg-white shadow-lg rounded p-3 flex flex-col gap-3"
                >
                  <h1 className="text-xl font-semibold capitalize">
                    {post.title}
                  </h1>
                  <p className="font-semibold capitalize">{post.body}</p>
                  {/* <p>{post?.date}</p> */}
                  {/* <img src={post?.image} alt="img" className="w-full rounded" /> */}
                </div>
              ))
            ) : (
              <p>Posts not fount.....</p>
            )}
          </div>

          <div className="bg-white border shadow-lg rounded w-52 p-3 flex items-center gap-3 justify-self-center ">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((prev) => prev - 1 > 0)}
              className="p-2 size-7 bg-gray-100 rounded"
            >
              prev
            </button>
            <button className="p-2 size-7 bg-gray-100 rounded">
              {currentPage}
            </button>
            <button
              disabled={lastIndex >= posts.length}
              onClick={() => setCurrentPage((prev) => prev + 1)}
              className="p-2 size-7 bg-gray-100 rounded"
            >
              next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App