import './App.css'
import Section1 from './components/section1'
// import Section2 from './components/section2'
import Section3 from './components/section3'
import AboutUs from './components/aboutus'
import Contact from './components/contact'
// Note: Based on our previous work, Section1 now contains the hero AND the slices.
// If you still have a separate Section2, ensure it doesn't conflict.

function App() {
  return (
    /* REMOVED h-screen HERE */
    <div className="bg-gray-900 text-white min-h-screen">
      
      <div className="flex items-center justify-between bg-gray-800 p-2 sticky top-0 z-100">
        <div className='flex gap-2 items-center'>
          <img src="/logo.png" className='h-12 rounded-full bg-black' alt="logo" />
          <h4 className='text-3xl font-semibold drop-shadow-[0_0_4px_#67e8f9]'>Oα𝗌𝗂𝗌 Sⱺᥣα𝖼𝖾</h4>
        </div>

        <ul className='flex gap-5 font-bold text-lg pr-2'>
          <li className="cursor-pointer hover:text-blue-400">Home</li>
          <li className="cursor-pointer hover:text-blue-400">Work</li>
          <li className="cursor-pointer hover:text-blue-400">About</li>
          <li className="cursor-pointer hover:text-blue-400">Contact</li>
        </ul>
      </div>

      {/* This component now handles the Pinning logic internally */}
      <Section1 />
      <Section3 />
      <AboutUs />
      <Contact/>

    </div>
  )
}

export default App