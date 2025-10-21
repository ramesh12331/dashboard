import React from 'react'

const AddFirm = () => {
  return (
    <div className="flex items-center justify-center min-h-screen w-full px-4">
      <div className="w-full max-w-lg bg-white shadow-lg rounded-xl p-6">
        <h3 className="text-center text-2xl font-semibold text-gray-700 mb-6">Add Firm</h3>

        <form className="flex flex-col gap-4">
           {/* Firm Name */}
          <div className="flex flex-col">
            <label className="text-gray-600 mb-1">Firm Name</label>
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
            <label className="text-gray-600 mb-1">Area</label>
            <input
              className="border border-gray-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
              type="text"
              name=""
              placeholder=""
              required
            />
          </div>

          {/* Category */}
          {/* <div className="flex flex-col">
            <label className="text-gray-600 mb-1">Category</label>
            <input
              className="border border-gray-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
              type="text"
              name=""
              placeholder=""
              required
            />
          </div> */}

          {/* ********* */}
          <div className='flex space-x-2'>
            <label htmlFor="">Category :</label>
            <div>
              <label className="text-gray-600 mb-1">Veg</label>
            <input
              className="border border-gray-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
              type="checkbox"
              value="Veg"
              name=""
              placeholder=""
              required
            />
            </div>
            <div>
              <label className="text-gray-600 mb-1">Non-Veg</label>
            <input
              className="border border-gray-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
              type="checkbox"
              value="Non-Veg"
              name=""
              placeholder=""
              required
            />
            </div>
          </div>
          {/* ********* */}

          {/* Region */}
          {/* <div className="flex flex-col">
            <label className="text-gray-600 mb-1">Region</label>
            <input
              className="border border-gray-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
              type="text"
              name=""
              placeholder=""
              required
            />
          </div> */}

          {/* ************** */}
          <div className='flex space-x-2'>
            <label htmlFor="">Region :</label>
            <div>
              <label className="text-gray-600 mb-1">South Indian</label>
            <input
              className="border border-gray-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
              type="checkbox"
              value="Veg"
              name=""
              placeholder=""
              required
            />
            </div>
            <div>
              <label className="text-gray-600 mb-1">North Indian</label>
            <input
              className="border border-gray-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
              type="checkbox"
              value="Non-Veg"
              name=""
              placeholder=""
              required
            />
            </div>
            <div>
              <label className="text-gray-600 mb-1">Chinese</label>
            <input
              className="border border-gray-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
              type="checkbox"
              value="Non-Veg"
              name=""
              placeholder=""
              required
            />
            </div>
            <div>
              <label className="text-gray-600 mb-1">Bakery</label>
            <input
              className="border border-gray-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
              type="checkbox"
              value="Non-Veg"
              name=""
              placeholder=""
              required
            />
            </div>
          </div>
          {/* ************** */}

           {/* Offer */}
          <div className="flex flex-col">
            <label className="text-gray-600 mb-1">Offer</label>
            <input
              className="border border-gray-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
              type="text"
              name=""
              placeholder=""
              required
            />
          </div>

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

export default AddFirm