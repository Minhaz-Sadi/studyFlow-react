import { LuNotebookPen } from "react-icons/lu";


const Navbar = () => {
    return (
        <div className="bg-[#F0F1EB]">
            <nav className="flex justify-between gap-4 items-center py-4
            container mx-auto">
             <span>
              <LuNotebookPen className="text-[#0e7c66] w-[35px] h-[35px]"/>
        
             </span>
        
              <ul className="flex gap-2 items-center">
                <li><a href="">Features</a></li>
                <li><a href="">How it works</a></li>
                <li><a href="">Pricing</a></li>
                <li><a href="">FAQ</a></li>
              </ul>
        
        
              <div className="flex gap-4 items-center">
                <button className="px-4 py-2 rounded-md text-xl font-semibold">Login</button>
                <button className="bg-[#0e7c66] px-4 py-2 rounded-md text-white text-xl font-semibold">Get Started</button>
              </div>
            </nav>
          </div>
    );
}

export default Navbar