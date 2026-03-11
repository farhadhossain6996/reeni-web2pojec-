import { FaArrowRight, FaFacebookF, FaFacebookMessenger, FaInstagram, FaLinkedinIn, FaTwitter } from "react-icons/fa";
<<<<<<< HEAD
import { IoClose } from "react-icons/io5";
import Container from '../Container';
import BanrImg from '/src/assets/banrImg.png';
import Heading from '/src/assets/Heading 2.png';
import logo from '/src/assets/Logo.png'
import phn from '/src/assets/phn.png'
import msg from '/src/assets/msg.png'
import location from '/src/assets/location.png'
import cardbanner from '/src/assets/cardbanner.png'
import WebDesign from '/src/assets/WEB DESIGN.png';
import preBuilt from '/src/assets/preBuilt.png';

import { useState } from "react";




const  Banner = () => {
const[isShow ,setShow] = useState(false);
 const toggleMenu = ()=> {
  setShow(!isShow);
 }         

  return (
    <div className='md:block mb-22.5 relative pt-25 hidden'>
<Container>
<div className="lg:flex justify-between items-center">

    {/* LEftSide */}
    <div className="font-bold font-rajdhani lg:w-[25%] w-full ">
        <h4 className=' text-[28px]'>Hello i’m</h4>
        <h1 className='lg:text-[90px] md:text-[45px] text-[38px] lg:leading-25.75  '>Brooklyn Simmons
</h1>
<button className=' bg-primary px-7.5 py-5.5 flex  items-center gap-x-1.5 rounded-full font-medium font-rubik text-base text-white '> View Portfolio <FaArrowRight />
=======
import Container from '../Container';
import BanrImg from '/src/assets/banrImg.png';
import Heading from '/src/assets/Heading 2.png';
import Marketing from '/src/assets/Marketing.png';
import UiDesign from '/src/assets/UiDesign.png';
import WebDesign from '/src/assets/WEB DESIGN.png';
import webdesign from '/src/assets/webdesign.png';
import WebResearch from '/src/assets/WebResearch.png';



export default function Banner() {
  return (
    <div className='mb-22.5 relative pt-25'>
<Container>
<div className="flex justify-between items-center">

    {/* LEftSide */}
    <div className="font-bold font-rajdhani">
        <h4 className=' text-[28px]'>Hello i’m</h4>
        <h1 className='text-[90px]'>Brooklyn <br/>Simmons
</h1>
<button className=' bg-primary px-7.5 py-5.5 flex  items-center gap-x-1.5 rounded-full font-medium font-rubik text-4 text-white'> View Portfolio <FaArrowRight />
>>>>>>> 3f77ff7d08984ad25dd02ed1acf674819b15001c
</button>
    </div>
 {/* Middlepart */}

<<<<<<< HEAD
    <div className="relative items-center lg:w-[50%] w-full ">
       <div className="absolute -bottom-14 -right-65.5 z-0 w-267.75  ">
         <img src={Heading}  />
       </div>
       <div className="absolute -bottom-15 left-4 z-20  w-[754.36px]  ">
         <img src={WebDesign}  />
       </div>
<div className="relative z-10 ">
    <div className="">
      <img src={BanrImg} />
    </div>
=======
    <div className="relative items-center">
       <div className="absolute -bottom-14 -right-65.5 z-0 w-[1071px]">
         <img src={Heading}  />
       </div>
       <div className="absolute -bottom-15 left-4 z-20  w-[754.36px]">
         <img src={WebDesign} alt="" />
       </div>
<div className="relative z-10">
    <img src={BanrImg} />
>>>>>>> 3f77ff7d08984ad25dd02ed1acf674819b15001c
</div>





    </div>
 {/* RightPart */}

<<<<<<< HEAD
    <div className=" lg:mt-0  mt:10 lg:w-[25%] w-full">
<div className="font-rubik font-normal text-4 ">
<p className='text-black my-5'>About Me</p>
<p className='text-[#5D6570] '>A personal <span className='text-primary'>portfolio</span> is a collection of to <br />
your work, that is achievements, and a <br />
skills that <span className='text-primary'>web design</span> highlights in your</p>
</div>
<div className="mt-10">
    <p className='font-rubik font-normal text-4 pb-2.5 text-black'>Find me on</p>
<div className="flex items-center gap-x-2">
    <div className="bg-hedicon/6 p-3 inline-block hover:bg-primary hover:text-white ease-in-out  duration-300 cursor-pointer rounded-full">
<FaInstagram  />
</div>
<div className="bg-hedicon/6 p-3 inline-block hover:bg-primary hover:text-white ease-in-out  duration-300 cursor-pointer rounded-full">
<FaLinkedinIn />
</div>
<div className="bg-hedicon/6 p-3 inline-block hover:bg-primary hover:text-white ease-in-out  duration-300 cursor-pointer rounded-full">
<FaTwitter  />
</div>
<div className="bg-hedicon/6 p-3 inline-block hover:bg-primary hover:text-white ease-in-out  duration-300 cursor-pointer rounded-full">
=======
    <div className="">
<div className="font-rubik font-normal text-4 pb-10">
<p className='text-black pb-5'>About Me</p>
<p className='text-[#5D6570]'>A personal <span className='text-primary'>portfolio</span> is a collection of to <br />
your work, that is achievements, and a <br />
skills that <span className='text-primary'>web design</span> highlights in your</p>
</div>
<div className="">
    <p className='font-rubik font-normal text-4 pb-[10px] text-black'>Find me on</p>
<div className="flex items-center gap-x-2">
    <div className="bg-hedicon/6 p-3 inline-block hover:scale-110 ease-in-out  duration-300 cursor-pointer rounded-full">
<FaInstagram  />
</div>
<div className="bg-hedicon/6 p-3 inline-block hover:scale-110 ease-in-out  duration-300 cursor-pointer rounded-full">
<FaLinkedinIn />
</div>
<div className="bg-hedicon/6 p-3 inline-block hover:scale-110 ease-in-out  duration-300 cursor-pointer rounded-full">
<FaTwitter  />
</div>
<div className="bg-hedicon/6 p-3 inline-block hover:scale-110 ease-in-out  duration-300 cursor-pointer rounded-full">
>>>>>>> 3f77ff7d08984ad25dd02ed1acf674819b15001c
<FaFacebookF  />
</div>
</div>
</div>
    </div>
</div>

</Container>
<<<<<<< HEAD

<div className="fixed z-40  lg:top-71 right-0 bottom-10">
  <img src={preBuilt} />
</div>



 {!isShow && (
<div onClick={toggleMenu} className="fixed z-40  lg:top-169.5 right-5 bottom-10 cursor-pointer">
    <div className="bg-primary p-3 rounded-full inline-block text-white ">
<FaFacebookMessenger size={30} />
</div>
</div>


 )}
 
{isShow && (
<div className="w-100 bg-[#F4F4F4]  top-20 right-0 z-30 fixed ">
          <div className=" flex items-center justify-between px-7.5  py-5.5  bg-[#EDEDED] ">

     <img src={logo}  />

          
<div onClick={toggleMenu}  className="text-primary cursor-pointer rounded-full  hover:bg-primary ease-in-out duration-300 hover:text-white ">
<IoClose  size={30}/>
</div>
    


          </div>


          <div className=" px-7.5  py-7.5">
            <img src={cardbanner} alt="cardbanner" />

            <div>
              <h5 className=" font-secondary font-bold text-[20px] text-[#141414] mt-7.5 mb-4">
                Freelancer delivering exceptional Webflow, and Next.js
                solutions.
              </h5>
              <p className=" font-secondary font-normal text-[16px] text-[#5D6570]">
                I am a skilled freelancer specializing in Webflow development,
                Figma design, and Next.js projects. I deliver creative, dynamic,
                and user-centric web solutions.
              </p>
            </div>

            <div className="mt-9.75 mb-5.5">
              <div className=" flex items-center gap-x-5 mb-5">
                <div>
                  <img src={phn} alt="phone" />
                </div>
                <div>
                  <h6 className=" font-primary font-semibold text-[15px] text-primary">
                    Call Now
                  </h6>
                  <p
                    className=" font-secondary font-normal text-[16px] text-[#141414]"
                  >+92 (8800) - 98670
                  </p>
                </div>
              </div>

              <div className=" flex items-center gap-x-5 mb-5">
                <div>
                  <img src={msg} alt="msg" />
                </div>
                <div>
                  <h6 className=" font-primary font-semibold text-[15px] text-primary">
                    Mail Us
                  </h6>
                  <p
                    className=" font-secondary font-normal text-[16px] text-[#141414]"
                  >
                    example@info.com
                  </p>
                </div>
              </div>

              <div className=" flex items-center gap-x-5">
                <div>
                  <img src={location} alt="location" />
                </div>
                <div>
                  <h6 className=" font-primary font-semibold text-[15px] text-primary">
                    My Address
                  </h6>
                  <p
                    className=" font-secondary font-normal text-[16px] text-[#141414]"
                  > 66 Broklyant, New York 3269
                  </p>
                </div>
              </div>
            </div>

            <div>
              <p className=" font-primary font-medium text-[16px] text-[#141414] mb-3.75">
                find with me
              </p>
</div>






    </div>
    </div>



 )}






{/* Card */}

  
=======
<div className="fixed z-40  lg:top-169.5 right-5 bottom-10">
    <div className="bg-primary p-3 rounded-full inline-block text-white ">
<FaFacebookMessenger  />
</div>
</div>

{/* //////////bottom part1 */}


<div className="mt-[109.5px]">
    <Container>
<div class="  lg:flex  justify-between items-center gap-7.5  ">
  <div className="border-3 border-primary/16 rounded-2xl lg:w-[25%] w-full lg:mt-0 mt-7.5 py-10.25">
  <div className="text-center">
    <img src={webdesign} className='mx-auto '  />
    <div className="">
      <p className='text-[24px] font-bold font-rajdhani text-black leading-8.5 text-center mt-7.5'>Web Design</p>
    <p className='text-[#5D6570] font-rubik font-normal text-base leading-6.5 text-center mt-2.5 '>120 Projects</p>
    </div>
  </div>
  
  </div>
  <div className="border-3 border-primary/16 rounded-2xl lg:w-[25%] w-full lg:mt-0 mt-7.5 py-10.25">
 <div className="text-center">
    <img src={UiDesign} className='mx-auto '  />
    <p className='text-[24px] font-bold font-rajdhani text-black leading-8.5 text-center mt-7.5'>Ui/Ux Design</p>
    <p className='text-[#5D6570] font-rubik font-normal text-base leading-6.5 text-center mt-2.5 '>241 Projects</p>
  </div>


  </div>
  <div className="border-3 border-primary/16 rounded-2xl lg:w-[25%] w-full lg:mt-0 mt-7.5 py-10.25">
  <div className="text-center">
    <img src={WebResearch} className='mx-auto '  />
    <p className='text-[24px] font-bold font-rajdhani text-black leading-8.5 text-center mt-7.5'>Web Research</p>
    <p className='text-[#5D6570] font-rubik font-normal text-base leading-6.5 text-center mt-2.5 '>240 Projects</p>
  </div>
  </div>
  <div className="border-3 border-primary/16 rounded-2xl lg:w-[25%] w-full lg:mt-0 mt-7.5 py-10.25">
  <div className="text-center">
    <img src={Marketing} className='mx-auto '  />
    <p className='text-[24px] font-bold font-rajdhani text-black leading-8.5 text-center mt-7.5'>Marketing</p>
    <p className='text-[#5D6570] font-rubik font-normal text-base leading-6.5 text-center mt-2.5 '>331 Prodect</p>
  </div>
  </div>
</div>

    </Container>
</div>


{/* //// experiencepart */}
<div className="mt-22.5">
<Container>
<div className="lg:flex items-center justify-between">
   <div className="bg-secondariy   lg:px-13 px-5 lg:pt-9 pt-7.5 lg:pb-13 pb-7.5 rounded-2xl ">
     <div className="flex items-center gap-x-11 ">
        <p className='lg:text-[167px] text-[100px] font-bold text-primary font-inte lg:leading-45.75 leading-25 '>25</p>
        <p className='lg:text-[48px] text-[26px] font-bold font-rajdhani lg:leading-15.5 leading-9'>Years Of <br />experience</p>
    </div>
        <p className='text-[#141414] lg:text-base text-[14px] font-rubik font-normal leading-6.5 lg:mt-10 mt-3 lg:w-[518.5px]'>Business consulting consultants provide expert advice and guida the a businesses to help theme their performance efficiency</p>
   </div>
   <div className=" lg:mt-0 mt-5">
        <div className="bg-secondariy rounded-2xl border-b-3 border-r-3 border-primary  text-center">
<p className='pt-[37.58px] pb-1 text-[45.9px] font-inter font-bold'>20k+</p>
<p className='text-base font-rubik font-normal text-[#5D6570] pb-8 px-17'>Our Project Complete</p>
    </div>
    
        <div className="bg-secondariy rounded-2xl border-b-3 border-r-3 border-primary  text-center mt-7.5">
<p className='pt-8 pb-1 text-[45.9px] font-inter font-bold'>200+</p>
<p className='text-base font-rubik font-normal text-[#5D6570] pb-8 px-17'>Clients Reviews</p>
        </div>

   </div>
   <div className="lg:mt-0 mt-5">
        <div className="bg-secondariy rounded-2xl border-b-3 border-r-3 border-primary  text-center">
<p className='pt-8 pb-1 text-[45.9px] font-inter font-bold'>10k+</p>
<p className='text-base font-rubik font-normal text-[#5D6570] pb-8 px-17'>Our Natural Products</p>
    </div>
    
        <div className="bg-secondariy rounded-2xl border-b-3 border-r-3 border-primary text-center mt-7.5">
<p className='pt-8 pb-1 text-[45.9px] font-inter font-bold'>1,000+</p>
<p className='text-base font-rubik font-normal text-[#5D6570] pb-8 px-17 '>our Satisfied Clientd</p>
        </div>

   </div>
   
</div>

</Container>

</div>

>>>>>>> 3f77ff7d08984ad25dd02ed1acf674819b15001c
    </div>
  )
}


<<<<<<< HEAD
export default Banner;
=======

>>>>>>> 3f77ff7d08984ad25dd02ed1acf674819b15001c




// https://github.com/Dipokdas347250/reeni/blob/main/src/components/Service.jsx