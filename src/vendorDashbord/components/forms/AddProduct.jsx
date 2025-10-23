// import React, { useState } from 'react'
// import { API_URL } from '../../data/apiPath';
// import { data } from 'react-router-dom';

// const AddProduct = () => {
//   const [productName,setProductName] = useState("");
//   const [price,setPrice] = useState("");
//   const [category,setCategory] = useState([]);
//   const [bestSeller,setBestSeller] = useState(false);
//   const [image,setImage] = useState(null);
//   const [description,setDescription] = useState("");

//    const handleCategoryChange = (event) => {
//     const value = event.target.value;
//     setCategory((prev) =>
//       prev.includes(value)
//         ? prev.filter((item) => item !== value)
//         : [...prev, value]
//     );
//   };

//   const handleBestSeller = (event) =>{
//     const value = event.target.value === 'true';
//     setBestSeller(value)
//   }

//   const handleImageUpload = (event) => {
//     const selectedImage = event.target.files[0];
//     setImage(selectedImage);
//   };

//   const handleAddProduct = async() =>{
//     e.preventDefault()
//     try {
//       const loginToken = localStorage.getItem('loginToken');
//       const firmId = localStorage.getItem('firmId')

//       if(!loginToken || firmId){
//         console.error("user not authenticated");
        
//       }

//       const formData = new FormData();
//       formData.append('productName', productName);
//       formData.append('price', price);
//       formData.append('description', description);
//       formData.append('image', image);

//       category.forEach((value)=>{
//         formData.append('category', value)
//       });

//      const response = await fetch(`${API_URL}product/add-product/${firmId}`,
//       {
//         method :'POST',
//         body : formData
//       }
//      )

//      const data = await response.json()

//      if(response.ok){
//       alert('Product added successfully')
//      }
//     } catch (error) {
//       console.error(data.message); 
//       alert('Failed to add product')
//     }
//   }
//   return (
//      <div className="flex items-center justify-center min-h-screen w-full px-4">
//       <div className="w-full max-w-sm bg-white shadow-lg rounded-xl p-6">
//         <h3 className="text-center text-2xl font-semibold text-gray-700 mb-6">Add Product</h3>

//         <form className="flex flex-col gap-4" onSubmit={handleAddProduct}>
//            {/* Firm Name */}
//           <div className="flex flex-col">
//             <label className="text-gray-600 mb-1">Product Name</label>
//             <input
//               className="border border-gray-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
//               type="text"
//               value={productName}
//               onChange={(e)=>setProductName(e.target.value)}
//               name="name"
//               placeholder=""
//               required
//             />
//           </div>
//           {/* Area */}
//           <div className="flex flex-col">
//             <label className="text-gray-600 mb-1">Price</label>
//             <input
//               className="border border-gray-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
//               type="text"
//               value={price}
//               onChange={(e)=>setPrice(e.target.value)}
//               name=""
//               placeholder=""
//               required
//             />
//           </div>

//           {/* Category */}
//           {/* <div className="flex flex-col">
//             <label className="text-gray-600 mb-1">Category</label>
//             <input
//               className="border border-gray-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
//               type="text"
//               name=""
//               placeholder=""
//               required
//             />
//           </div> */}
//                     {/* Category */}
//           <div>
//             <label className="text-gray-600 block mb-1">Category</label>
//             <div className="flex gap-6">
//               <label className="flex items-center gap-2">
//                 <input
//                   type="checkbox"
//                   value="veg"
//                   checked={category.includes("veg")}
//                   onChange={handleCategoryChange}
//                 />
//                 Veg
//               </label>
//               <label className="flex items-center gap-2">
//                 <input
//                   type="checkbox"
//                   value="non-veg"
//                   checked={category.includes("non-veg")}
//                   onChange={handleCategoryChange}
//                 />
//                 Non-Veg
//               </label>
//             </div>
//           </div>

