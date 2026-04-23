import Header from "./components/Header"
import Description from "./components/Description"
import Footer from "./components/Footer"

function App() {

  return (
    <>
      <Header isLogin = {false}></Header>
      <Description title="Harry Potter"></Description>
      <Footer></Footer>
    </>
  )
}

export default App
