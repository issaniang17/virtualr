import video1 from '../assets/video1.mp4'
import video2 from '../assets/video2.mp4'

const HeroSection = () => {
  return (
    <div className='flex flex-col items-center mt-6 lg:mt-20'>
        <h1 className='text-4xl sm:text-6xl lg:text-7xl tracking-wide text-center'>
            VirtualR build tools <span className='bg-linear-to-r from-orange-500 to-red-800 text-transparent bg-clip-text'>for developpers</span>
        </h1>
        <p className='mt-10 text-lg text-neutral-500 text-center max-w-4xl'>
            Empower your creativity and bring your VR app ideas to life with our intuitive development tools. GEt started today and turn your imagination into immersive reality!
        </p>
        <div className="flex justify-center my-10">
            <a href="#" className='bg-linear-to-r from-orange-500 to-orange-800 rounded-md py-3 px-4 mx-3'>
                Start for free
            </a>
            <a href="#" className='py-3 px-4 mx-3 rounded-md border'>
                Documentation
            </a>
        </div>
        <div className="flex justify-center mt-10">
            <video loop muted autoPlay className='rounded-lg w-1/2 shadow-orange-400 border border-orange-700 mx-2 my-4'>
                <source src={video1} type='video/mp4'/>
                Your browser does not support the video tag.
            </video>
            <video loop muted autoPlay className='rounded-lg w-1/2 shadow-orange-400 border border-orange-700 mx-2 my-4'>
                <source src={video2} type='video/mp4'/>
                Your browser does not support the video tag.
            </video>
        </div>
    </div>
  )
}

export default HeroSection