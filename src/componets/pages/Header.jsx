import { FaInstagram ,FaLinkedinIn,FaTwitter,FaFacebookF} from "react-icons/fa";
import { HiMenuAlt1 } from "react-icons/hi";
import { CiMenuFries } from "react-icons/ci";
import Container from '../Container';
import Logo from '/src/assets/Logo.png';


export default function  () {
  return (
    <div className='bg-header py-5 fixed w-full z-50'> 
    <Container>
<div className="flex items-center justify-between">

    <div className="">
        <img src={Logo} />

    </div>

<div className="">
    <ul className=' text-base font-bold font-rajdhani flex  items-center gap-x-8'>
        <li className="hover:text-primary duration-300 ease-in-out cursor-pointer">Home</li>
        <li className="hover:text-primary duration-300 ease-in-out cursor-pointer">About</li>
        <li className="hover:text-primary duration-300 ease-in-out cursor-pointer">Services</li>
        <li className="hover:text-primary duration-300 ease-in-out cursor-pointer">Blog</li>
        <li className="hover:text-primary duration-300 ease-in-out cursor-pointer">Project</li>
        <li className="hover:text-primary duration-300 ease-in-out cursor-pointer">Contact</li>
    </ul>
</div>
<div className="flex items-center gap-x-2 ">
<div className="bg-hedicon/6 p-3 inline-block hover:scale-110 ease-in-out  duration-300 cursor-pointer rounded-full">
<FaInstagram  />
</div>
<div className="bg-hedicon/6 p-3 inline-block hover:scale-110 ease-in-out  duration-300 cursor-pointer rounded-full">
<FaLinkedinIn />
</div>
<div className="bg-hedicon/6 p-3 inline-block hover:scale-110 ease-in-out  duration-300 cursor-pointer rounded-full">
<FaTwitter />
</div>
<div className="bg-hedicon/6 p-3 inline-block hover:scale-110 ease-in-out  duration-300 cursor-pointer rounded-full">
<FaFacebookF  />
</div>
<div className="bg-[#FF494A] p-[13.5px] rounded-full gap-x-6">
<CiMenuFries className='w-3.5 h-3.5 text-white font-bold'/>
</div>

</div>

{/* mobileDevise */}

<div className=" bg-primary p-3 rounded-full inline-block text-white lg:hidden">
    <HiMenuAlt1 />


      <ul className=' text-base font-bold font-rajdhani flex  items-center gap-x-8'>
        <li className="hover:text-primary duration-300 ease-in-out cursor-pointer">Home</li>
        <li className="hover:text-primary duration-300 ease-in-out cursor-pointer">About</li>
        <li className="hover:text-primary duration-300 ease-in-out cursor-pointer">Services</li>
        <li className="hover:text-primary duration-300 ease-in-out cursor-pointer">Blog</li>
        <li className="hover:text-primary duration-300 ease-in-out cursor-pointer">Project</li>
        <li className="hover:text-primary duration-300 ease-in-out cursor-pointer">Contact</li>
    </ul>
</div>




</div>

    </Container>
    
    </div>
  )
}

