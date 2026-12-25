import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { assets, serviceData } from '@/assets/assets'

export function generateStaticParams() {
    return serviceData.map(({ slug }) => ({ slug }))
}

export default async function ServiceDetailPage({ params }) {
    const { slug } = await params
    const service = serviceData.find((item) => item.slug === slug)

    if (!service) notFound()

    return (
        <main className='min-h-screen px-6 py-16 sm:px-10 lg:px-[12%]'>
            <div className='mx-auto max-w-3xl'>
                <Link href='/' className='inline-flex items-center gap-2 text-sm text-gray-500 transition hover:text-black dark:text-white/70 dark:hover:text-white'>
                    <span aria-hidden='true'>←</span> Back to portfolio
                </Link>

                <section className='mt-12 rounded-3xl border border-gray-300 bg-white/70 p-8 shadow-sm dark:border-white/20 dark:bg-darkTheme sm:p-12'>
                    <Image src={service.icon} alt='' className='h-12 w-12 object-contain' />
                    <p className='mt-8 text-sm font-medium uppercase tracking-[0.2em] text-gray-500 dark:text-white/60'>Service details</p>
                    <h1 className='mt-3 text-3xl font-semibold leading-tight sm:text-5xl'>{service.title}</h1>
                    <p className='mt-6 text-base leading-7 text-gray-600 dark:text-white/75'>{service.description}</p>

                    <h2 className='mt-10 text-xl font-semibold'>What this includes</h2>
                    <ul className='mt-5 space-y-4'>
                        {service.details.map((detail) => (
                            <li key={detail} className='flex items-start gap-3 text-gray-600 dark:text-white/75'>
                                <span className='mt-1 text-lg text-violet-600' aria-hidden='true'>✓</span>
                                <span>{detail}</span>
                            </li>
                        ))}
                    </ul>

                    <Link href='/#contact' className='mt-10 inline-flex items-center gap-2 rounded-full bg-black px-7 py-3 text-white transition hover:bg-gray-800 dark:border dark:border-white/50 dark:bg-transparent dark:hover:bg-darkHover'>
                        Discuss this service
                        <Image src={assets.right_arrow_white} alt='' className='w-4' />
                    </Link>
                </section>
            </div>
        </main>
    )
}
