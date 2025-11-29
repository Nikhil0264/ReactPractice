import React, { useState,useCallback, useEffect } from 'react'
import { useRef } from 'react';

function Passwordgenerator() {
    const [length,setLength] = useState(8);
    const [numAllowed,setnumAllowed] = useState(false);
    const [charAllowed,setCharAllowed] = useState(false);

    const [password,setPassword] = useState();
    const passwordRef = useRef(null)
    const passwordGenerator = useCallback(()=>{
        let pass = "";
        let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrst";
        if(numAllowed) str+= "0123456789";
        if(charAllowed) str+= "!@#$%^&*(){}[]|/><";
        for(let i=1;i<=length;i++){
            let char = Math.floor(Math.random() * str.length + 1);
            pass += str.charAt(char)
        }
        setPassword(pass);
    },  
        [length,numAllowed,charAllowed,setPassword]);

    const copyPasswordToClibboard = useCallback(()=>{
        passwordRef.current?.select();
        
        window.navigator.clipboard.writeText(password)
    },[password])
    useEffect(()=>{
        passwordGenerator()
    },[length,numAllowed,charAllowed,passwordGenerator])

  return (
    <div className='w-full max-w-md mx-auto h-20 showdow-md rounded-lg px-4 my-8 text-red-500 bg-gray-800'>
        <h1 className='text-white text-center mt-5'>
            Password Generator
        </h1>
     <div className='flex shadow rounded-lg overflow-hidden mb-4 '>
        <input
            type="text"
            value={password}
            className="outline-none w-full py-2 px-3 bg-white"
            placeholder='password'
            readOnly
            ref={passwordRef}
        />

        <button className='outline-none bg-blue-700 text-white px-5 py-0.5 shrink-0' onClick={copyPasswordToClibboard}>Copy</button>
     </div>
        <div className='flex text-sm gap-x-2'>
            <div className='flex items-center gap-x-1'>
                <input
                type='range'
                min={6}
                max={100}
                value={length}
                className='cursor-pointer'
                onChange={(e)=>{setLength(e.target.value)}}
                />
                <label> Length:{length}</label>
            </div>
            <div>
                <input
                type='checkbox'
                defaultChecked={numAllowed}
                id="numberInput"
                onChange={()=>{
                    setnumAllowed((prev)=>!prev)
                }}
                />
                <label htmlFor='numberInput'>Number</label>
            </div>
            <div>
                <input
                type='checkbox'
                defaultChecked={numAllowed}
                id="charInput"
                onChange={()=>{
                    setCharAllowed((prev)=>!prev)
                }}
                />
                <label htmlFor='charInput'>Character</label>
            </div>
        </div>

    </div>
  )
}

export default Passwordgenerator;