//                       {/* Best Seller */}
//           <div>
//             <label className="text-gray-600 block mb-1">Best Seller</label>
//             <div className="flex gap-6">
//               <label className="flex items-center gap-2">
//                 <input
//                   type="radio"
//                   value="true"
//                   // checked={category.includes("veg")}
//                   checked = {bestSeller === true}
//                   onChange={handleBestSeller}
//                 />
//                 Yes
//               </label>
//               <label className="flex items-center gap-2">
//                 <input
//                   type="radio"
//                   value="false"
//                   // checked={category.includes("non-veg")}
//                   checked = {bestSeller === false}
//                   onChange={handleBestSeller}
//                 />
//                 No
//               </label>
//             </div>
//           </div>

//           {/* Region */}
//           <div className="flex flex-col">
//             <label className="text-gray-600 mb-1">Description</label>
//             <input
//               className="border border-gray-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
//               type="text"
//               value={description}
//               onChange={(e)=>setDescription(e.target.value)}
//               name=""
//               placeholder=""
//               required
//             />
//           </div>

//            {/* Offer */}
//           {/* <div className="flex flex-col">
//             <label className="text-gray-600 mb-1">Offer</label>
//             <input
//               className="border border-gray-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
//               type="text"
//               name=""
//               placeholder=""
//               required
//             />
//           </div> */}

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

// export default AddProduct

// *************

import React, { useState } from 'react'
import { API_URL } from '../../data/apiPath';

const AddProduct = () => {
  const [productName, setProductName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState([]);
  const [bestSeller, setBestSeller] = useState(false);
  const [image, setImage] = useState(null);
  const [description, setDescription] = useState("");

  const handleCategoryChange = (event) => {
    const value = event.target.value;
    setCategory((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value]
    );
  };

  const handleBestSeller = (event) => {
    const value = event.target.value === 'true';
    setBestSeller(value);
  };

  const handleImageUpload = (event) => {
    const selectedImage = event.target.files[0];
    setImage(selectedImage);
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      const loginToken = localStorage.getItem("loginToken");
      const firmId = localStorage.getItem("firmId");

      if (!loginToken || !firmId) {
        alert("You are not authenticated");
        return;
      }

      const formData = new FormData();
      formData.append("productName", productName);
      formData.append("price", price);
      formData.append("description", description);
      formData.append("bestSeller", bestSeller);
      formData.append("image", image);

      category.forEach((value) => {
        formData.append("category", value);
      });

      const response = await fetch(`${API_URL}product/add-product/${firmId}`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${loginToken}`,
        },
        body: formData,
      });

      const data = await response.json();

      if (response.ok) {
        alert("Product added successfully");
      } else {
        alert(data.message || "Failed to add product");
      }

      setProductName("");
      setPrice("");
      setCategory([]);
      setBestSeller(false);
      setImage(null);
      setDescription("");
    } catch (error) {
      console.error(error);
      alert("Failed to add product");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen w-full px-4">
      <div className="w-full max-w-sm bg-white shadow-lg rounded-xl p-6">
        <h3 className="text-center text-2xl font-semibold text-gray-700 mb-6">
          Add Product
        </h3>

        <form className="flex flex-col gap-4" onSubmit={handleAddProduct}>
          {/* Product Name */}
          <div className="flex flex-col">
            <label className="text-gray-600 mb-1">Product Name</label>
            <input
              className="border border-gray-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
              type="text"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              required
            />
          </div>

          {/* Price */}
          <div className="flex flex-col">
            <label className="text-gray-600 mb-1">Price</label>
            <input
              className="border border-gray-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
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

          {/* Best Seller */}
          <div>
            <label className="text-gray-600 block mb-1">Best Seller</label>
            <div className="flex gap-6">
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  value="true"
                  checked={bestSeller === true}
                  onChange={handleBestSeller}
                />
                Yes
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  value="false"
                  checked={bestSeller === false}
                  onChange={handleBestSeller}
                />
                No
              </label>
            </div>
          </div>

          {/* Description */}
          <div className="flex flex-col">
            <label className="text-gray-600 mb-1">Description</label>
            <input
              className="border border-gray-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>

          {/* Image */}
          <div className="flex flex-col">
            <label className="text-gray-600 mb-1">Product Image</label>
            <input
              className="border border-gray-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
              type="file"
              onChange={handleImageUpload}
              required
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 transition-colors text-white py-2 rounded-lg mt-3"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddProduct;
