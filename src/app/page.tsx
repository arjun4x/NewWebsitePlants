import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import LoginButtonContextMain from './context/LoginButtonContextMain'
import Home from "./components/Home/Home";

export default function Page() {

  return (
<>    <main className="min-h-screen flex flex-col bg-gray-50">
  <LoginButtonContextMain>
          <Header />
          <Home/>
  </LoginButtonContextMain>


      <Footer />
      {/* 🔹 Footer */}
    </main>
          {/* <ProductList/> */}
</>

    
  );

}
