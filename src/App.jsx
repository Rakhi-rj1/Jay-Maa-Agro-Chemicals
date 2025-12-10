import './App.css';
import { HashLink } from 'react-router-hash-link';
import Header from './components/HeaderComponent/Header';
import Banner from './components/BannerComponent/Banner';
import About from './components/AboutComponent/About';
import ProductGallery from './components/ProductGalleryComponent/ProductGallery';
import Footer from './components/FooterComponent/Footer';
function App() {
  
  return (
    <>
     <Header/>
      <Banner/>
      <About/>
      <ProductGallery/>
      <Footer/> 
    </>
  )
}
export default App;
