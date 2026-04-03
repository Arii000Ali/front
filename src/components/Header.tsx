import {Search, LucideShoppingCart} from 'lucide-react'

export default function Header() {
  return (
    <header className='bg-[#0F0F0F] h-[80px]'>
        <nav className='container mx-auto px-40 py-4 flex items-center justify-between'>
            <div className='flex items-center gap-2'>
                <a href="#" className='text-4xl text-white'> PORTEN</a>

            </div>
            <div className='hidden md:flex items-center space-x-2 text-gray-400 text-[14px] gap-4'>
                   <a href="#" className="hover:text-white">ПОНРАВИЛОСЬ</a>
      <a href="#" className="hover:text-white ">ЛИЧНЫЙ КАБИНЕТ</a>
      <a href="#" className="hover:text-white ">НАСТРОЙКИ</a>
      <LucideShoppingCart size={20} />
      <Search size={20} />
             
            </div>
        </nav>
    </header>
  )
}
