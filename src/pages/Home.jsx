import React from 'react'
import Header from '../Components/Header'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from 'react'
import { fetchProducts } from '../redux/slices/productSlice'
const Home = () => {
  const dispatch = useDispatch()
  const { allProducts, loading,errorMsg} = useSelector(state=>state.productReducer)
  console.log(allProducts, loading,errorMsg);
  
  useEffect(()=>{
    dispatch(fetchProducts())
  },[])
  return (
    <>
    <Header insideHome={true}/>
    <div style={{paddingTop:'100px'}} className='container px-4 mx-auto'>
      {loading ?
      <div className='flex justify-center items-center my-5 text-lg'>
        <img width={'70px'} height={'70px'} src="https://media.tenor.com/khzZ7-YSJW4AAAAM/cargando.gif" alt="" />
        Loading....
      </div>
      :
     <><div className='grid grid-cols-4 gap-4'>
      {
        allProducts?.length>0 ?
      
      allProducts?.map(product=>(
          <div key={product.id} className='rounded border p-2 shadow'>
          <img src={product?.thumbnail} alt="" />
          <Link to={`/${product?.id}/view`}><h1 className='text-xl text-center'>The vouyage <br /> <span className='text-base'>EDP 100ML/12OZ</span></h1></Link>
          
        </div>
      ))
        :
        <div className='flex justify-center items-center font-bold text-red-600 my-5 text-lg'>
          Product not Found!!!
      </div>
}
</div>
      </> 
      }
    </div>
    </>
  )
}

export default Home