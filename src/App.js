import { BrowserRouter as Router } from "react-router-dom";
import Header from "./components/Header";
import SideNav from "./components/SideNav";
import AppRoutes from "./AppRoutes";
import { TransactionProvider } from "./context/TransactionContext"; 
import { SidebarProvider } from './context/SidebarContext';
import './assets/css/typography.css';
import './assets/css/utilities.css';
import './assets/css/default.css';

function App() {
  return (
    <SidebarProvider>
     <TransactionProvider>
    <Router>
      <Header />
      <div className="qp_container">  
        <div className="qp_body_container">
        <SideNav />
        <main className="qp_main_content">
          <AppRoutes />
        </main>
        </div>
      </div>
    </Router>
    </TransactionProvider>
    </SidebarProvider>
  );
}

export default App;
