
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Nav from "./components/Nav"
import Footer from "./components/Footer"
import Home from './pages/Home'
import CreateUser from "./pages/CreateUser"
import UpdateUser from "./pages/UpdateUser"

function App() {


  return (
   <BrowserRouter>
    <Nav />
    <Routes>
      <Route path='/' element={<Home />}/>
      <Route path='/create' element={<CreateUser />}/>
      <Route path='/edit/:id' element={<UpdateUser />}/>
    </Routes>
    <Footer />
   </BrowserRouter>
  )
}

export default App
