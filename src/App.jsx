import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import BackToTop from './components/BackToTop/BackToTop'
import WhatsAppFloating from './components/WhatsAppFloating/WhatsAppFloating'
import Hero from './components/Hero/Hero'
import ShopByCategory from './components/Category/ShopByCategory'
import ShopByRoom from './components/Room/ShopByRoom'
import ShopByFabrics from './components/Fabrics/ShopByFabrics'

function App() {
  return (
    <>
      <Header />
      <Hero height={560} />
      <main style={{ padding: '40px 30px 10px 30px' }}>
        <div style={{ width: '100%', alignItems: 'center', justifyContent: 'center', marginTop: '20px' }}>
          <h1 style={{fontFamily: 'Futura', fontSize: '36px', 
          fontWeight: '500', color: '#000000', textAlign: 'center', padding: '0px 0px 15px 0px'}}>Find Home Decor Products and Services Online</h1>
          <h2 style={{fontFamily: 'Futura', fontSize: '32px', 
          fontWeight: '400', color: '#334038', textAlign: 'center', padding: '0px 0px 15px 0px'}}>Shop By Category</h2>
        </div>
      </main>
      <ShopByCategory />
      <main style={{ backgroundColor: '#efefef' }}>
        <div style={{justifyContent: 'center', display: 'flex', marginTop: '20px' }}>
          <h2 style={{textAlign: 'center', fontFamily: 'Futura', fontSize: '40px', fontWeight: '400px', color: "#202020"}}>Shop By Room</h2>
        </div>
      </main>
      <ShopByRoom />
      <main style={{width: "full width"}}>
        <div>
          <h2 style={{textAlign: 'center', fontFamily: 'Futura', fontSize: '40px', fontWeight: '400px', color: "#202020"}}>Shop By Fabrics</h2>
        </div>
      </main>
      <ShopByFabrics />
      <Footer />
      <BackToTop />
      <WhatsAppFloating />
    </>
  )
}

export default App
