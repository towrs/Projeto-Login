import {BrowserRouter as Router , Routes,Route} from 'react-router-dom'
import Login from './components/Login'
import Dashboard from './components/Dashboard'
import Register from './components/Register'
import Error from './components/Error'


function App() {
 
  return (
    <Router>
     <Routes>
      <Route path="*" element={<Error/>}/>
      <Route path="/" element={<Login/>}/>
      <Route path="/dashboard" element={<Dashboard/>}/>
      <Route path="/register" element={<Register/>}/>

     </Routes>
    </Router>
  )
}

export default App
