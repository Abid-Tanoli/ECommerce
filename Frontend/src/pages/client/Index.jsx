import React from 'react'
import ProductCard from '../../components/ProductCard'

const Home = () => {
  return (
    <>
      <div>
        <div className="flex flex-row justify-between mt-5 ">
          <div className='mt-3 items-center justify-center '>
            <h1 className="text-2xl font-bold text-blue-600">Welcome to LowPriceMart 🛍️</h1>
            <p className="mt-2 text-gray-600">Your best place for affordable products</p></div>

          <div>
          


<form class="max-w-sm mx-auto">
  <label for="countries" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Select an option</label>
  <select id="countries" class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500">
    <option selected>Select Category</option>
    <option value="US">United States</option>
    <option value="CA">Canada</option>
    <option value="FR">France</option>
    <option value="DE">Germany</option>
  </select>
</form>



          </div>
        </div>




<div id="default-carousel" class="relative w-full" data-carousel="slide">
    <div class="relative h-56 overflow-hidden rounded-lg md:h-96">
        <div class="duration-700 ease-in-out" data-carousel-item>
            <img src="licensed-image.jpeg" class="absolute block w-full -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2" alt="..." />
        </div>
        <div class="hidden duration-700 ease-in-out" data-carousel-item>
            <img src="https://flowbite.com/docs/images/carousel/carousel-5.svg" class="absolute block w-full -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2" alt="..." />
        </div>
        <div class="duration-700 ease-in-out" data-carousel-item>
            <img src="https://flowbite.com/docs/images/carousel/carousel-5.svg" class="absolute block w-full -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2" alt="..." />
        </div>
        <div class="duration-700 ease-in-out" data-carousel-item>
            <img src="/docs/images/carousel/carousel-4.svg" class="absolute block w-full -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2" alt="..." />
        </div>
        <div class="duration-700 ease-in-out" data-carousel-item>
            <img src="/docs/images/carousel/carousel-5.svg" class="absolute block w-full -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2" alt="..." />
        </div>
    </div>
    <div class="absolute z-30 flex -translate-x-1/2 bottom-5 left-1/2 space-x-3 rtl:space-x-reverse">
        <button type="button" class="w-3 h-3 rounded-full" aria-current="true" aria-label="Slide 1" data-carousel-slide-to="0"></button>
        <button type="button" class="w-3 h-3 rounded-full" aria-current="false" aria-label="Slide 2" data-carousel-slide-to="1"></button>
        <button type="button" class="w-3 h-3 rounded-full" aria-current="false" aria-label="Slide 3" data-carousel-slide-to="2"></button>
        <button type="button" class="w-3 h-3 rounded-full" aria-current="false" aria-label="Slide 4" data-carousel-slide-to="3"></button>
        <button type="button" class="w-3 h-3 rounded-full" aria-current="false" aria-label="Slide 5" data-carousel-slide-to="4"></button>
    </div>
    <button type="button" class="absolute top-0 start-0 z-30 flex items-center justify-center h-full px-4 cursor-pointer group focus:outline-none" data-carousel-prev>
        <span class="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/30 dark:bg-gray-800/30 group-hover:bg-white/50 dark:group-hover:bg-gray-800/60 group-focus:ring-4 group-focus:ring-white dark:group-focus:ring-gray-800/70 group-focus:outline-none">
            <svg class="w-4 h-4 text-white dark:text-gray-800 rtl:rotate-180" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 6 10">
                <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 1 1 5l4 4"/>
            </svg>
            <span class="sr-only">Previous</span>
        </span>
    </button>
    <button type="button" class="absolute top-0 end-0 z-30 flex items-center justify-center h-full px-4 cursor-pointer group focus:outline-none" data-carousel-next>
        <span class="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/30 dark:bg-gray-800/30 group-hover:bg-white/50 dark:group-hover:bg-gray-800/60 group-focus:ring-4 group-focus:ring-white dark:group-focus:ring-gray-800/70 group-focus:outline-none">
            <svg class="w-4 h-4 text-white dark:text-gray-800 rtl:rotate-180" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 6 10">
                <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m1 9 4-4-4-4"/>
            </svg>
            <span class="sr-only">Next</span>
        </span>
    </button>
</div>


<div className='flex flex-wrap gap-15 justify-center'>
  <ProductCard />
  <ProductCard />
  <ProductCard />
  <ProductCard />
</div>



      <div className='bg-red-700 h-70 w-360 flex items-center justify-center text-white text-8xl text-bold'>New Arival</div>
        <div className='grid grid-cols-5 h-auto w-360 mt-20 mb-20 gap-4'>
          <span>
            <img className='bg-indigo-500 h-50 w-100 border-black border-md' src="" alt="" />
            <h1 className='text-blue-700'>Lorem ipsum dolor sit.</h1>
            <p className='text-gray-600'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cum, iure?</p>
          </span>
          <span>
            <img className='bg-indigo-500 h-50 w-100 border-black border-md' src="" alt="" />
            <h1 className='text-blue-700'>Lorem ipsum dolor sit.</h1>
            <p className='text-gray-600'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cum, iure?</p>
          </span>
          <span>
            <img className='bg-indigo-500 h-50 w-100 border-black border-md' src="" alt="" />
            <h1 className='text-blue-700'>Lorem ipsum dolor sit.</h1>
            <p className='text-gray-600'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cum, iure?</p>
          </span>
          <span>
            <img className='bg-indigo-500 h-50 w-100 border-black border-md' src="" alt="" />
            <h1 className='text-blue-700'>Lorem ipsum dolor sit.</h1>
            <p className='text-gray-600'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cum, iure?</p>
          </span>
          <span>
            <img className='bg-indigo-500 h-50 w-100 border-black border-md' src="" alt="" />
            <h1 className='text-blue-700'>Lorem ipsum dolor sit.</h1>
            <p className='text-gray-600'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cum, iure?</p>
          </span>
          <span>
            <img className='bg-indigo-500 h-50 w-100 border-black border-md' src="" alt="" />
            <h1 className='text-blue-700'>Lorem ipsum dolor sit.</h1>
            <p className='text-gray-600'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cum, iure?</p>
          </span>
          <span>
            <img className='bg-indigo-500 h-50 w-100 border-black border-md' src="" alt="" />
            <h1 className='text-blue-700'>Lorem ipsum dolor sit.</h1>
            <p className='text-gray-600'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cum, iure?</p>
          </span>
          <span>
            <img className='bg-indigo-500 h-50 w-100 border-black border-md' src="" alt="" />
            <h1 className='text-blue-700'>Lorem ipsum dolor sit.</h1>
            <p className='text-gray-600'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cum, iure?</p>
          </span>
          <span>
            <img className='bg-indigo-500 h-50 w-100 border-black border-md' src="" alt="" />
            <h1 className='text-blue-700'>Lorem ipsum dolor sit.</h1>
            <p className='text-gray-600'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cum, iure?</p>
          </span>
          <span>
            <img className='bg-indigo-500 h-50 w-100 border-black border-md' src="" alt="" />
            <h1 className='text-blue-700'>Lorem ipsum dolor sit.</h1>
            <p className='text-gray-600'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cum, iure?</p>
          </span>
          <span>
            <img className='bg-indigo-500 h-50 w-100 border-black border-md' src="" alt="" />
            <h1 className='text-blue-700'>Lorem ipsum dolor sit.</h1>
            <p className='text-gray-600'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cum, iure?</p>
          </span>

        </div>
        <div className='bg-red-700 h-70 w-360 flex items-center justify-center text-white text-8xl text-bold'>Deal's To Avail</div>
      </div>

      <div className='grid grid-cols-5 h-auto w-360 mt-20 mb-20 gap-4'>
        <span>
          <img className='bg-indigo-500 h-50 w-100 border-black border-md' src="" alt="" />
          <h1 className='text-blue-700'>Lorem ipsum dolor sit.</h1>
          <p className='text-gray-600'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cum, iure?</p>
        </span>
        <span>
          <img className='bg-indigo-500 h-50 w-100 border-black border-md' src="" alt="" />
          <h1 className='text-blue-700'>Lorem ipsum dolor sit.</h1>
          <p className='text-gray-600'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cum, iure?</p>
        </span>
        <span>
          <img className='bg-indigo-500 h-50 w-100 border-black border-md' src="" alt="" />
          <h1 className='text-blue-700'>Lorem ipsum dolor sit.</h1>
          <p className='text-gray-600'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cum, iure?</p>
        </span>
        <span>
          <img className='bg-indigo-500 h-50 w-100 border-black border-md' src="" alt="" />
          <h1 className='text-blue-700'>Lorem ipsum dolor sit.</h1>
          <p className='text-gray-600'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cum, iure?</p>
        </span>
        <span>
          <img className='bg-indigo-500 h-50 w-100 border-black border-md' src="" alt="" />
          <h1 className='text-blue-700'>Lorem ipsum dolor sit.</h1>
          <p className='text-gray-600'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cum, iure?</p>
        </span>
        <span>
          <img className='bg-indigo-500 h-50 w-100 border-black border-md' src="" alt="" />
          <h1 className='text-blue-700'>Lorem ipsum dolor sit.</h1>
          <p className='text-gray-600'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cum, iure?</p>
        </span>
        <span>
          <img className='bg-indigo-500 h-50 w-100 border-black border-md' src="" alt="" />
          <h1 className='text-blue-700'>Lorem ipsum dolor sit.</h1>
          <p className='text-gray-600'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cum, iure?</p>
        </span>
        <span>
          <img className='bg-indigo-500 h-50 w-100 border-black border-md' src="" alt="" />
          <h1 className='text-blue-700'>Lorem ipsum dolor sit.</h1>
          <p className='text-gray-600'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cum, iure?</p>
        </span>
        <span>
          <img className='bg-indigo-500 h-50 w-100 border-black border-md' src="" alt="" />
          <h1 className='text-blue-700'>Lorem ipsum dolor sit.</h1>
          <p className='text-gray-600'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cum, iure?</p>
        </span>
        <span>
          <img className='bg-indigo-500 h-50 w-100 border-black border-md' src="" alt="" />
          <h1 className='text-blue-700'>Lorem ipsum dolor sit.</h1>
          <p className='text-gray-600'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cum, iure?</p>
        </span>
        <span>
          <img className='bg-indigo-500 h-50 w-100 border-black border-md' src="" alt="" />
          <h1 className='text-blue-700'>Lorem ipsum dolor sit.</h1>
          <p className='text-gray-600'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cum, iure?</p>
        </span>

      </div>
    </>
  )
}

export default Home
