import Link from 'next/link';
import { CiBank, CiLinkedin, CiMail } from 'react-icons/ci';
import { FaWhatsapp } from 'react-icons/fa';
import { FiGithub } from 'react-icons/fi';

const TopMenu = () => {
    return (
        <div className='bg-dark-green hidden md:block'>
            <div className="section flex justify-between">
                <div className='text-white flex gap-2 items-center'><CiBank className='text-xl'/>Take a tour to our social links</div>

                <div className='font-bold text-white flex justify-end gap-4 items-center'>
                    <Link className='p-2 border-1 border-white hover:border-orange-400 hover:bg-orange-400 transition rounded-full' href=""><CiLinkedin /></Link>
                    <Link className='p-2 border-1 border-white hover:border-orange-400 hover:bg-orange-400 transition rounded-full' href=""><FiGithub  /></Link>
                    <Link className='p-2 border-1 border-white hover:border-orange-400 hover:bg-orange-400 transition rounded-full' href=""><CiMail /></Link>
                    <Link className='p-2 border-1 border-white hover:border-orange-400 hover:bg-orange-400 transition rounded-full' href=""><FaWhatsapp /></Link>
                </div>
            </div>
        </div>
    );
};

export default TopMenu;