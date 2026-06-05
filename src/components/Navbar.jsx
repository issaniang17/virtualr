import { Menu, X } from 'lucide-react'
import logo from '../assets/logo.png'
import { navItems } from '../constants'
import { useState } from 'react'
const Navbar = () => {
    const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false)
    const toggleNavbar = ()=>{
        setMobileDrawerOpen(!mobileDrawerOpen)
    }
  return (
    <nav className="sticky border-b border-neutral-700/80 top-0 z-50 backdrop-blur-lg py-3">
        <div className="container px-4 mx-auto relative text-sm">
            <div className="flex items-center justify-between">
                <div className="flex items-center shrink-0">
                    <img className='w-10 h-10 mr-2' src={logo} alt="logo" />
                    <span className='text-xl tracking-tight'>VirtualR</span>
                </div>
                <ul className='hidden lg:flex  ml-14 space-x-12'>
                    {navItems.map((item, index)=>(
                        <li key={index}>
                            <a href={item.href}>{item.label}</a>
                        </li>
                    ))}

                </ul>
                <div className="hidden lg:flex space-x-12 items-center justify-center">
                    <a href="#" className="py-2 px-3 border rounded-md">
                        Sign In
                    </a>
                    <a href="#" className="py-2 px-3 border rounded-md bg-linear-to-r from-orange-500 to-orange-800 ">
                        Create an account
                    </a>
                </div>
                <div className="lg:hidden md:flex flex-col justify-end">
                    <button onClick={toggleNavbar}>
                        {mobileDrawerOpen ? <X /> : <Menu />}
                    </button>
                </div>
            </div>
            {mobileDrawerOpen &&(
                <div className="lg:hidden flex flex-col justify-center items-center p-12 w-full bg-neutral-900 fixed right-0 z-20">
                    <ul>
                        {navItems.map((item, index)=>(
                            <li key={index} className='py-4'>
                                <a href={item.href}>{item.label}</a>
                            </li>
                        ))}
                    </ul>
                    <div className="flex space-x-6">
                        <a href="#" className="rounded-md  border py-2 px-3">
                            Sign In
                        </a>
                        <a href="#" className="rounded-md py-2 px-3 border bg-linear-to-r from-orange-500 to-orange-900">
                            Create an account
                        </a>
                    </div>
                </div>
            )
                }
        </div>
    </nav>
  )
}

export default Navbar