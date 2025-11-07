import React from 'react'
import img1 from '../assets/Images/img1.webp'
import img2 from '../assets/Images/img2.webp'
import img3 from '../assets/Images/img3.webp'
import img4 from '../assets/Images/img4.webp'
import img5 from '../assets/Images/img5.webp'
import img6 from '../assets/Images/img6.webp'
import img7 from '../assets/Images/img7.webp'
import img8 from '../assets/Images/img8.webp'
import img9 from '../assets/Images/img9.webp'
import img10 from '../assets/Images/img10.webp'

const AiGallery = () => {
  return (
    <div className='container mx-auto p-4'>
      <h1 className='text-4xl underline font-bold text-green-600 text-center p-5'>AI Gallery</h1>
      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'>
        {images.map((image) => (
          <div key={image.id} className='border rounded-lg overflow-hidden  shadow-md hover:shadow-lg transition'>
            <img src={image.src} alt={`AI generated ${image.id}`} className='w-full h-56 object-cover transform transition-transform duration-300 hover:scale-105' />
          </div>
        ))}
      </div>
    </div>
  )
}

export default AiGallery


const images = [
  { id: 1, src: img1 },
  { id: 2, src: img2 },
  { id: 3, src: img3},
  { id: 4, src: img4 },
  { id: 5, src: img5 },
  { id: 6, src: img6 },
  { id: 7, src: img7 },
  { id: 8, src: img8 },
  { id: 9, src: img9 },
  { id: 10, src: img10 },
];
