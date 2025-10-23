/*
import React, { useEffect, useState } from "react";

export default function Blogs() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch("https://dev.to/api/articles?username=thepracticaldev")
      .then((res) => res.json())
      .then((data) => setPosts(data))
      .catch((err) => console.error("Error fetching blogs:", err));
  }, []);

  return (
    <div>
      <h2>Recent Blog Posts</h2>
      {posts.length === 0 ? (
        <p>Loading...</p>
      ) : (
        <ul>
          {posts.map((post) => (
            <li key={post.id}>
              <a href={post.url} target="_blank" rel="noopener noreferrer">
                {post.title}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
*/
import React, { useEffect, useState } from "react";

// The main component that fetches and displays the blog data.
const BlogReader = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    // Fetch articles from the DEV community user 'thepracticaldev'
    fetch("https://dev.to/api/articles?username=thepracticaldev")
      .then((res) => {
        if (!res.ok) {
          throw new Error('Failed to fetch blog data');
        }
        return res.json();
      })
      .then((data) => {
        // Data structure contains title, description, and url for each post
        setPosts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching blogs:", err);
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <>
      {/* --- Custom CSS Styles for the Blog Reader --- */}
      <style>
        {`
          .app-container {
            padding: 24px;
            min-height: 100vh;
            background-color: $darkBackground; /* Light gray background */
            font-family: 'Inter', sans-serif;
            box-sizing: border-box;
          }

          @media (min-width: 768px) {
            .app-container {
              padding: 40px;
            }
          }

          .main-header {
            font-size: 36px;
            font-weight: 800;
            text-align: center;
            color: #4338ca; /* Indigo 700 */
            margin-bottom: 40px;
            border-bottom: 4px solid #c7d2fe; /* Indigo 200 */
            padding-bottom: 12px;
          }
          
          @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.5; }
          }
          
          .status-box {
            text-align: center;
            padding: 48px;
            background-color: white;
            border-radius: 12px;
            box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
            max-width: 512px;
            margin: 0 auto;
          }

          .loading-message {
            font-size: 18px;
            color: #6366f1; /* Indigo 500 */
            font-weight: 500;
            animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
          }

          .error-box {
            text-align: center;
            padding: 24px;
            background-color: #fee2e2; /* Red 100 */
            border: 1px solid #f87171; /* Red 400 */
            color: #b91c1c; /* Red 700 */
            border-radius: 12px;
            max-width: 512px;
            margin: 0 auto;
          }
          
          .error-box p {
              margin: 4px 0;
          }

          .posts-list {
            display: flex;
            flex-direction: column;
            gap: 24px;
            max-width: 768px;
            margin: 0 auto;
          }

          .post-card {
            background-color: skyblue;
            padding: 24px;
            border-radius: 12px;
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.06);
            transition: box-shadow 0.3s ease-in-out;
            border-left: 4px solid #818cf8; /* Indigo 400 */
          }

          .post-card:hover {
            box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
          }

          .post-title {
            font-size: 20px;
            font-weight: 700;
            color: #007bff; /* Changed to Blue */
            text-decoration: none;
            display: block;
            margin-bottom: 8px;
            transition: color 0.15s ease-in-out;
          }

          .post-title {
            color: #4f46e5; /* Indigo 600 */
          }

          .post-description {
            color: #4b5563; /* Gray 600 */
            font-size: 16px;
            font-style: italic;
          }
        `}
      </style>
      {/* --- JSX Structure using Custom Classes --- */}
      <div className="app-container">
        <h1 className="main-header">
          Top 5 DEV Community Posts
        </h1>

        {/* Loading State Indicator */}
        {loading && (
          <div className="status-box">
            <p className="loading-message">
              Fetching the latest blog posts...
            </p>
          </div>
        )}

        {/* Error State Indicator */}
        {error && (
          <div className="error-box">
            <p className="font-semibold">Connection Error:</p>
            <p>{error}</p>
          </div>
        )}

        {/* Display Posts (Only the first 5) */}
        {!loading && !error && posts.length > 0 && (
          <div className="posts-list">
            {posts.slice(0, 5).map((post) => (
              <div
                key={post.id}
                className="post-card"
              >
                {/* Post Title (Clickable link) */}
                <a
                  href={post.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="post-title"
                  title={`Read: ${post.title}`}
                >
                  {post.title}
                </a>
                {/* Post Description */}
                <p className="post-description">
                  {post.description}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* No Posts Found State */}
        {!loading && !error && posts.length === 0 && (
          <div className="status-box">
            <p className="post-description" style={{ color: '#4b5563' }}>No posts were retrieved.</p>
          </div>
        )}
      </div>
    </>
  );
};

// Standard React File Requirement: The main component must be named App and default exported.
const App = () => <BlogReader />;

export default App;