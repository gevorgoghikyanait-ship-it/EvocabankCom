import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/Header.jsx'
import Hero from './components/HeroBanner.jsx'
import Biometric from './components/BiometricBanner.jsx'
import Best from './components/Best.jsx'
import Cards from './components/CardsSlider.jsx'
import Calculator from './components/Calculator.jsx'
import Mobile from './components/MobileBanking.jsx'
import Online from './components/Online.jsx'
import Lastnews from './components/Lastnews.jsx'
import Location from './components/ExchangeAndLocations.jsx'
import Review from './components/ReviewsSlider.jsx'
import Footer from './components/Footer.jsx'
import InstantPayments from './components/pages/InstantPayments.jsx'
import About from './components/pages/About.jsx' 

export default function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route
          path="/"
          element={
            <div>
              <Hero />
              <Biometric />
              <Best />
              <Cards />
              <Calculator />
              <Mobile />
              <Online />
              <Lastnews />
              <Location />
              <Review />
            </div>
          }
        />

        <Route path="/instant-payments" element={<InstantPayments />} />
        
        {/* 2. Ավելացնում ենք նոր Route-ը */}
        <Route path="/about" element={<About />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  )
}