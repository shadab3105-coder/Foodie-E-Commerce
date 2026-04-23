import React, { useContext, useState } from 'react'
import Nav from '../components/Nav'
import { Category } from '../Category'
import Card from '../components/Card'
import { food_items } from '../food'
import { dataContext } from '../context/userContext'
import { RxCross2 } from "react-icons/rx";
import Card2 from '../components/Card2'
import { useSelector } from 'react-redux'
import { toast } from 'react-toastify'



const Home = () => {


      //extra gpt code
  const [showForm, setShowForm] = useState(false);
  const [data, setData] = useState({
    address: "",
    pincode: ""
  });

  let { input, cate, setCate, showCart, setShowCart } = useContext(dataContext)  //ab Category "cate" mei change hogya bcz of hooks
  let items = useSelector(state => state.cart)  //hmko main home ke andar hi access krna h

  function filter(category) {      //function brain jisse click hone pe filter hga
    if (category === "All") {
      setCate(food_items)
    }
    else {
      let newList = food_items.filter((item) => (item.food_category === category))
      setCate(newList)
    }
  }


  //extra gpt code
  const handleSubmit = () => {
    if (!data.address || !data.pincode) {
      alert("Please fill all fields");
      return;
    }

    console.log("Order Address:", data);

    alert("Order placed successfully!");

    setShowForm(false);


  };

  let subtotal = items.reduce((total, item) => total + (item.price * item.qty), 0)
  let deliveryFee = 50
  let taxes = Math.floor(subtotal * (0.5 / 100))
  let Total = Math.floor(subtotal + deliveryFee + taxes)


  return (
    <div className='min-h-screen bg-blue-200'>
      <Nav />

      {/*YE DEKHO NICHE WALA PART SIRF CATEGORIES SECTION KA H ISLYE IF-ELSE ISI PE HI KAAM KREGA SIRF*/}

      {!input ? <div className='flex flex-wrap justify-center gap-4 p-4 font-bold max-w-5xl mx-auto'>

        {Category.map((item) => (
          <div

            onClick={() => filter(item.name)}
            className='flex flex-col items-center justify-center bg-white p-4 rounded 
                       w-[35%] md:w-[20%] lg:w-[12%]
                       hover:shadow-2xl hover:bg-red-200 transition duration-300 cursor-pointer'>

            <div className='text-2xl md:text-3xl'>
              {item.icon}
            </div>

            <p className='text-sm md:text-base mt-1'>
              {item.name}
            </p>

          </div>
        ))}

      </div> : null}

      {/*ye tab show hoga after input word not match with any category*/}


      {/*Card Section*/}
      {cate.length > 0 ? <>   {/*cate.lengt mtlb ek bhi item ka whole word*/}
        <div className='w-full flex flex-wrap gap-5 px-5 justify-center '>
          {cate.map((item) => (
            <Card
              key={item.id}
              name={item.food_name}
              image={item.food_image}
              price={item.price}
              id={item.id}
              type={item.food_type}
            />
          ))}

        </div>
      </> : <div className='text-center text-green-800 text-3xl font-semibold'>No items found😢</div>}




      {/*Cart Section Bar*/}
      <div className={`overflow-y-auto fixed top-0 right-0 h-full w-[450px] transition-all duration-500 bg-white shadow-xl ${showCart ? "translate-x-0" : "translate-x-full "}`}>
        <header className='text-green-400 text-xl p-2 font-semibold flex justify-between'>

          <span>Order Items</span>
          <p className='text-3xl cursor-pointer' onClick={() => setShowCart(false)}><RxCross2 /></p>

        </header>

        {/*Card2 Section*/}
        <div className='flex flex-col gap-3'>
          {items.map((item) => (
            <Card2 name={item.name} price={item.price} image={item.image} id={item.id} qty={item.qty} />
          ))}

        </div>

        {/*Margin line for price cost*/}
        {items.length > 0 ? <>
          <div>
            <hr className="border-t-2 w-[90%] mx-auto border-black mt-2" />

            {/* Price section */}


            <div className=' mt-2 flex flex-col gap-2'>
              <div className='flex flex-row justify-between ml-12 w-[80%]'>
                <span className='font-semibold'>Subtotal</span>
                <span className='text-green-400 text-xl text-base font-semibold'>₹ {subtotal}/-</span>
              </div>
              <div className='flex flex-row justify-between ml-12 w-[80%]'>
                <span className='font-semibold'>Delivery Fee</span>
                <span className='text-green-400 text-xl text-base font-semibold'>₹ {deliveryFee}/-</span>
              </div>
              <div className='flex flex-row justify-between ml-12 w-[80%]'>
                <span className='font-semibold'>Taxes</span>
                <span className='text-green-400 text-xl text-base font-semibold'>₹ {taxes}/-</span>
              </div>
              <div className='border-t-2 w-[90%] mx-auto border-black mt-4 flex flex-row justify-between  w-[80%]'>
                <span className='font-semibold ml-5'>Total</span>
                <span className='text-green-400 text-xl text-base font-semibold'>₹ {Total}/-</span>
              </div>
            </div>

            {/*Order Button*/}
            <div className="flex justify-center">
              <button className="bg-green-500 w-[60%] p-2 mt-3 rounded text-black font-semibold hover:scale-105 transition" onClick={() => {
                
                setShowForm(true)
              }}>
                Place Order
              </button>
            </div>
          </div>)</>
          : <div className='text-black font-bold text-center'>Empty Card</div>}



      </div>



      {/*extra gpt code*/}
      {showForm && (
        <div className="fixed top-0 left-0 w-full h-full bg-black/50 flex justify-center items-center">

          <div className="bg-white p-5 rounded w-[300px]">
            <h2 className="text-lg font-semibold mb-3">Enter Full Address</h2>

            <input
              placeholder="Enter Address"
              className="w-full border p-2 mb-2"
              value={data.address}
              onChange={(e) => setData({ ...data, address: e.target.value })}
            />

            <input
              type="text"
              placeholder="Pincode"
              className="w-full border p-2 mb-3"
              value={data.pincode}
              onChange={(e) => setData({ ...data, pincode: e.target.value })}
            />

            <button
              className="bg-green-500 text-white px-4 py-2 w-full"
              onClick={handleSubmit}
            >
              Confirm Order
            </button>
          </div>

        </div>
      )}

    </div>

  )
}

export default Home