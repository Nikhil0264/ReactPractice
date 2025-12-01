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
import TodaP7 from './pages/TodaP7';
import ReduxToolKit from './projects/ReduxToolKit';
import { Provider } from 'react-redux'
import { store } from '../Stores/Store/js'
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
          <>
          <Provider store={store}>
          <ReduxToolKit/>
          </Provider>
          </>
  
  )
}

export default App
