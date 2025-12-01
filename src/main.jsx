import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import TodaP7 from './pages/TodaP7.jsx'
import ReduxToolKit from './projects/ReduxToolKit.jsx'
//  import { BrowserRouter, createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from "react-router-dom";
// import Routerproject from './pages/Routerproject'
// import Home from './components/Home.jsx';
// import About from './components/About.jsx';
// import Contact from './components/Contact.jsx';
// import User from './User/User.jsx';
// import Github from './components/Github.jsx';
// // const router = createBrowserRouter([
// //   {
// //     path:'/',
// //     element:<Routerproject/>,
// //     children:[
// //       {
// //         index: true,
// //         element:<Home/>
// //       },{
// //         path:'about',
// //         element:<About/>
// //        },{
// //          path:"contact",
// //          element:<Contact/>
// //        }
// //     ]
// //   }
// // ])

// const router = createBrowserRouter(
//   createRoutesFromElements(
//     <Route path='/' element={<Routerproject/>}>
//       <Route  path='' element={<Home />}/>
//       <Route path='about' element={<About />}/>
//       <Route path='contact' element={<Contact />}/>
//       <Route path='user/:userid' element={<User />}/>
//       <Route path='github' element={<Github />}/>
//     </Route>
//   )
// )




createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App/>
  </StrictMode>,
)
