import { createRoot } from 'react-dom/client';
import '@fontsource/noto-serif-devanagari/devanagari-400.css';
import '@fontsource/noto-serif-devanagari/latin-400.css';
import '@fontsource/noto-serif-devanagari/devanagari-600.css';
import '@fontsource/noto-serif-devanagari/latin-600.css';
import '@fontsource/noto-serif-devanagari/devanagari-700.css';
import '@fontsource/noto-serif-devanagari/latin-700.css';
import '@fontsource/rozha-one/devanagari-400.css';
import '@fontsource/rozha-one/latin-400.css';
import './index.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(<App />);
