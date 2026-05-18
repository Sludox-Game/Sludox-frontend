import { RouterProvider } from 'react-router';
import { router } from './routes';
import { WalletProvider } from './contexts/WalletContext';
import { GameProvider } from './contexts/GameContext';
import { Toaster } from './components/ui/sonner';

function App() {
  return (
    <WalletProvider>
      <GameProvider>
        <RouterProvider router={router} />
        <Toaster />
      </GameProvider>
    </WalletProvider>
  );
}

export default App;
