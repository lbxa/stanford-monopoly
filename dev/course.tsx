// The isolated upload preview deliberately mounts the course entry point alone.
import {createRoot} from 'react-dom/client';
import App from '../app/App';
createRoot(document.getElementById('root')!).render(<App />);
