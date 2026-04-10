import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import CommentForm from '../components/CommentForm'

// This page shows one full blog post, its author details, and its comments
// Everything is fetched from the API using the post ID from the URL
function IndividualPostPage() {

  // useParams reads the :id from the URL
  // e.g. if the URL is /post/3 then id will be "3"
  const { id } = useParams()

  // State for the post data
  const [post, setPost] = useState(null)

  // State for the author/user data
  const [author, setAuthor] = useState(null)

  // State for the list of comments
  const [comments, setComments] = useState([])

  // Loading and error states
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // useEffect runs when the page loads or when the id in the URL changes
  useEffect(function () {
    setLoading(true)
    setError(null)

    // We need to fetch 3 things at the same time:
    // 1. The post itself
    // 2. The comments for the post
    // Promise.all lets us run all 3 fetches at once instead of one by one
    Promise.all([
      fetch('https://jsonplaceholder.typicode.com/posts/' + id).then(function (r) { return r.json() }),
      fetch('https://jsonplaceholder.typicode.com/posts/' + id + '/comments').then(function (r) { return r.json() }),
    ])
      .then(function (results) {
        const postData = results[0]
        const commentsData = results[1]

        setPost(postData)
        setComments(commentsData)

        // Now fetch the author using the userId from the post
        // We do this second because we need postData.userId first
        return fetch('https://jsonplaceholder.typicode.com/users/' + postData.userId)
          .then(function (r) { return r.json() })
      })
      .then(function (userData) {
        setAuthor(userData)
        setLoading(false)
      })
      .catch(function (error) {
        console.error('Error fetching post data:', error)
        setError('Could not load this post. Please check your connection and try again.')
        setLoading(false)
      })
  }, [id]) // runs again if the id in the URL changes

  // This function is called by CommentForm when a new comment is posted
  // It adds the new comment to the top of the comments list
  function handleCommentAdded(newComment) {
    setComments(function (prev) {
      return [newComment, ...prev]
    })
  }

  // Show spinner while loading
  if (loading) {
    return (
      <div style={styles.page}>
        <div style={styles.spinnerWrapper}>
          <div style={styles.spinner}></div>
          <p style={styles.loadingText}>Loading post...</p>
        </div>
      </div>
    )
  }

  // Show error if fetch failed
  if (error) {
    return (
      <div style={styles.page}>
        <Link to="/" style={styles.backLink}>← Back to all posts</Link>
        <div style={styles.errorBox}>
          <p>⚠️ {error}</p>
        </div>
      </div>
    )
  }

  return (
    <main className="page-wrapper">

      {/* Back link */}
      <Link to="/" className="back-link">← Back to all posts</Link>

      <article className="post-full-card">

        {/* Post label */}
        <span className="post-full-tag">Post #{post.id}</span>

        {/* Post title */}
        <h1 className="post-full-title">
          {post.title.charAt(0).toUpperCase() + post.title.slice(1)}
        </h1>

        {/* Author details fetched from the users API */}
        <div className="post-full-meta">
          {author ? (
            <>
              <span><strong>Author:</strong> {author.name}</span>
              <span><strong>Email:</strong> {author.email}</span>
              <span><strong>Website:</strong> {author.website}</span>
            </>
          ) : (
            <span><strong>Author:</strong> User #{post.userId}</span>
          )}
        </div>

        <hr className="post-full-divider" />

        {/* Full post body */}
        <div className="post-full-content">
          <p>{post.body}</p>
        </div>

        {/* Comments section */}
        <section className="comments-section">
          <h2>Comments</h2>

          {/* Comment submission form */}
          <CommentForm postId={post.id} onCommentAdded={handleCommentAdded} />

          {/* Show comments or empty message */}
          {comments.length === 0 ? (
            <p className="comments-empty">
              No comments yet. Be the first to comment!
            </p>
          ) : (
            <>
              <p className="comments-label">
                Existing Comments ({comments.length}):
              </p>
              <ul className="comments-list" style={{ listStyle: 'none' }}>
                {comments.map(function (comment, index) {
                  return (
                    <li key={comment.id || index} className="comment-item">
                      <p className="comment-item-name">{comment.name}</p>
                      <p className="comment-item-text">{comment.body}</p>
                    </li>
                  )
                })}
              </ul>
            </>
          )}
        </section>

      </article>
    </main>
  )
}

const styles = {
  page: {
    maxWidth: '860px',
    margin: '0 auto',
    padding: '2.5rem 1rem',
  },
  backLink: {
    color: '#3b5bfc',
    fontWeight: 'bold',
    textDecoration: 'none',
    display: 'inline-block',
    marginBottom: '1.5rem',
    fontSize: '0.9rem',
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

export default IndividualPostPage
