import './vendor';
// Site-wide CSS, in the cascade order the old <link> tags in index.html had.
// Bundled here so the build ships one minified, content-hashed stylesheet
// instead of seven render-blocking requests (two of them to other servers).
// See CLAUDE.md, "Performance".
import './styles/fonts.css';
import './styles/vendor/fontawesome.css';
import './styles/vendor/animate.min.css';
import './styles/vendor/owl.carousel.min.css';
import './styles/bootstrap.min.css';
import './styles/style.css';
import './styles/theme.css';
import ReactDOM from 'react-dom/client';
import { HelmetProvider } from 'react-helmet-async';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <HelmetProvider>
    <App />
  </HelmetProvider>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
