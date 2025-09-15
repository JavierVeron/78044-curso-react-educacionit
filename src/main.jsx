import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from "react-redux";
import { applyMiddleware, createStore } from 'redux';
import CartReducer from './Clase8/redux/CartReducer.jsx';
import CartMiddleware from './Clase8/redux/CartMiddleware.jsx';

const store = createStore(CartReducer, applyMiddleware(CartMiddleware));

createRoot(document.getElementById('root')).render(<Provider store={store}><App /></Provider>)