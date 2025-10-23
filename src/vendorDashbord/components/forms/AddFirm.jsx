// import React, { useState } from 'react'
// import { API_URL } from '../../data/apiPath';
// import { data } from 'react-router-dom';

// const AddFirm = () => {
//   const [firmName, setFirmName] = useState("");
//   const [area, setArea] = useState("");
//   const [category, setCategory] = useState([]);
//   const [region, setRegion] = useState([]);
//   const [offer, setOffer] = useState("");
//   const [file, setFile] = useState(null);

//   const handleCategoreyChange = (event) =>{
//     const value = event.target.value;
//     if(category.includes(value)){
//       setCategory(category.filter((item)=>item !==value))
//     }else{
//       setCategory([...category, value])
//     }
//   }

//   const handleRegionChange = (event) =>{
//     const value = event.target.value;
//     if(region.includes(value)){
//       setRegion(region.filter((item)=>item !== value))
//     }else{
//       setRegion([...region, value])
//     }
//   }

//   const handleImageUpload = (event) =>{
//     const selectedImage = event.target.files[0];
//     setFile(selectedImage)
//   }

//   const handleFirmSubmit = async(e) =>{
//     e.preventDefault();
//     try {
//       const loginToken = localStorage.getItem('loginToken');
//       if(!loginToken){
//         console.error("User not authenticated");
//       }
//       const formData = new FormData();
//         formData.append('firmName', firmName);
//         formData.append('area', area);
//         formData.append('offer', offer);
//         formData.append('image', file)

//         category.forEach((value)=>{
//           formData.append('category',value)
//         });

//         region.forEach((value)=>{
//           formData.append('region', value)
//         })

//         const response = await fetch(`${API_URL}firm/add-firm`,
//           {method:'POST',headers:{'token' : `${loginToken}`},
//           body : formData
//         });
//         const data = await response.json();
//         if(response.ok){
//           console.log(data);
//           setFirmName("");
//           setArea("");
//           setCategory([]);
//           setRegion([]);
//           setOffer("");
//           setFile(null)
//           alert("Firm added Successfully");
//         }
//     } catch (error) {
//       console.error("Fail to add Firm")
//     }
//   }
//   return (
//     <div className="flex items-center justify-center min-h-screen w-full px-4">
//       <div className="w-full max-w-lg bg-white shadow-lg rounded-xl p-6">
//         <h3 className="text-center text-2xl font-semibold text-gray-700 mb-6">Add Firm</h3>

//         <form className="flex flex-col gap-4" onSubmit={handleFirmSubmit}>
//            {/* Firm Name */}
//           <div className="flex flex-col">
//             <label className="text-gray-600 mb-1">Firm Name</label>
//             <input
//               className="border border-gray-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
//               type="text"
//               name="firmName"
//               value={firmName}
//               onChange={(e)=>setFirmName(e.target.value)}
//               placeholder=""
//               required
//             />
//           </div>
//           {/* Area */}
//           <div className="flex flex-col">
//             <label className="text-gray-600 mb-1">Area</label>
//             <input
//               className="border border-gray-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
//               type="text"
//               name="area"
//               value={area}
//               onChange={(e)=>setArea(e.target.value)}
//               placeholder=""
//               required
//             />
//           </div>

        
//           <div className='flex space-x-2'>
//             <label htmlFor="">Category :</label>
//             <div>
//               <label className="text-gray-600 mb-1">Veg</label>
//             <input
//               className="border border-gray-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
//               type="checkbox"
//               checked = {category.includes('veg')}
//               onChange={handleCategoreyChange}
//               value="veg"
//               name=""
//               placeholder=""
              
//             />
//             </div>
//             <div>
//               <label className="text-gray-600 mb-1">Non-Veg</label>
//             <input
//               className="border border-gray-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
//               type="checkbox"
//               checked = {category.includes('non-veg')}
//               onChange={handleCategoreyChange}
//               value="non-veg"
//               name=""
//               placeholder=""
              
//             />
//             </div>
//           </div>
          
//           <div className='flex space-x-2'>
//             <label htmlFor="">Region :</label>
//             <div>
//               <label className="text-gray-600 mb-1">South Indian</label>
//             <input
//               className="border border-gray-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
//               type="checkbox"
//               value="south-indian"
//               checked = {region.includes('south-indian')}
//               onChange={handleRegionChange}
//               name=""
//               placeholder=""
//               required
//             />
//             </div>
//             <div>
//               <label className="text-gray-600 mb-1">North Indian</label>
//             <input
//               className="border border-gray-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
//               type="checkbox"
//               value="north-indian"
//               checked = {region.includes('north-indian')}
//               onChange={handleRegionChange}
//               name=""
//               placeholder=""
//               required
//             />
//             </div>
//             <div>
//               <label className="text-gray-600 mb-1">Chinese</label>
//             <input
//               className="border border-gray-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
//               type="checkbox"
//               value="chinese"
//               checked = {region.includes('chinese')}
//               onChange={handleRegionChange}
//               name=""
//               placeholder=""
//               required
//             />
//             </div>
//             <div>
//               <label className="text-gray-600 mb-1">Bakery</label>
//             <input
//               className="border border-gray-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
//               type="checkbox"
//               value="bakery"
//               checked = {region.includes('bakery')}
//               onChange={handleRegionChange}
//               name=""
//               placeholder=""
//               required
//             />
//             </div>
//           </div>
//           {/* ************** */}

