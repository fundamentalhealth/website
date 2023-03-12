import React from 'react';
import './App.css';
import Home from './components/Home';
import { QueryClient, QueryClientProvider } from 'react-query';

const queryClient = new QueryClient()

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="App">
        <Home></Home>
        
      </div>
    </QueryClientProvider>
  );
}
export default App;
