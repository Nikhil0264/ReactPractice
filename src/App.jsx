import './App.css'
import { BrowserRouter } from "react-router-dom";
import Currencyconverter from './pages/Currencyconverter'
import Passwordgenerator from './pages/Passwordgenerator'
import Routerproject from './pages/Routerproject'

import UserContextProvider from './contexts/UserContextProvider';
import Login from './components/Login';
import Profile from './components/Profile';
import { ThemeProvider } from './contexts/Theme';
import { useEffect, useState } from 'react';
import ThemeBtn from './components/pro8/ThemeBtn';
import Card from './components/pro8/Card';

function App() {
  const [themeMode,setThemeMode] = useState("light");
  const lightTheme = () =>{
    setThemeMode("light");
  }
  const darkTheme = () =>{
    setThemeMode("dark")
  }
  
  useEffect(()=>{
    document.querySelector('html').classList.remove("light","dark");
    document.querySelector('html').classList.add(themeMode)
  },[themeMode])

  return ( 
          <ThemeProvider value={{themeMode,lightTheme,darkTheme}}>
            <div className="flex flex-wrap min-h-screen items-center">
                <div className="w-full">
                    <div className="w-full max-w-sm mx-auto flex justify-end mb-4">
                        <ThemeBtn/>
                    </div>

                    <div className="w-full max-w-sm mx-auto">
                       <Card/>
                    </div>
                </div>
            </div>
          </ThemeProvider>
  
  )
}

export default App
