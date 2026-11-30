import Image from 'next/image';
import Link from 'next/link';
import { CiAt } from 'react-icons/ci';
import { FaLocationDot } from 'react-icons/fa6';

const LogoArea = () => {
    return (
        <div className='border-b-1 border-gray-200'>
            <div className='container mx-auto'>
                <div className='hidden md:flex justify-between items-center '>
                    {/* logo: left */}
                    <div className=''>
                        <Link href='/'><Image src="/Logo.jpg" alt='Logo' height={100} width={200} /></Link>
                    </div>

                    {/* text: right */}
                    <div className='flex items-center justify-end gap-20 bg-light-gray py-15 px-5 xl:w-[40%]'>

                        <Link href="#" className="group">
                            <div className="flex items-center gap-2 justify-between">
                                <div className="text-gray-400 group-hover:text-dark-green transition-colors text-3xl">
                                    <FaLocationDot />
                                </div>
                                <div>
                                    <h2 className="text-xl font-bold">Location</h2>
                                    <p className="text-gray-400">Go to our location</p>
                                </div>
                            </div>
                        </Link>


                        <Link href="#" className="group">
                            <div className="flex items-center gap-2 justify-between">
                                <div className="text-gray-400 group-hover:text-dark-green transition-colors text-3xl">
                                    <CiAt />
                                </div>
                                <div>
                                    <h2 className="text-xl font-bold">Contact</h2>
                                    <p className="text-gray-400">Contact us</p>
                                </div>
                            </div>
                        </Link>

                    </div>
                </div>


            </div>
        </div>

    );
};

export default LogoArea;