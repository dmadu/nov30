import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

function PlaceholderRoot() {
  return (
    <main>
      <h1>Organization Name</h1>
      <p>Placeholder root component - the application shell is coming soon.</p>
    </main>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PlaceholderRoot />
  </StrictMode>,
);
