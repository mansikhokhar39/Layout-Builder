// Write your code here
import './index.css'
import Header from '../Header'
import Footer from '../Footer'
import Body from '../Body'

const Layout = () => (
  <div className="body-layout-bg-container">
    <div className="layout-conatiner">
      <div className="container">
        <Header />
        <Body />
        <Footer />
      </div>
    </div>
  </div>
)
export default Layout
