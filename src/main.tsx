import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { testFirestoreConnection } from './firebase/config';

// Verify Firestore reachability
testFirestoreConnection().catch(() => {});

createRoot(document.getElementById('root')!).render(<App />);
