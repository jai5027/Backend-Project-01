import React from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom';

const CreatePost = () => {

  const Navigate = useNavigate()

 const handleSubmit = async (e) => {
  e.preventDefault();

  const formData = new FormData(e.target);
  
  try {
    const res = await axios.post("http://localhost:3000/create-post", formData)

    console.log(res.data);
    Navigate('/posts')

  } catch (error) {
    console.log(error);
  }
};

  return (
    <>
<div className="min-h-screen bg-gray-400 flex flex-col justify-center items-center px-4">
  
  <h1 className="text-3xl font-bold text-center mb-8">
    CREATE POST
  </h1>

  <form 
    onSubmit={handleSubmit}
    className="bg-white p-6 rounded-2xl shadow-xl w-full max-w-md space-y-5"
  >
    
    {/* File Input */}
    <div>
      <label className="block mb-2 font-medium text-gray-700">
        Upload Image
      </label>
      <input
        type="file"
        name='image'
        accept="image/*"
        className="w-full bg-gray-100 p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>

    {/* Text Input */}
    <div>
      <label className="block mb-2 font-medium text-gray-700">
        Caption
      </label>
      <input
        type="text"
        name='caption'
        placeholder="Enter caption..."
        className="w-full bg-gray-100 p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>

    {/* Submit Button */}
    <button
      type="submit"
      className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition duration-300"
    >
      Submit Post
    </button>

  </form>

</div>
</>
  )
}

export default CreatePost
