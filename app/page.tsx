import Image from 'next/image';
import React from 'react';

const page = () => {
  return (
    <div className='flex items-center justify-center h-screen w-screen overflow-x-hidden'>
    <div className="w-360 h-200 relative mx-auto my-auto ">
      <div className="bg-text w-180 h-125 absolute -left-40 -top-40">
        <Image src={`/bgtex.png`} alt="oreqs-logo" fill />
      </div>
      <div className="w-125 h-37.5 absolute top-55  left-[50%] -translate-x-[55%]">
        <Image src={`/logo.png`} alt="oreqs-logo" fill />
      </div>
      <div className="section-for-logo-and-text flex items-center justify-center absolute top-110.5 gap-20">
        <div className="text-[3.75rem] text-black">
          Your Platform for <br />
          <strong>Smarter</strong>Growth
        </div>
        <div className="separator border h-38 border-r-gray-200"></div>
        <div className="">
          <span className="text-[1.5rem] text-[#b4b4b4]">
            TOP BRANDS ARE ALREADY USING OREQS
          </span>
          <div className="flex items-center justify-between mt-8 gap-10">
            <div className="h-[4.0938rem] w-52 relative">
              <Image src={`/edupark.png`} alt="edupark" fill />
            </div>
            <div className="h-[4.0938rem] w-52 relative">
              <Image src={`/himjava.png`} alt="edupark" fill />
            </div>
            <div className="h-[4.0938rem] w-52 relative">
              <Image src={`/wonderland.png`} alt="edupark" fill />
            </div>
          </div>
        </div>
      </div>
      <div className="footer absolute top-182.5 w-full flex items-end justify-between">
        <div className="flags">
          <span className='text-[#b4b4b4] text-[1.5rem]'>AVAILABLE IN</span>
          <div className="h-[3.0938rem] w-120 relative mt-2">
            <Image src={`/flags.png`} alt="edupark" fill />
          </div>
        </div>
        <div className="contactinfo flex flex-col items-start ">
          <span className='text-[#b4b4b4] text-[1.5rem]'>CONTACT</span>
          <span className='text-black text-[2rem] font-bold'>sales@oreqs.com</span>
        </div>
        <div className="tos">
          <span className='text-[#b4b4b4] text-[1.5rem]'><span className='cursor-pointer hover:text-black'>TERMS OF USE </span>| <span className='cursor-pointer hover:text-black'>PRIVACY POLICY</span></span>
        </div>
      </div>
    </div>
    </div>
  );
};

export default page;
