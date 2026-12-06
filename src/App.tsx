import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/maspalomas" element={<HomePage />} />
        <Route path="/las-palmas" element={<HomePage />} />
        <Route path="/telde" element={<HomePage />} />
        <Route path="/mogan" element={<HomePage />} />
        <Route path="/arucas" element={<HomePage />} />
        <Route path="*" element={<HomePage />} />
      </Route>
    </Routes>
  );
}
