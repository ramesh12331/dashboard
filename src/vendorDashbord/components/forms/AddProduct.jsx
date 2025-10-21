import React from 'react'

const AddProduct = () => {
  return (
     <div className="flex items-center justify-center min-h-screen w-full px-4">
      <div className="w-full max-w-sm bg-white shadow-lg rounded-xl p-6">
        <h3 className="text-center text-2xl font-semibold text-gray-700 mb-6">Add Product</h3>

        <form className="flex flex-col gap-4">
           {/* Firm Name */}
          <div className="flex flex-col">
            <label className="text-gray-600 mb-1">Product Name</label>
            <input
              className="border border-gray-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
              type="text"
              name="name"
              placeholder=""
              required
            />
          </div>
          {/* Area */}
          <div className="flex flex-col">
            <label className="text-gray-600 mb-1">Price</label>
            <input
              className="border border-gray-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
              type="text"
              name=""
              placeholder=""
              required
            />
          </div>

          {/* Category */}
          <div className="flex flex-col">
            <label className="text-gray-600 mb-1">Category</label>
            <input
              className="border border-gray-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
              type="text"
              name=""
              placeholder=""
              required
            />
          </div>

          {/* Region */}
          <div className="flex flex-col">
            <label className="text-gray-600 mb-1">Description</label>
            <input
              className="border border-gray-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
              type="text"
              name=""
              placeholder=""
              required
            />
          </div>

           {/* Offer */}
          {/* <div className="flex flex-col">
            <label className="text-gray-600 mb-1">Offer</label>
            <input
              className="border border-gray-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
              type="text"
              name=""
              placeholder=""
              required
            />
          </div> */}

           {/* Image */}
          <div className="flex flex-col">
            <label className="text-gray-600 mb-1">Firm Image</label>
            <input
              className="border border-gray-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
              type="file"
              name=""
              placeholder=""
              required
            />
          </div>

          {/* Button */}
          <button
            className="bg-blue-600 hover:bg-blue-700 transition-colors text-white py-2 rounded-lg mt-3">
            Submit
          </button>
        </form>
      </div>
    </div>
  )
}

export default AddProduct