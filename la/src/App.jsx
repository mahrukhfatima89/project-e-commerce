
import Header from "./component/Header";
import About from "./component/About";
import Products from "./component/product";
import Footer from "./component/Footer";
import Navbar from "./component/Navbar";
import BlogPage from "./page/Blog page";
import SignupPage from "./page/signup page";
import LoginPage from "./page/loginpage";
import { useState } from "react";

export default function FlowerShop() {
  const [cart, setCart] = useState([]);
  const [page, setPage] = useState("home");

  const addToCart = (item) => setCart([...cart, item]);

  const handleLogin = (email, password) => {
    alert(`Logged in with ${email}`);
    setPage("home");
  };

  const handleSignup = (name, email, password) => {
    alert(`User Registered`);
    setPage("login");
  };
  return (
    <div className="font-sans">
      <Navbar cartCount={cart.length} setPage={setPage} />

      <div className="pt-28">
        {page === "home" && (<>
        <Header/>
        <About/>
        <Products addToCart={addToCart}/>
        </>)}
        {page === "about" && <About />}
        {page === "blog" && <BlogPage />}
        {page === "contact" && <SignupPage setPage={setPage} handleSignup={handleSignup} />}
        {page === "login" && <LoginPage setPage={setPage} handleLogin={handleLogin} />}
        {page === "signup" && <SignupPage setPage={setPage} handleSignup={handleSignup} />}

      </div>

      <Footer/>
    </div>
  );
};
