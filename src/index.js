import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import StudentList from './App';
import Users from './users';
import Counter from './useState';
import Timer from './useEffect';
import FocusInput from './useRef';
import KvadratHisob from './useMemo';
import Counter2 from './useCallback';
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <StudentList />
    <Users/>
    <Counter/>
    <Timer/>
    <FocusInput/>
    <KvadratHisob/>
    <Counter2/>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
