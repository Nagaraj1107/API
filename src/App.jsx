import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import Home from './Home'
import Api1 from './compunents/Api1'
import Api2 from './compunents/Api2'
import Api3 from './compunents/Api3'
const App = () => {
  return (
    <div>
      <Router>
        <Routes>
          <Route path='/' index element = {<Home />}/>
          <Route path='/Name' element = {<Api1 />}/>
          <Route path='/Email' element = {<Api2 />}/>
          <Route path='/zipcode' element = {<Api3 />}/>
        </Routes>
      </Router>
    </div>
  )
}

export default App