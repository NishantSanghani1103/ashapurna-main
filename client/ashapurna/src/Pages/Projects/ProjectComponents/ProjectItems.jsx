import React, { useState } from 'react'
import { FaLocationDot } from 'react-icons/fa6'
import { IoHome } from 'react-icons/io5'
import { Link } from 'react-router-dom'
import Residential from './Residential'

export default function ProjectItems() {

    const [projectTypes, setprojectTypes] = useState(1)

    const title = {
        1: "Residential",
        2: "Commercial",
        3: "Hospitality",
        4: "Education"
    }
    return (
        <>
            {
                console.log(projectTypes)

            }
            <section className='max-w-full my-12' id='projectItems'>
                <div className='max-w-[1320px] lg:mx-auto mx-2'>
                    <div className='text-center' id='projectHeading'>
                        <h2 className='lg:text-4xl text-2xl text-[#062f43] font-semibold'>{title[projectTypes]} Projects</h2>

                    </div>


                    <div className='my-12 flex lg:flex-row sm:flex-row flex-col gap-5 justify-center' id='projectItemsBtn'>
                        <button className={`capitalize text-[#5A5A5A] border cursor-pointer ${projectTypes == 1 ? `border border-[#be8553] text-[#be8553]` : `border-transparent`} p-2 hover:border-[#be8553] hover:text-[#be8553] rounded-sm`} onClick={(e) => {
                            setprojectTypes(1)
                            console.log(e.target.value);

                        }
                        } value={"Residential"}>Residential</button>

                        <button className={`capitalize text-[#5A5A5A] border  cursor-pointer p-2 ${projectTypes == 2 ? `border border-[#be8553] text-[#be8553]` : `border-transparent`} hover:border-[#be8553] hover:text-[#be8553] rounded-sm`} onClick={() => setprojectTypes(2)}>Commercial</button>

                        <button className={`capitalize text-[#5A5A5A] border cursor-pointer p-2  ${projectTypes == 3 ? `border border-[#be8553] text-[#be8553]` : `border-transparent`} hover:border-[#be8553] hover:text-[#be8553] rounded-sm`} onClick={() => setprojectTypes(3)}>Hospitality</button>

                        <button className={`capitalize text-[#5A5A5A] border  cursor-pointer p-2 ${projectTypes == 4 ? `border border-[#be8553] text-[#be8553]` : `border-transparent`}  hover:border-[#be8553] hover:text-[#be8553] rounded-sm`} onClick={() => setprojectTypes(4)}>Education</button>
                    </div>

                    <div className=' grid lg:grid-cols-3 sm:grid-cols-2 gap-5 gap-y-18  ' id='project-items'>

                        {
                            projectTypes == 1
                            &&
                            <>
                                <div className='bg-white shadow-lg rounded-lg p-2'>
                                    <div className='relative projectOverview-items-images'>
                                        <figure>
                                            <img src="/images/Gate_-_4-min-1716280216.jpg" className='rounded-lg w-full h-[250px] ' alt="" />
                                        </figure>
                                        <div className='bg-white shadow-lg rounded-lg absolute bottom-[-17%] w-full max-w-[355px]  left-1/2 -translate-x-1/2  px-4 py-3' >
                                            <div className='flex gap-2 items-center my-1'>
                                                <figure>
                                                    <img src="/images/mb_logo_a-1699176365.jpg" className='w-[27px] h-[30px] ' alt="" />
                                                </figure>
                                                <Link className='font-semibold heading-color_bg-color '>Ashapurna Mohan Bagh</Link>
                                            </div>
                                            <div className='flex gap-2 items-center my-1 heading-color_bg-color'>
                                                <FaLocationDot className='text-sm' />
                                                <p className='text-[13px] heading-color_bg-color'>Near ITC Hotel, Uchiyarda, Jodhpur, Rajasthan</p>
                                            </div>
                                            <div className='flex justify-between items-center my-1 heading-color_bg-color'>
                                                <div>
                                                    <div className='flex items-center gap-2'>
                                                        <IoHome className='text-sm' />
                                                        <p className='text-sm font-normal heading-color_bg-color'>Booking Open</p>
                                                    </div>
                                                </div>
                                                <div>
                                                    <button className='rounded-sm p-1 text-white border-1 text-sm bg-color '>See All</button>
                                                </div>

                                            </div>
                                        </div>
                                        <div className='bg-color absolute top-[5%] rounded-sm text-white text-[12px] right-[2%] p-2'>
                                            <p>Booking Open</p>
                                        </div>
                                    </div>
                                </div>


                            </>
                        }



                        <div className='bg-white shadow-lg rounded-lg p-2'>
                            <div className='relative projectOverview-items-images'>
                                <figure>
                                    <img src="/images/premium-budget-villas-in-jodhpur-1681994380.webp" className='rounded-lg w-full h-[250px] ' alt="" />
                                </figure>
                                <div className='bg-white shadow-lg rounded-lg absolute bottom-[-17%] w-full max-w-[355px]  left-1/2 -translate-x-1/2  px-4 py-3' >
                                    <div className='flex gap-2 items-center my-1'>
                                        <figure>
                                            <img src="/images/ashapurna-anmol-budget-villas-in-jodhpur-logo-1677495339.webp" className='w-[27px] h-[30px] object-contain ' alt="" />
                                        </figure>
                                        <Link className='font-semibold heading-color_bg-color '>Ashapurna Anmol I,II,III</Link>
                                    </div>
                                    <div className='flex gap-2 items-center my-1 heading-color_bg-color'>
                                        <FaLocationDot className='text-sm' />
                                        <p className='text-[13px] heading-color_bg-color'>Near New High Court,Jodhpur</p>
                                    </div>
                                    <div className='flex justify-between items-center my-1 heading-color_bg-color'>
                                        <div>
                                            <div className='flex items-center gap-2'>
                                                <IoHome className='text-sm' />
                                                <p className='text-sm font-normal heading-color_bg-color'>Few Units Left</p>
                                            </div>
                                        </div>
                                        <div>
                                            <button className='rounded-sm p-1 text-white border-1 text-sm bg-color '>See All</button>
                                        </div>

                                    </div>



                                </div>
                                <div className='bg-[#FF5722] absolute top-[5%] rounded-sm text-white text-[12px] right-[2%] p-2'>
                                    <p>Few Units Left</p>
                                </div>
                            </div>
                        </div>

                        <div className='bg-white shadow-lg rounded-lg p-2'>
                            <div className='relative projectOverview-items-images'>
                                <figure>
                                    <img src="/images/nanomax-project-thumbnail-1681986809.webp" className='rounded-lg w-full h-[250px] ' alt="" />
                                </figure>
                                <div className='bg-white shadow-lg rounded-lg absolute bottom-[-17%] w-full max-w-[355px]  left-1/2 -translate-x-1/2  px-4 py-3' >
                                    <div className='flex gap-2 items-center my-1'>
                                        <figure>
                                            <img src="/images/ashapurna-nanomax-ii-logo-1677494586.webp" className='w-[27px] h-[30px] object-contain ' alt="" />
                                        </figure>
                                        <Link className='font-semibold heading-color_bg-color '>Ashapurna Nanomax II</Link>
                                    </div>
                                    <div className='flex gap-2 items-center my-1 heading-color_bg-color'>
                                        <FaLocationDot className='text-sm' />
                                        <p className='text-[13px] heading-color_bg-color'>Jodhpur, Rajasthan 342015, India</p>
                                    </div>
                                    <div className='flex justify-between items-center my-1 heading-color_bg-color'>
                                        <div>
                                            <div className='flex items-center gap-2'>
                                                <IoHome className='text-sm' />
                                                <p className='text-sm font-normal heading-color_bg-color'>Few Units Left</p>
                                            </div>
                                        </div>
                                        <div>
                                            <button className='rounded-sm p-1 text-white border-1 text-sm bg-color '>See All</button>
                                        </div>

                                    </div>



                                </div>
                                <div className='bg-[#FF5722] absolute top-[5%] rounded-sm text-white text-[12px] right-[2%] p-2'>
                                    <p>Few Units Left</p>
                                </div>
                            </div>
                        </div>

                        <div className='bg-white shadow-lg rounded-lg p-2'>
                            <div className='relative projectOverview-items-images'>
                                <figure>
                                    <img src="/images/nanomax-project-thumbnail-1681986809.webp" className='rounded-lg w-full h-[250px] ' alt="" />
                                </figure>
                                <div className='bg-white shadow-lg rounded-lg absolute bottom-[-17%] w-full max-w-[355px]  left-1/2 -translate-x-1/2  px-4 py-3' >
                                    <div className='flex gap-2 items-center my-1'>
                                        <figure>
                                            <img src="/images/ashapurna-nanomax-ii-logo-1677494586.webp" className='w-[27px] h-[30px] object-contain ' alt="" />
                                        </figure>
                                        <Link className='font-semibold heading-color_bg-color '>Ashapurna Nanomax II</Link>
                                    </div>
                                    <div className='flex gap-2 items-center my-1 heading-color_bg-color'>
                                        <FaLocationDot className='text-sm' />
                                        <p className='text-[13px] heading-color_bg-color'>Jodhpur, Rajasthan 342015, India</p>
                                    </div>
                                    <div className='flex justify-between items-center my-1 heading-color_bg-color'>
                                        <div>
                                            <div className='flex items-center gap-2'>
                                                <IoHome className='text-sm' />
                                                <p className='text-sm font-normal heading-color_bg-color'>Few Units Left</p>
                                            </div>
                                        </div>
                                        <div>
                                            <button className='rounded-sm p-1 text-white border-1 text-sm bg-color '>See All</button>
                                        </div>

                                    </div>



                                </div>
                                <div className='bg-[#FF5722] absolute top-[5%] rounded-sm text-white text-[12px] right-[2%] p-2'>
                                    <p>Few Units Left</p>
                                </div>
                            </div>
                        </div>


                    </div>

                    
                </div>
                <Residential/>
            </section >
        </>
    )
}
