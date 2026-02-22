/**
 * Single source for API base URL. Backend runs on port 5000.
 */
const API_BASE =
  import.meta.env.MODE === 'development'
    ? 'http://localhost:5000/api'
    : (import.meta.env.VITE_API_URL || '/api');

export { API_BASE };
