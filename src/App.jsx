import React, { useState } from 'react';

// Main application component for the URL Shortener
const App = () => {
  // State to hold the long URL entered by the user
  const [longUrl, setLongUrl] = useState('');
  // State to hold the shortened URL returned by the "backend"
  const [shortUrl, setShortUrl] = useState('');
  // State to handle loading state during the shortening process
  const [isLoading, setIsLoading] = useState(false);
  // State to handle any error messages
  const [error, setError] = useState('');
  // State to track if the URL has been successfully shortened
  const [isShortened, setIsShortened] = useState(false);
  // State for the copy-to-clipboard message
  const [copyMessage, setCopyMessage] = useState('');

  // Function to handle the form submission and simulate API call
  const handleShorten = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setShortUrl('');
    setCopyMessage('');

    // Basic validation to ensure the URL is not empty
    if (!longUrl) {
      setError('Please enter a valid URL.');
      setIsLoading(false);
      return;
    }

    // --- Backend API Call Simulation ---
    // In a real application, you would replace this with a fetch() call to your backend.
    // The backend would handle the authorization, shortening, and logging middleware.
    try {
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 1500));

      // This is a placeholder for your backend's response.
      // A real response might look like { shortUrl: 'http://your-domain/abcdef' }
      const mockApiResponse = { shortUrl: `http://sh.rt/${Math.random().toString(36).substring(7)}` };

      setShortUrl(mockApiResponse.shortUrl);
      setIsShortened(true);
      
    } catch (err) {
      // Handle potential API errors
      setError('Failed to shorten URL. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // Function to handle copying the shortened URL to the clipboard
  const handleCopy = () => {
    // A temporary textarea is created to copy the text from.
    const tempInput = document.createElement('textarea');
    tempInput.value = shortUrl;
    document.body.appendChild(tempInput);
    tempInput.select();
    
    try {
      // Using the document.execCommand('copy') as a fallback
      document.execCommand('copy');
      setCopyMessage('Copied!');
    } catch (err) {
      setCopyMessage('Failed to copy. Please copy manually.');
    }
    
    document.body.removeChild(tempInput);
    // Hide the message after a short delay
    setTimeout(() => setCopyMessage(''), 2000);
  };

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4 font-[Inter]">
      {/* Main container with rounded corners and shadow for a modern look */}
      <div className="bg-gray-800 p-8 md:p-12 rounded-2xl shadow-2xl w-full max-w-lg">
        <h1 className="text-3xl md:text-4xl font-extrabold text-white text-center mb-6">
          Simple URL Shortener
        </h1>
        <p className="text-gray-400 text-center mb-8">
          Enter a long URL to get a concise, shareable link.
        </p>
        
        {/* Form for inputting the URL */}
        <form onSubmit={handleShorten} className="flex flex-col space-y-4">
          <input
            type="url"
            placeholder="Enter your long URL here..."
            value={longUrl}
            onChange={(e) => {
              setLongUrl(e.target.value);
              // Reset states when user starts typing again
              if (isShortened) {
                setIsShortened(false);
                setShortUrl('');
              }
              if (error) {
                setError('');
              }
            }}
            className="w-full px-4 py-3 rounded-lg bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-300"
            required
          />
          <button
            type="submit"
            className={`w-full py-3 rounded-lg font-bold text-white transition-all duration-300 transform ${
              isLoading
                ? 'bg-blue-600 cursor-not-allowed opacity-75'
                : 'bg-blue-600 hover:bg-blue-700 hover:scale-105'
            }`}
            disabled={isLoading}
          >
            {isLoading ? (
              <svg className="animate-spin h-5 w-5 mx-auto text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : 'Shorten URL'}
          </button>
        </form>

        {/* Display area for the shortened URL and error messages */}
        <div className="mt-8 text-center">
          {error && (
            <div className="bg-red-500/20 text-red-300 p-3 rounded-lg mb-4">
              {error}
            </div>
          )}

          {isShortened && (
            <div className="bg-gray-700 p-4 rounded-lg flex items-center justify-between space-x-4 animate-fadeIn">
              <span className="text-blue-400 text-lg md:text-xl font-mono truncate">
                {shortUrl}
              </span>
              <button
                onClick={handleCopy}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 relative"
              >
                Copy
                {copyMessage && (
                  <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 text-xs text-white rounded-md whitespace-nowrap opacity-0 animate-fadeInOut">
                    {copyMessage}
                  </span>
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
