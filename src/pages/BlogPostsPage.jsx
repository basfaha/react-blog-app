import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

// This page fetches all blog posts from the JSONPlaceholder API
// and displays them as clickable cards
function BlogPostsPage() {
  const navigate = useNavigate()

  // posts holds the list of blog posts from the API
  const [posts, setPosts] = useState([])

  // loading is true while we are waiting for the API to respond
  const [loading, setLoading] = useState(true)

  // error holds a message if something goes wrong with the API call
  const [error, setError] = useState(null)

  // useEffect runs once when the component first loads
  // The empty array [] at the end means "only run this once"
  useEffect(function () {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then(function (response) {
        return response.json()
      })
      .then(function (data) {
        // The API returns 100 posts - we only show the first 10
        setPosts(data.slice(0, 10))
        setLoading(false)
      })
      .catch(function (error) {
        console.error('Error fetching posts:', error)
        setError('Something went wrong loading the posts. Please try again later.')
        setLoading(false)
      })
  }, [])

  // Show a spinner while posts are loading
  if (loading) {
    return (
      <div style={styles.page}>
        <div style={styles.spinnerWrapper}>
          <div style={styles.spinner}></div>
          <p style={styles.loadingText}>Loading posts...</p>
        </div>
      </div>
    )
  }

  // Show an error message if the fetch failed
  if (error) {
    return (
      <div style={styles.page}>
        <div style={styles.errorBox}>
          <p>⚠️ {error}</p>
        </div>
      </div>
    )
  }

  return (
    <main className="page-wrapper">
      <h1 className="posts-page-title">Latest Posts</h1>

      <div className="posts-grid">
        {posts.map(function (post) {
          return (
            <article
              key={post.id}
              className="post-card"
              onClick={function () { navigate('/post/' + post.id) }}
              role="button"
              tabIndex={0}
              onKeyDown={function (e) {
                if (e.key === 'Enter') navigate('/post/' + post.id)
              }}
            >
              {/* Small label showing the post ID */}
              <span className="post-card-tag">Post #{post.id}</span>

              {/* Post title - JSONPlaceholder titles are lowercase so we capitalize */}
              <h2 className="post-card-title">
                {post.title.charAt(0).toUpperCase() + post.title.slice(1)}
              </h2>

              {/* Short preview of the body text */}
              <p className="post-card-excerpt">
                {post.body.slice(0, 120)}...
              </p>

              <div className="post-card-meta">
                <span className="post-card-author-date">
                  User #{post.userId}
                </span>
                <span className="post-card-read-more">
                  Read more →
                </span>
              </div>
            </article>
          )
        })}
      </div>
    </main>
  )
}

// Styles for the loading spinner and error box
const styles = {
  page: {
    maxWidth: '860px',
    margin: '0 auto',
    padding: '3rem 1rem',
  },
  spinnerWrapper: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '1rem',
    paddingTop: '4rem',
  },
  spinner: {
    width: '40px',
    height: '40px',
    border: '4px solid #dde2f0',
    borderTop: '4px solid #3b5bfc',
    borderRadius: '50%',
    animation: 'spin 0.8s linear infinite',
  },
  loadingText: {
    color: '#8892b0',
    fontSize: '1rem',
  },
  errorBox: {
    backgroundColor: '#fff0f0',
    border: '1px solid #ffcccc',
    borderRadius: '8px',
    padding: '1.25rem',
    color: '#cc0000',
    fontSize: '0.95rem',
  },
}

export default BlogPostsPage
