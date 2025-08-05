import './App.css'
import DrawingCanvas from "./Components/DrawingCanvas"
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import LandingPage from './Pages/LandingPage'
import AuthPage from './Pages/AuthPage'
import Workspace from './Pages/Workspace'
import PrivateRoute from './PrivateRoute'
import AuthProvider from './ContextProviders/AuthProvider'
import HomeRedirect from './Components/HomeRedirect'

function App() {

  return (
      <Router>
        <Routes>
          <Route path='/landing' element={<LandingPage/>}/>
          <Route path='/' element={<HomeRedirect/>}/>
          <Route path='/auth' element={<AuthPage/>}/>
          <Route path='/workspace' element={<AuthProvider><PrivateRoute><Workspace/></PrivateRoute></AuthProvider>}/>
        </Routes>
      </Router>
    
  )
}

export default App
