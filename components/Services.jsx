import { assets, serviceData } from '@/assets/assets'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import { motion } from 'motion/react'

const Services = ({ isDarkMode }) => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            id='services' className='w-full px-[12%] py-10 scroll-mt-20'>
            <motion.h4
                initial={{ y: -20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className='text-center mb-2 text-lg font-Ovo'>What I offer</motion.h4>
            <motion.h2
                initial={{ y: -20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className='text-center text-5xl font-Ovo'>My Services</motion.h2>

            <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.7 }}
                className='text-center max-w-2xl mx-auto mt-5 mb-12 font-Ovo'>
                I’m a Full Stack Web Developer and B.E. IT student at GEC Gandhinagar, focused on building modern, responsive, and scalable web applications.
            </motion.p>

            <motion.div
            initial={{ opacity: 0 }}
          whileInView={{ opacity: 1}}
          transition={{ duration: 0.6, delay: 0.9 }}
             className='grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-6 my-10'>
                {serviceData.map(({ icon, title, description, link }, index) => (
                    <motion.div
                    whileHover={{scale:1.05}}
                     className={`border border-gray-500 rounded-lg px-8 py-12  cursor-pointer  hover:-translate-y-1 duration-500 ${isDarkMode ? "hover:bg-darkHover hover:shadow-white" : "hover:bg-lightHover hover:shadow-black"} `} key={index}>
                        <Image src={icon} alt='' className='h-12 w-12 object-contain' />
                        <h3 className={`text-large my-4  ${isDarkMode ? "text-white" : "text-gray-700"}`}>{title}</h3>
                        <p className={`text-sm leading-5 ${isDarkMode ? "text-white/80" : "text-gray-500"}`}>
                            {description}
                        </p>
                        <Link href={link} className='flex items-center gap-2 text-sm mt-5'>
                            Read more <Image src={assets.right_arrow} className='w-4' alt='' />
                        </Link>
                    </motion.div>
                ))}
            </motion.div>

        </motion.div>
    )
}

export default Services
