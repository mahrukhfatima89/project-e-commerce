import React from 'react';
import Header from './component/Header';
import About from './component/About';
import LoginPage from './page/loginpage';
import SignupPage from './page/signup page';
import { Route, Routes } from 'react-router-dom';
import BlogPage from './page/Blog page';
import { Home } from 'lucide-react';

const AppRoutes = () => {
  return (
    <Routes>
<Route path="/" element={<Home/>}/>
<Route path="/"element={<Header/>}/>
<Route path="/"element={<About/> }/>



<Route path="/login" element={<LoginPage/>}/>
<Route path="/signup" element={<SignupPage/>}/>
<Route path="/Blog" element={<BlogPage/>}/>

    </Routes>
  )
}

export default AppRoutes;