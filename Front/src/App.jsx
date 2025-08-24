import React from 'react';
import Home from "./pages/Home/home";
import PagesRoutes from './pages/PagesRoutes';
import Navbar from './components/navbar/navbar';

const App = () => {
  return (
    <div>
      <Navbar/>
      <PagesRoutes />
      
    </div>
  );
};

export default App;
