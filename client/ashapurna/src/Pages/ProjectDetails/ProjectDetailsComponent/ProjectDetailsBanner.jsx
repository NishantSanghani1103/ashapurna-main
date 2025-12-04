import React from 'react'
import { MdLocationOn } from "react-icons/md";
import { LiaDownloadSolid } from "react-icons/lia";
import { IoCall } from "react-icons/io5";
export default function ProjectDetailsBanner() {
    return (
        <>
            <section className='max-w-full' id='projectDetailsBanner'>
                <div className='max-w-[1320px] lg:mx-auto mx-2'>
                    <div className='max-w-full' id='bannerImages'>
                        <figure className='lg:block sm:block hidden'>
                            <img src="/images/mb_web_banner__04-1747209144.webp" alt="" />
                        </figure>

                        <figure className='lg:hidden sm:hidden block'>
                            <img src="/images/mb_web_banner__1x1-1747209236.webp" alt="" />
                        </figure>
                    </div>

                    <div className='max-w-full p-5 border-b-10 rounded-xl border-[#be8553] bg-white shadow-lg  my-5'>
                        <div className='grid lg:grid-cols-2 sm:grid-cols-2'>
                            <div className='flex   lg:gap-5 gap-2'>
                                <figure className='flex gap-2 flex-shrink-0'>
                                    <img className=' lg:w-[156px] sm:w-[80px] w-[80px] lg:h-auto h-[80px]' src="/images/mb_logo_a-1699176365.jpg" alt="" />
                                    <div className='h-1/2 lg:block hidden self-center border border-[#be8553]'></div>
                                </figure>
                                <div className='self-center' id='details'>
                                    <h2 className='lg:text-2xl text-xl text-[#062f43] font-semibold capitalize '>Ashapurna Mohan Bagh</h2>
                                    <p className='sub-heading-color text-sm capitalize py-1 '>Near ITC Hotel, Uchiyarda, Jodhpur, Rajasthan</p>
                                    <div className='flex   lg:flex-row sm:flex-row flex-col gap-2 my-2' id='btn'>
                                        <button className='capitalize text-[#be8553] p-1   border border-[#be8553] flex  items-center cursor-pointer  rounded-sm bg-white'>
                                            <MdLocationOn />
                                            get directions</button>

                                        <div className='bg-[#062f43] p-2 flex justify-center items-center rounded-sm'>
                                            <p className='text-white'>35 Lakh*</p>
                                        </div>
                                    </div>

                                </div>
                            </div>

                            <div className='font-bold self-center flex gap-5 justify-end' id='contact'>
                                <button className='capitalize text-[#be8553] p-2   border border-[#be8553] flex  items-center cursor-pointer  rounded-sm bg-white'>
                                <LiaDownloadSolid className='text-3xl  '/>
                                    brochure</button>

                      
                                        <div className='bg-[#062f43] p-2 flex gap-2 justify-center items-center rounded-sm'>
                                            <IoCall className='text-white' />
                                            <p className='text-white'>9783747747</p>
                                        </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>


            
        </>
    )
}
