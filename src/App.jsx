import Header from "./components/Header";
import Banner from "./components/Banner/Banner";
import Covers from "./components/Covers/Covers";
import ProductGrid from "./components/Main/ProductGrid";
import Catalog from "./components/ui/Catalog";
import BottomBar from "./components/ui/BottomBar";
import "./styles.css"
function App() {
  return (
    <div>
    <Header />
    <Banner/>
    <Covers/>
    <br />
    <h2>Наушники</h2>
     <ProductGrid />
     <h2>Беспроводные наушники</h2>
    <Catalog />
    <BottomBar />
    </div>

)
}

export default  App;