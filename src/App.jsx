
import './App.css'
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Food from "./components/Food.jsx";
import Card from "./components/Card.jsx";
import LikeButton from "./components/LikeButton.jsx";
import Menu from "./components/Menu.jsx";

function App() {
  return (
    <div className="p-6 rounded-lg bg-white shadow-md">  
    
      <Header />
   
      <main>
        <h2 className ="bg-white hover:bg-blue-50
       	shadow-md hover:shadow-xl
       	transition-all duration-200"> Welcome to website</h2>
        <Food />
        <Menu />
        <Card />
           <LikeButton />
        </main>
        <Footer />
    <h1 className="bg-sky-400 font-bold p-8 border-pink-300 hover:bg-blue-50
 ">
  Tailwind is working!
</h1>

  </div>
        
  );
}
export default App;
