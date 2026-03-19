import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ListEmployeePage from './pages/ListEmployeePage';
import EmployeePage from './pages/EmployeePage';

function App() {
  return (
    <div className="app-container">
      <BrowserRouter>
        <Header />
        
        <div className="main-content">
            <Routes>
                {/* http://localhost:5173/ */}
                <Route path="/" element={<ListEmployeePage />} />
                {/* http://localhost:5173/employees */}
                <Route path="/employees" element={<ListEmployeePage />} />
                {/* http://localhost:5173/add-employee */}
                <Route path="/add-employee" element={<EmployeePage />} />
                {/* http://localhost:5173/edit-employee/1 */}
                <Route path="/edit-employee/:id" element={<EmployeePage />} />
            </Routes>
        </div>

        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;