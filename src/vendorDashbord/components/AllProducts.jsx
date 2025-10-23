// import React, { useEffect, useState } from 'react'
// import { API_URL } from '../data/apiPath';

// const AllProducts = () => {
//     const [products, setProducts] = useState([]);

//     const productsHandler = async() =>{
//         const firmId = localStorage.getItem('firmId');
//         try {
//             const response = await fetch(`${API_URL}product/${firmId}/products`);
//             const newProductsData = await response.json();
//             setProducts(newProductsData.products);
//             console.log(newProductsData);
//         } catch (error) {
//             console.log("fail to fetch products",error);
//             alert('fail to fetch products')
//         }
//     }
//     useEffect(()=>{
//         productsHandler()
//         console.log("this is use effect")
//     },[])
//   return (
//     <div>
//         {products.length === 0 ? (
//             <p>No Products added</p>
//         ):(
//             <table>
//                 <thead>
//                     <tr>
//                         <th>Product Name</th>
//                         <th>Price</th>
//                         <th>Image</th>
//                         <th>Delete</th>
//                     </tr>
//                 </thead>
//                 <tbody>
//                     {products.map((item)=>{
//                         return (
//                             <>
//                             <tr key={item._id}>
//                                 <td>{item.productName}</td>
//                                 <td>{item.price}</td>
//                                 <td>
//                                     {item.image && (
//                                         <img src={`${API_URL}uploads/${item.image}`} alt={item.productName} />
//                                     )}
//                                 </td>
//                                 <td><button>Delete</button></td>
//                             </tr>
//                             </>
//                         )
//                     })}
//                 </tbody>
//             </table>
//         )}
//     </div>
//   )
// }

// export default AllProducts

// *************************

import React, { useEffect, useState } from 'react'
import { API_URL } from '../data/apiPath';

const AllProducts = () => {
  const [products, setProducts] = useState([]);

  const productsHandler = async () => {
    const firmId = localStorage.getItem('firmId');
    try {
      const response = await fetch(`${API_URL}product/${firmId}/products`);
      const newProductsData = await response.json();
      setProducts(newProductsData.products);
    } catch (error) {
      console.log("fail to fetch products", error);
      alert('fail to fetch products')
    }
  }

  useEffect(() => {
    productsHandler();
  }, []);

  const deleteProductById = async(productId) =>{
    try {
        const response = await fetch(`${API_URL}product/${productId}`,{method:'DELETE'})
        if(response.ok){
            setProducts(products.filter(product => product._id !== productId))
            confirm("are you sure, you want to delete?")
            alert("Product deleted Successfully")
        }
    } catch (error) {
        console.error('Failed to delete product');
        alert('Failed to delete product')
    }
  }

  return (
    <div className="p-4 md:p-8">
      <h2 className="text-2xl font-semibold mb-6 text-center">All Products</h2>

      {products.length === 0 ? (
        <p className="text-center text-gray-500 text-lg">No products added</p>
      ) : (
        <div className="flex justify-center">
             <div className="overflow-x-auto w-full">
          <table className="min-w-full border-collapse bg-white shadow-md rounded-lg overflow-hidden">
            <thead className="bg-gray-100 text-gray-700">
              <tr>
                <th className="py-3 px-4 text-left border-b">Product Name</th>
                <th className="py-3 px-4 text-left border-b">Price</th>
                <th className="py-3 px-4 text-left border-b">Image</th>
                <th className="py-3 px-4 text-center border-b">Delete</th>
              </tr>
            </thead>
            <tbody className="text-gray-600">
              {products.map((item) => (
                <tr key={item._id} className="hover:bg-gray-50">
                  <td className="py-3 px-4 border-b">{item.productName}</td>
                  <td className="py-3 px-4 border-b">₹{item.price}</td>
                  <td className="py-3 px-4 border-b">
                    {item.image && (
                      <img
                        src={`${API_URL}uploads/${item.image}`}
                        alt={item.productName}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                    )}
                  </td>
                  <td className="py-3 px-4 text-center border-b">
                    <button className="bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-lg text-sm transition" onClick={()=>deleteProductById(item._id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        </div>
      )}
    </div>
  )
}

export default AllProducts;
