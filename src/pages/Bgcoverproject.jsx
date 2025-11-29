import { useState } from "react";


function Bgcoverproject() {
  const [color,setColor] = useState('white');
  function changeColor(requiedColor){
    setColor(requiedColor);
  }
  return (
    <div className='w-full h-screen duration-200'
    style={{backgroundColor:color}}>
      <div className="fixed flex flex-wrap justify-center bottom-5 inset-x-0  " 
      style={{borderRadius:'4px'}} >
        <div className='flex flex-wrap 
        bg-white rounded-2xl'>
          <button className="px-4 py-2 m-2 rounded bg-red-500 text-white"onClick={(e) => changeColor(e.target.innerText)}>Red</button>
        <button className="px-4 py-2 m-2 rounded bg-green-500 text-white"onClick={(e) => changeColor(e.target.innerText)}>Green</button>
        <button className="px-4 py-2 m-2 rounded bg-blue-500 text-white"onClick={(e) => changeColor(e.target.innerText)}>Blue</button>
        <button className="px-4 py-2 m-2 rounded bg-orange-500 text-white"onClick={(e) => changeColor(e.target.innerText)}>orange</button>
        <button className="px-4 py-2 m-2 rounded bg-gray-500 text-white"onClick={(e) => changeColor(e.target.innerText)}>Gray</button>
        <button className="px-4 py-2 m-2 rounded bg-yellow-500 text-white" onClick={(e) => changeColor(e.target.innerText)}>Yellow</button>
        <button className="px-4 py-2 m-2 rounded bg-indigo-500 text-white" onClick={(e) => changeColor(e.target.innerText)}>Indigo</button>
        <button className="px-4 py-2 m-2 rounded bg-white text-black border-black-500"onClick={(e) => changeColor(e.target.innerText)}>White</button>
         <button className="px-4 py-2 m-2 rounded bg-black text-white border-black-500"onClick={(e) => changeColor(e.target.innerText)}>black</button>
        </div>
      </div>
    </div>
  )
}

export default Bgcoverproject;