//            {/* Offer */}
//           <div className="flex flex-col">
//             <label className="text-gray-600 mb-1">Offer</label>
//             <input
//               className="border border-gray-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
//               type="text"
//               name="offer"
//               value={offer}
//               onChange={(e)=>setOffer(e.target.value)}
//               placeholder=""
//               required
//             />
//           </div>

//            {/* Image */}
//           <div className="flex flex-col">
//             <label className="text-gray-600 mb-1">Firm Image</label>
//             <input
//               className="border border-gray-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
//               type="file"
//               onChange={handleImageUpload}
//               name=""
//               placeholder=""
//               required
//             />
//           </div>

//           {/* Button */}
//           <button type='submit'
//             className="bg-blue-600 hover:bg-blue-700 transition-colors text-white py-2 rounded-lg mt-3">
//             Submit
//           </button>
//         </form>
//       </div>
//     </div>
//   )
// }

// export default AddFirm

// *****************

import React, { useState } from 'react';
import { API_URL } from '../../data/apiPath';

const AddFirm = () => {
  const [firmName, setFirmName] = useState("");
  const [area, setArea] = useState("");
  const [category, setCategory] = useState([]);
  const [region, setRegion] = useState([]);
  const [offer, setOffer] = useState("");
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleCategoryChange = (event) => {
    const value = event.target.value;
    setCategory((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value]
    );
  };

  const handleRegionChange = (event) => {
    const value = event.target.value;
    setRegion((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value]
    );
  };

  const handleImageUpload = (event) => {
    const selectedImage = event.target.files[0];
    setFile(selectedImage);
  };

  const handleFirmSubmit = async (e) => {
    e.preventDefault();

    if (category.length === 0) {
      alert("Please select at least one category");
      return;
    }

    if (region.length === 0) {
      alert("Please select at least one region");
      return;
    }

    setLoading(true);

    try {
      const loginToken = localStorage.getItem("loginToken");
      if (!loginToken) {
        alert("User not authenticated");
        return;
      }

      const formData = new FormData();
      formData.append("firmName", firmName);
      formData.append("area", area);
      formData.append("offer", offer);
      formData.append("image", file);

      category.forEach((value) => formData.append("category", value));
      region.forEach((value) => formData.append("region", value));

      const response = await fetch(`${API_URL}firm/add-firm`, {
        method: "POST",
        headers: { token: loginToken },
        body: formData,
      });

      const data = await response.json();

      if (response.ok) {
        alert("Firm added successfully ✅");
        setFirmName("");
        setArea("");
        setCategory([]);
        setRegion([]);
        setOffer("");
        setFile(null);
      } 
      else if (data.message === "vendor can have only one firm") {
        alert("Vendor can have only one firm");
      }
      console.log("this is firm id",data.firmId);

      const mango = data.firmId;
      localStorage.setItem('firmId',mango)
    } catch (error) {
      console.error("Failed to add firm", error);
      alert("Error while adding firm");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen w-full px-4 bg-gray-100">
      <div className="w-full max-w-lg bg-white shadow-lg rounded-xl p-6">
        <h3 className="text-center text-2xl font-semibold text-gray-700 mb-6">
          Add Firm
        </h3>

        <form className="flex flex-col gap-5" onSubmit={handleFirmSubmit}>
          {/* Firm Name */}
          <div className="flex flex-col">
            <label className="text-gray-600 mb-1">Firm Name</label>
            <input
              className="border border-gray-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
              type="text"
              value={firmName}
              onChange={(e) => setFirmName(e.target.value)}
              required
            />
          </div>

          {/* Area */}
          <div className="flex flex-col">
            <label className="text-gray-600 mb-1">Area</label>
            <input
              className="border border-gray-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
              type="text"
              value={area}
              onChange={(e) => setArea(e.target.value)}
              required
            />
          </div>

          {/* Category */}
          <div>
            <label className="text-gray-600 block mb-1">Category</label>
            <div className="flex gap-6">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  value="veg"
                  checked={category.includes("veg")}
                  onChange={handleCategoryChange}
                />
                Veg
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  value="non-veg"
                  checked={category.includes("non-veg")}
                  onChange={handleCategoryChange}
                />
                Non-Veg
              </label>
            </div>
          </div>

          {/* Region */}
          <div>
            <label className="text-gray-600 block mb-1">Region</label>
            <div className="grid grid-cols-2 gap-3">
              {["south-indian", "north-indian", "chinese", "bakery"].map(
                (reg) => (
                  <label key={reg} className="flex items-center gap-2 capitalize">
                    <input
                      type="checkbox"
                      value={reg}
                      checked={region.includes(reg)}
                      onChange={handleRegionChange}
                    />
                    {reg.replace("-", " ")}
                  </label>
                )
              )}
            </div>
          </div>

          {/* Offer */}
          <div className="flex flex-col">
            <label className="text-gray-600 mb-1">Offer</label>
            <input
              className="border border-gray-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
              type="text"
              value={offer}
              onChange={(e) => setOffer(e.target.value)}
              required
            />
          </div>

          {/* Image */}
          <div className="flex flex-col">
            <label className="text-gray-600 mb-1">Firm Image</label>
            <input
              className="border border-gray-300 rounded-lg py-2 px-3"
              type="file"
              onChange={handleImageUpload}
              required
            />
          </div>

          {/* Button */}
          <button
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 transition-colors text-white py-2 rounded-lg mt-3 disabled:opacity-50"
          >
            {loading ? "Submitting..." : "Submit"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddFirm;


