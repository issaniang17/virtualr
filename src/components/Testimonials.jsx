import { testimonials } from "../constants"


const Testimonials = () => {
  return (
    <div className="mt-20 tracking-wide">
        <h2 className="text-3xl sm:text-5xl lg:text-7xl text-center my-10 lg:my-20">
            What people are saying
        </h2>
        <div className="flex flex-wrap justify-center">
            {testimonials.map((testimonial, index)=>(
                <div className="px-4 py-2 w-full sm:w-1/2 lg:w-1/3" key={index}>
                    <div className="bg-neutral border border-neutral-800 font-thin text-md rounded-md p-6">
                        <p>{testimonial.text}</p>
                        <div className="flex items-center mt-8">
                            <img src={testimonial.image} alt={testimonial.user} className="rounded-full w-12 h-12 mr-6 border border-neutral-300" />
                            <div>
                                <h6>{testimonial.user}</h6>
                                <span className="font-normal italic text-neutral-600">
                                    {testimonial.company}
                                </span>
                            </div>
                        </div>
                    </div>
                    
                </div>
            ))}
        </div>
    </div>
  )
}

export default Testimonials