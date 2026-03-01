import React, { useEffect } from 'react'
import axios from 'axios'
import { useState } from 'react'

const Posts = () => {
  
  const [posts, setPosts] = useState([])

const getdata = async () => {
    const res = await axios.get('http://localhost:3000/posts')
    console.log(res.data.posts)
    setPosts(res.data.posts)
}

useEffect(() => {
    getdata()
}, [])

  return (
   <div className="min-h-screen bg-gray-400 px-4 sm:px-6 lg:px-8 py-8">
  <h1 className="text-3xl font-bold text-center mb-8">POSTS</h1>

  <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
 
 { posts.length > 0 ? (   
    posts.map((post) => (
      <div
        key={post._id}
        className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition duration-300"
      >
        
        <div className="w-full aspect-square bg-gray-200 overflow-hidden">
          <img
            src={post.image}
            alt={post.caption}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-4">
          <p className="text-center text-gray-700 font-medium text-lg">
            {post.caption}
          </p>
        </div>

      </div>
    )) ) : ( <h1 className="text-center text-2xl font-bold">No posts available</h1>)
  }
  </div>
</div>
  )
}

export default Posts
