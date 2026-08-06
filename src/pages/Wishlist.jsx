import React from 'react'
import Header from '../Components/Header'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { removeItem } from '../redux/slices/wishlistSlice'

const Wishlist = () => {
  const dispatch = useDispatch()
  const userWishlist = useSelector(state => state.wishlistReducer)

  return (
    <>
      <Header />

<div style={{ paddingTop: "100px" }}>
  {userWishlist.length > 0 ? (
    <>
      <h1 className="text-4xl font-bold text-black px-5">
        My Favourites
      </h1>

      <div className="grid grid-cols-4 gap-4">
        {userWishlist.map((product) => (
          <div key={product.id} className="rounded border p-2 shadow">
            <img
              src={product.thumbnail}
              alt={product.title}
            />

            <Link to={`/${product.id}/view`}>
              <h1 className="text-xl text-center">
                {product.title}
              </h1>
            </Link>

            <div className="flex justify-evenly mt-3">
              <button onClick={()=>dispatch(removeItem(product?.id))}  className="text-xl">
                <i className="fa-solid fa-heart-circle-xmark text-red-500"></i>
              </button>

              <button className="text-xl">
                <i className="fa-solid fa-cart-plus text-green-500"></i>
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  ) : (
    <div className="flex justify-center items-center h-screen">
      <img
        src="https://media1.giphy.com/media/v1.Y2lkPTZjMDliOTUyb3pzdW82a241cTIycmRoN3F0c2R4bGtyYnNpdGwwdXkydnc5Nzc2cyZlcD12MV9naWZzX3NlYXJjaCZjdD1n/l3q2z8GufDVOn4XlK/giphy.gif"
        alt=""
      />
      <h1 className="text-3xl text-red-600">
        Your Wishlist is empty
      </h1>
    </div>
  )}
</div>
 </>
  )
}
export default Wishlist