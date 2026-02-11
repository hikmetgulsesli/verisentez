import React, { useState, useEffect } from 'react';

function App() {
  const [backendStatus, setBackendStatus] = useState(null);

  useEffect(() => {
    fetch('http://localhost:4502/health')
      .then(res => res.json())
      .then(data => setBackendStatus(data))
      .catch(err => console.error('Backend connection error:', err));
  }, []);

  return (
    <div style={{ padding: '2rem', fontFamily: 'system-ui' }}>
      <h1>VeriSentez - Log Analiz Paneli</h1>
      <p>Backend Status: {backendStatus ? backendStatus.status : 'connecting...'}</p>
    </div>
  );
}

export default App;
