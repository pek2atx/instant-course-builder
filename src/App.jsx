import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Brief from './pages/Brief';
import Builder from './pages/Builder';
import Flow from './pages/Flow';
import Preview from './pages/Preview';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Brief />} />
          <Route path="/builder" element={<Builder />} />
          <Route path="/flow" element={<Flow />} />
          <Route path="/preview" element={<Preview />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
