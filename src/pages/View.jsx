import React, { useEffect } from 'react'
import Header from '../Components/Header'
import { useParams } from 'react-router-dom'
import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addToWishlist } from '../redux/slices/wishlistSlice'

const view = () => {
  const dispatch = useDispatch()
  const userWishlist = useSelector(state=>state.wishlistReducer)
  const [product,setProduct] = useState({})
  const {id} = useParams()
  console.log(id);
  console.log(product);
  useEffect(()=>{
    if(sessionStorage.getItem("allProducts")){
      const allProducts = JSON.parse(sessionStorage.getItem("allProducts"))
      setProduct(allProducts.find(item=>item.id==id))
    }
  },[])
  const handleWishlist= ()=>{
    const existingProduct = userWishlist?.find(item=>item?.id==id)
    if(existingProduct){
      alert("product already in your cart!")

    }else{
      alert("product added to your cart")
      dispatch(addToWishlist(product))
    }
  }
  
  return (
   <>
  <Header />

  <div className="flex flex-col mx-5">
    <div className="grid grid-cols-2 items-center h-screen">
      <img
        className="ms-20"
        width="700px"
        src={product?.thumbnail}
        alt=""
      />

      <div>
        <h3 className="font-bold text-4xl">{product?.title}</h3>
        <h1 className="text-2xl font-bold">ML (3.4 FL. OZ)</h1>
        <h4 className="font-bold text-red-600 text-2xl">
          ₹ {product?.price}
        </h4>

        <p>
          <span>Description</span> : {product?.description}
        </p>

        {/* Buttons */}
        <div className="flex gap-4 mt-5">
          <button onClick={handleWishlist} className="bg-black rounded text-white p-2">
            Wishlist
          </button>

          <button className="bg-green-600 rounded text-white p-2">
            Add to cart
          </button>
        </div>

        {/* Reviews */}
        <div className="mt-8">
          <h3 className="font-bold text-xl mb-3">Client Reviews</h3>

          {product?.reviews?.length > 0 ? (
            product.reviews.map((item) => (
              <div key={item.date} className="shadow border rounded p-3 mb-3">
                <h5>
                  <span className="font-bold">{item.reviewerName}</span> :
                  <span> {item.comment}</span>
                </h5>

                <p>
                  Rating: {item.rating}
                  <i className="fa-solid fa-star text-yellow-400 ms-1"></i>
                </p>
              </div>
            ))
          ) : (
            <div className="font-bold text-red-600">
              No Reviews yet!!!
            </div>
          )}
        </div>
      </div>
    </div>
  </div>
</>
  )
}

export default view