
import React, { useEffect, useState } from "react";
import "./App.css";

const API_URL = "https://jsonplaceholder.typicode.com/posts?_limit=12";

function PostCard({ post }) {
  return (
    <article className="post-card">
      <span className="post-number">POST #{post.id}</span>
      <h2>{post.title}</h2>
      <p>{post.body}</p>
      <span className="user-id">User ID: {post.userId}</span>
    </article>
  );
}

function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchPosts() {
      setLoading(true);
      setError("");
      setPosts([]);

      try {
        const response = await fetch(API_URL, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Unable to fetch posts. Please try again.");
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
          throw new Error("Invalid data received from the server.");
        }

        setPosts(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(
            err.message || "Something went wrong. Please try again."
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchPosts();

    return () => {
      controller.abort();
    };
  }, [retryCount]);

  function handleRetry() {
    setRetryCount((previousCount) => previousCount + 1);
  }

  return (
    <main className="app-container">
      <header className="header">
        <div className="header-content">
          <span className="eyebrow">REACT PROJECT · LEVEL 3</span>
          <h1>Explore Posts</h1>
          <p>
            Fetching and displaying data from a public API.
            See how React handles different network states.
          </p>
        </div>
      </header>

      <section className="content">
        <div className="section-heading">
          <div>
            <span className="eyebrow">LATEST CONTENT</span>
            <h2>All Posts</h2>
          </div>

          {!loading && !error && posts.length > 0 && (
            <span className="post-count">
              {posts.length} posts found
            </span>
          )}
        </div>

        {loading && (
          <div className="state-card">
            <div className="loader"></div>
            <h3>Loading posts...</h3>
            <p>Please wait while we fetch the data.</p>
          </div>
        )}

        {!loading && error && (
          <div className="state-card error-state">
            <div className="state-icon">!</div>
            <h3>Something went wrong</h3>
            <p>{error}</p>
            <button onClick={handleRetry}>Try Again</button>
          </div>
        )}

        {!loading && !error && posts.length === 0 && (
          <div className="state-card">
            <div className="state-icon">0</div>
            <h3>No posts found</h3>
            <p>There is no content available right now.</p>
            <button onClick={handleRetry}>Try Again</button>
          </div>
        )}

        {!loading && !error && posts.length > 0 && (
          <>
            <div className="posts-grid">
              {posts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>

            <div className="refresh-container">
              <button
                className="refresh-button"
                onClick={handleRetry}
              >
                Refresh Posts
              </button>
            </div>
          </>
        )}
      </section>

      <footer className="footer">
        <p>
          Built with React | Data provided by JSONPlaceholder | Tayyaba
        </p>
      </footer>
    </main>
  );
}

export default App;
