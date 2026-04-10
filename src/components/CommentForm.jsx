import { useState } from 'react'

// CommentForm lets users type and submit a comment
// postId - the id of the post we are commenting on
// onCommentAdded - function called after a comment is successfully posted
function CommentForm({ postId, onCommentAdded }) {
  const [name, setName] = useState('')
  const [comment, setComment] = useState('')

  // submitting is true while we wait for the API to respond
  const [submitting, setSubmitting] = useState(false)

  // error message if something goes wrong
  const [error, setError] = useState('')

  function handleSubmit() {
    // Validate - don't allow empty fields
    if (name.trim() === '' || comment.trim() === '') {
      setError('Please fill in your name and comment before submitting.')
      return
    }

    setError('')
    setSubmitting(true)

    // POST the new comment to the API
    // JSONPlaceholder accepts the comment but doesn't actually save it
    // It just sends back a fake response so we can practice POST requests
    fetch('https://jsonplaceholder.typicode.com/posts/' + postId + '/comments', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        postId: postId,
        name: name.trim(),
        body: comment.trim(),
        email: 'user@myblog.com',
      }),
    })
      .then(function (response) {
        return response.json()
      })
      .then(function (newComment) {
        // Pass the new comment back up to the parent so it can add it to the list
        onCommentAdded(newComment)
        // Clear the form
        setName('')
        setComment('')
        setSubmitting(false)
      })
      .catch(function (error) {
        console.error('Error posting comment:', error)
        setError('Something went wrong posting your comment. Please try again.')
        setSubmitting(false)
      })
  }

  return (
    <div className="comment-form">
      {/* Name input */}
      <input
        type="text"
        placeholder="Your name"
        value={name}
        onChange={function (e) { setName(e.target.value) }}
        aria-label="Name"
      />

      {/* Comment textarea */}
      <textarea
        placeholder="Add a comment..."
        value={comment}
        onChange={function (e) { setComment(e.target.value) }}
        aria-label="Comment"
      />

      {/* Show error message if validation or API call fails */}
      {error && (
        <p style={{ color: '#cc0000', fontSize: '0.87rem', fontStyle: 'italic' }}>
          {error}
        </p>
      )}

      {/* Submit button - disabled while waiting for API response */}
      <button
        className="comment-submit-btn"
        onClick={handleSubmit}
        disabled={submitting}
        style={{ opacity: submitting ? 0.6 : 1 }}
      >
        {submitting ? 'Submitting...' : 'Submit'}
      </button>
    </div>
  )
}

export default CommentForm
