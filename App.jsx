import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import Page from './components/Page.jsx';
import Header from './components/Header.jsx';
import './App.css' 
import Edit from './components/Edit.jsx';
import Search from './components/Search.jsx';
function App() {
  return (
    <Router>
      <Header />
      <Routes>
      <Route path="/" element={<Home />} />  
        <Route path="/page" element={<Page />} />
        <Route path="/epage" element={<Edit />} />
        <Route path="/spage" element={<Search />} />
      </Routes>
    </Router>
  );
}

// New Home component where button lives
function Home() {
  const navigate = useNavigate();

  const shootAndRedirect = () => {
    navigate("/page");
  };
  const shootAndDirect= ()=>{
    navigate("/spage");
  };
  const shootAnddirect=()=>{
    navigate("/epage");
  }
  return (
    <div className="container">
      <button onClick={shootAndRedirect}>Add an Action</button>
      <button onClick={shootAnddirect}>Edit</button>
      <button onClick={shootAndDirect}>Search</button>
    </div>
  );
}

export default App;
