import React from 'react'
import "./App.css"
import LandingPage from './stores/pages/LandingPage'
import { Routes,Route } from 'react-router-dom'
import MobilePage from './stores/pages/MobilePage'
import LaptopPage from './stores/pages/LaptopPage'
import MensPage from './stores/pages/MensPage'
import WomensPage from './stores/pages/WomensPage'
import Furniture from './stores/components/Furniture'
import FurniturePage from './stores/pages/FurniturePage'
import TvPage from './stores/pages/TvPage'
import WatchesPage from './stores/pages/WatchesPage'
import FridgesPage from './stores/pages/fridgesPage'
import KitchenPage from './stores/pages/KitchenPage'
import BooksPage from './stores/pages/BooksPage'
import AcPage from './stores/pages/AcPage'

import MobileSingle from './singles/MobileSingle'
import LaptopSingle from './singles/LaptopSingle'
import MenSingle from './singles/MenSingle'
import WomenSingle from './singles/WomenSingle'
import FurnitureSingle from './singles/FurnitureSingle'
import TvSingle from './singles/TvSingle'
import WatchesSingle from './singles/WatchesSingle'
import FridgesSingle from './singles/FridgesSingle'
import KitchenSingle from './singles/KitchenSingle'
import BooksSingle from './singles/BooksSingle'
import AcSingle from './singles/AcSingle'
import UserCart from './stores/UserCart'

const App = () => {
  return (
    <div>
      
      <Routes>
         <Route path='/'element={<LandingPage />}></Route>
         <Route path='/mobiles'element={<MobilePage />}></Route>
         <Route path='/laptops'element={<LaptopPage />}></Route>
          <Route path='/mens'element={<MensPage />}></Route>
         <Route path='/womens'element={<WomensPage />}></Route>
         <Route path='/furniture'element={<FurniturePage />}></Route>
          <Route path='/tv'element={<TvPage />}></Route>
           <Route path='/watches'element={<WatchesPage />}></Route>
          <Route path='/fridges'element={<FridgesPage />}></Route>
           <Route path='/kitchen'element={<KitchenPage />}></Route>
          <Route path='/books'element={<BooksPage />}></Route>
          <Route path='/ac'element={<AcPage />}></Route>

          <Route path ='/mobiles/:id'element={<MobileSingle />}></Route>
           <Route path='/laptops/:id'element={<LaptopSingle />}></Route>
          <Route path='/mens/:id'element={<MenSingle />}></Route>
           <Route path='/womens/:id'element={<WomenSingle />}></Route>
          <Route path='/furniture/:id'element={<FurnitureSingle />}></Route>
            <Route path='/tv/:id'element={<TvSingle />}></Route>
             <Route path='/watches/:id'element={<WatchesSingle />}></Route>
            <Route path='/fridges/:id'element={<FridgesSingle />}></Route>
             <Route path='/kitchen/:id'element={<KitchenSingle />}></Route>
               <Route path='/books/:id'element={<BooksSingle />}></Route>
              <Route path='/ac/:id'element={<AcSingle />}></Route>

               <Route path="/cart"element={<UserCart />}></Route>























      </Routes>
    </div>
  )
}

export default App