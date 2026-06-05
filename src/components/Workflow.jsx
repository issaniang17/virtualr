import { CheckCircle2 } from "lucide-react"
import codeImg from "../assets/code.jpg"
import { checklistItems } from "../constants"

const Workflow = () => {
  return (
    <div className="mt-20">
        <h2 className="text-center text-3xl sm:text-5xl lg:text-6xl mt-6 tracking-wide">
            Accelerate your <span className="text-transparent bg-linear-to-r from-orange-500 to-orange-800 bg-clip-text">coding workflow.</span>
        </h2>
        <div className="flex flex-wrap justify-center">
            <div className="w-full lg:w-1/2 p-2">
                <img src={codeImg} alt="codeImg" />
            </div>
            <div className="p-12 w-full lg:w-1/2">
                {checklistItems.map((item, index)=>(
                    <div className="flex mb-12" key={index}>
                        <div className="text-green-400 rounded-full mx-6 bg-neutral-900 h-10 w-10 p-2 justify-center items-center">
                            <CheckCircle2 />
                        </div>
                        <div>
                            <h5 className="mt-1 mb-2 text-xl">{item.title}</h5>
                            <p className="text-neutral-500 text-md">{item.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </div>
  )
}

export default Workflow