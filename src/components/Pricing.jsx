import { CheckCircle2 } from "lucide-react"
import { pricingOptions } from "../constants"

const Pricing = () => {
  return (
    <div className="mt-20">
        <h2 className="my-8 text-3xl sm:text-5xl lg:text-6xl tracking-wider text-center">
            Pricing
        </h2>
        <div className="flex flex-wrap">
            {pricingOptions.map((option, index)=>(
                <div className="w-full sm:w-1/2 lg:w-1/3 p-2" key={index}>
                    <div className="p-10 rounded-xl border border-neutral-700">
                        <p className="mb-8 text-4xl">
                            {option.title}
                            {option.title === 'Pro' && (
                                <span className="bg-linear-to-r from-orange-500 to-red-400 bg-clip-text text-transparent text-xl mb-4 ml-2">{' '}(Most popular)</span>
                            )}
                        </p>
                        <p className="mb-8">
                            <span className="mt-6 mr-2 text-5xl">{option.price}</span>
                            <span className="text-neutral-400 tracking-tight">/Month</span>
                        </p>
                        <ul>
                            {option.features.map((feature, index)=>(
                                <li key={index} className="mt-8 flex items-center">
                                    <CheckCircle2 />
                                    <span className="ml-2">{feature}</span>
                                </li>
                            ))}
                        </ul>
                        <a href="#" className="inline-flex justify-center items-center w-full h-12 text-center p-5 mt-20 tracking-tight text-xl border border-orange-900 rounded-lg hover:bg-orange-900 transition duration-200">Subscribe</a>
                    </div>
                </div>
            ))}
        </div>
    </div>
  )
}

export default Pricing