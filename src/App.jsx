
import React, { useEffect, useState } from "react";
import "./App.css";

const API_URL = "https://jsonplaceholder.typicode.com/posts?_limit=12";

const descriptions = [
  {
    title: "Getting Started with Web Development",
    body: "Explore the fundamentals of web development and learn how websites are built using modern technologies.",
  },
  {
    title: "Understanding JavaScript",
    body: "Discover how JavaScript makes websites interactive and brings dynamic functionality to web applications.",
  },
  {
    title: "The Basics of React",
    body: "Learn how React helps developers build reusable components and create interactive user interfaces.",
  },
  {
    title: "Working with Components",
    body: "Understand how reusable components make applications easier to organize, maintain, and improve.",
  },
  {
    title: "Introduction to CSS",
    body: "Learn how CSS controls the appearance, layout, colors, and overall design of a website.",
  },
  {
    title: "Understanding API Requests",
    body: "Explore how applications communicate with external services to retrieve and exchange information.",
  },
  {
    title: "Managing State in React",
    body: "Discover how React state helps applications keep track of information and update the interface.",
  },
  {
    title: "Building Better User Interfaces",
    body: "Learn simple design principles that make websites more accessible, attractive, and user-friendly.",
  },
  {
    title: "Introduction to Responsive Design",
    body: "Understand how responsive layouts help websites work smoothly across phones, tablets, and desktops.",
  },
  {
    title: "Handling Errors in Applications",
    body: "Learn why error handling matters and how applications can provide helpful feedback when something goes wrong.",
  },
  {
    title: "Understanding Asynchronous JavaScript",
    body: "Explore how asynchronous operations allow applications to perform tasks without blocking the interface.",
  },
  {
    title: "Improving Your React Skills",
    body: "Practice building projects, organizing code, and learning the techniques used in modern React development.",
  },
];

function PostCard({ post, index }) {
  const content = descriptions[index];

  return (
    <article className="post-card">
      <span className="post-number">POST #{post.id}</span>
      <h2>{content.title}</h2>
      <p>{content.body}</p>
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
              {posts.map((post, index) => (
                <PostCard
                  key={post.id}
                  post={post}
                  index={index % descriptions.length}
                />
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
