import Home from '@pages/Home';
import { Sidebar, TopBar } from '@components';
import { Toaster } from 'react-hot-toast';
import './index.css';

function App() {
  return (
    <div className="app-layout">
       <Sidebar />
       <main className="main-content">
          <TopBar />
          <div className="scroll-container">
              <Home />
          </div>
       </main>
       <Toaster position="top-center" toastOptions={{
           style: {
               background: '#fff',
               color: '#1c1d27',
               border: '1px solid #e2e8f0',
               fontSize: '14px'
           }
       }} />
    </div>
  );
}

export default App;
