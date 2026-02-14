import { useEffect } from 'react';
import NetInfo from '@react-native-community/netinfo';
import { useAppDispatch } from './useAppDispatch';
import { setNetworkStatus } from '../store/slices/appSlice';
import { useAppSelector } from './useAppSelector';

export const useNetworkStatus = () => {
  const dispatch = useAppDispatch();
  const isOnline = useAppSelector((state) => state.app.isOnline);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state: any) => {
      const isConnected = state.isConnected ?? false;
      dispatch(setNetworkStatus(isConnected));
    });

    // Check initial network status
    NetInfo.fetch().then((state: any) => {
      const isConnected = state.isConnected ?? false;
      dispatch(setNetworkStatus(isConnected));
    });

    return () => {
      unsubscribe();
    };
  }, [dispatch]);

  return { isOnline };
};

