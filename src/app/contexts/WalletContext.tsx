import { createContext, useContext, useState, ReactNode } from 'react';

export type WalletProvider = 'freighter' | 'albedo' | null;

interface WalletContextType {
  connected: boolean;
  provider: WalletProvider;
  publicKey: string | null;
  balance: number;
  connect: (provider: WalletProvider) => Promise<void>;
  disconnect: () => void;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

export function WalletProvider({ children }: { children: ReactNode }) {
  const [connected, setConnected] = useState(false);
  const [provider, setProvider] = useState<WalletProvider>(null);
  const [publicKey, setPublicKey] = useState<string | null>(null);
  const [balance, setBalance] = useState(100.5); // Mock balance in XLM

  const connect = async (selectedProvider: WalletProvider) => {
    // Mock wallet connection - in production, this would integrate with Freighter/Albedo
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        setProvider(selectedProvider);
        setPublicKey(`G${Math.random().toString(36).substring(2, 15).toUpperCase()}STELLAR`);
        setConnected(true);
        resolve();
      }, 1000);
    });
  };

  const disconnect = () => {
    setConnected(false);
    setProvider(null);
    setPublicKey(null);
  };

  return (
    <WalletContext.Provider
      value={{
        connected,
        provider,
        publicKey,
        balance,
        connect,
        disconnect,
      }}
    >
      {children}
    </WalletContext.Provider>
  );
}

export function useWallet() {
  const context = useContext(WalletContext);
  if (context === undefined) {
    throw new Error('useWallet must be used within a WalletProvider');
  }
  return context;
}
