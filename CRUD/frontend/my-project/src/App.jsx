
import './App.css'
import Create from './components/Create'
import Delete from './components/Delete'
import Layout  from './components/Layout'
import Read from './components/Read'
import Update from './components/Update'
import {
  BrowserRouter,
  Routes,
  Route
} from 'react-router-dom'
function App() {

  return (
   <BrowserRouter>
    <Routes>
      <Route path='/' element={<Layout />}>
        <Route path='create' element={<Create />} />
        <Route path='read' element={<Read />} />
        <Route path='update/' element={<Update />} />
        <Route path='delete/' element={<Delete />} />
      </Route>
    </Routes>
   </BrowserRouter>
  )
}

export default App
