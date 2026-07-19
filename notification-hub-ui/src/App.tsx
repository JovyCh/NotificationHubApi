
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import HomePage from './pages/HomePage';
import TokenGenerationPage from './pages/TokenGenerationPage';

function App() {

  return (
  <Router>
        <> 
          <Link to="/" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>
            Home
          </Link>

          <Link to="/token" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>
            Generate Token
          </Link>

            <Routes>
                <Route path="/" element={ <HomePage />}  />
                <Route path="/token" element={ <TokenGenerationPage />} />
            </Routes>
        </>
    </Router>
   
  );
}

export default App;