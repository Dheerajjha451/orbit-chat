import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/dm-sans/latin-400.css';
import '@fontsource/dm-sans/latin-500.css';
import '@fontsource/dm-sans/latin-700.css';
import '@fontsource/space-mono/latin-400.css';
import { ChatRoom } from '../../components/templates/ChatRoom';
import '../../styles/tokens.css';
import '../../styles/popup.css';

createRoot(document.getElementById('root')!).render(<StrictMode><ChatRoom /></StrictMode>);
