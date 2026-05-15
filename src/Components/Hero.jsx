import Amazon from '../assets/amazon.png'
import Flipkart from '../assets/flipkart.png'
import heroImage from '../assets/hero_image.png'

function Hero() {
  return (
    <div className="flex items-center justify-between px-28 bg-white pt-16 pb-10">

      {/* Left Side */}
      <div className="flex flex-col w-[500px]">

        {/* Big Heading */}
        <h1 className="text-7xl font-black text-black uppercase w-[500px]">
          YOUR FEET <br />
          DESERVE <br />
          THE BEST
        </h1>

        {/* Description */}
        <p className="text-base font-normal text-gray-500 mt-6 leading-normal">
          YOUR FEET DESERVE THE BEST AND WE ARE HERE TO<br />
          HELP YOU WITH OUR SHOES. YOUR FEET DESERVE<br/>
          THE BEST AND WE ARE HERE TO HELP YOU WITH OUR<br/>
          SHOES.
        </p>

        {/* Buttons */}
        <div className="flex gap-5 mt-6">
          <button className="bg-red-600 text-white font-bold text-base w-40 h-12">
            Shop Now
          </button>
          <button className="bg-white text-black font-bold text-base w-40 h-12 border border-gray-400">
            Category
          </button>
        </div>

        {/* Also Available On */}
        <p className="text-sm font-light italic text-gray-400 mt-6">
          Also Available On
        </p>

        {/* Logos */}
        <div className="flex items-center gap-5 mt-6">
          <img
            src={Flipkart}
            alt="Flipkart"
            className="h-8 object-contain"
          />
          <img
            src={Amazon}
            alt="Amazon"
            className="h-8 object-contain"
          />
        </div>

      </div>

      {/* Right Side — Shoe Image */}
      <div>
        <img
          src={heroImage}
          alt="Nike Red Shoe"
          className="w-auto h-full object-contain"
        />
      </div>

    </div>
  )
}

export default Hero