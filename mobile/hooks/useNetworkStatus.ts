import { useState, useEffect } from 'react';
import * as Network from 'expo-network';

export const useNetworkStatus = () => {
  const [isConnected, setIsConnected] = useState<boolean | null>(true);
  const [networkType, setNetworkType] = useState<Network.NetworkStateType | null>(null);

  useEffect(() => {
    let isMounted = true;

    const checkNetwork = async () => {
      try {
        const state = await Network.getNetworkStateAsync();
        if (isMounted) {
          setIsConnected(state.isConnected ?? null);
          setNetworkType(state.type ?? null);
        }
      } catch (error) {
        console.error('Error checking network status:', error);
      }
    };

    checkNetwork();

    // Optionally set up an interval if needed since expo-network doesn't natively listen in all environments seamlessly
    const interval = setInterval(checkNetwork, 10000);

    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  return { isConnected, networkType };
};
