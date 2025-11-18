import {BrowserRouter, Routes, Route} from 'react-router-dom'
import LoginNavbar from './Components/LoginNavbar';
import Time from './Components/Time';

function App() {
  return (
    <BrowserRouter>
    <div className="App">
     <Routes>
       <Route path="/" element={<LoginNavbar/>}/>
       <Route path="/time" element={<Time/>}/>
     </Routes>
    </div>
   </BrowserRouter>
  );
}

export default App;
