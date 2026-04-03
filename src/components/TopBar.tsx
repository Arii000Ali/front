
import {LogIn, Phone} from 'lucide-react'

export default function TopBar() {
  return (
   <div className="bg-black h-[44px] ">
  <nav className="container mx-auto px-40 py-3 flex items-center justify-between ">
    <div className='flex items-center gap-2'>

    <Phone size={15} strokeWidth={3} className='text-gray-400'/>
    
    
    <a href="#" className="text-xs  text-gray-400 ">8 (812) 123-45-67    |      Работаем 7 дней в неделю    |    9:00 — 18:00  </a>
    
    </div>
   
    <div className="hidden md:flex items-center space-x-2 text-gray-400 text-xs">
        <LogIn size={15}/>
      <a href="#" className="hover:text-white">Войти</a>
      <a href="#" className="hover:text-white">/Регистрация</a>
     
    </div>
    
   
    
  </nav>
</div>
  )
}
