import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'
import CommentItem from '../CommentItem'

import './index.css'

// const initialContainerBackgroundClassNames = [
//   'amber',
//   'blue',
//   'orange',
//   'emerald',
//   'teal',
//   'red',
//   'light-blue',
// ]

// Write your code here
const initialCommentsList = []

class Comments extends Component {
  state = {
    name: '',
    comment: '',
    commentsList: initialCommentsList,
    countComment: 0,
  }

  onChangeName = e => {
    this.setState({name: e.target.value})
  }

  onChangeComment = e => {
    this.setState({comment: e.target.value})
  }

  onAddComment = e => {
    const {name, comment} = this.state
    e.preventDefault()
    const newComment = {
      id: uuidv4(),
      namee: name,
      commente: comment,
      isLiked: false,
    }

    this.setState(prevState => ({
      commentsList: [...prevState.commentsList, newComment],
      name: '',
      comment: '',
    }))

    this.setState(prevState => ({
      countComment: prevState.countComment + 1,
    }))
  }

  ontoggleLike = id => {
    this.setState(prevState => ({
      commentsList: prevState.commentsList.map(comment =>
        comment.id === id ? {...comment, isLiked: !comment.isLiked} : comment,
      ),
    }))
  }

  onClickDelete = id => {
    this.setState(prevState => ({
      commentsList: prevState.commentsList.filter(comment => comment.id !== id),
    }))

    this.setState(prevState => ({
      countComment: prevState.countComment - 1,
    }))
  }

  render() {
    const {name, comment, commentsList, countComment} = this.state
    return (
      <div className="comment-container">
        <div>
          <h1>Comments</h1>
          <p>Say something about 4.0 Technologies</p>
          <form onSubmit={this.onAddComment}>
            <input
              placeholder="Your Name"
              value={name}
              onChange={this.onChangeName}
            />
            <textarea
              placeholder="Your Comment"
              value={comment}
              onChange={this.onChangeComment}
            />
            <button type="submit">Add Comment</button>
          </form>
        </div>
        <div>
          <img
            src="https://assets.ccbp.in/frontend/react-js/comments-app/comments-img.png"
            alt="comments"
          />
        </div>
        <div>
          <h2>{countComment}</h2>
          <span>Comments</span>
        </div>
        <div>
          <ul>
            {commentsList.map(eachComment => (
              <CommentItem
                key={eachComment.id}
                commentDetails={eachComment}
                ontoggleLike={this.ontoggleLike}
                onClickDelete={this.onClickDelete}
              />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}

export default Comments
