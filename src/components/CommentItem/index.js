// Write your code here
import {Component} from 'react'
import {format} from 'date-fns'
import './index.css'

class CommentItem extends Component {
  render() {
    const {commentDetails, ontoggleLike, onClickDelete} = this.props
    const {id, namee, commente, isLiked} = commentDetails
    const likeImgUrl = isLiked
      ? 'https://assets.ccbp.in/frontend/react-js/comments-app/liked-img.png'
      : 'https://assets.ccbp.in/frontend/react-js/comments-app/like-img.png'
    return (
      <div>
        <li>
          <h1>{namee}</h1>
          <p>{commente}</p>
          <p>{format(new Date(), 'dd-MM-yyyy')}</p>
          <button type="button" onClick={() => ontoggleLike(id)}>
            <img src={likeImgUrl} alt="like" />
          </button>
          <button
            type="button"
            data-testid="delete"
            onClick={() => onClickDelete(id)}
          >
            <img
              src="https://assets.ccbp.in/frontend/react-js/comments-app/delete-img.png"
              alt="delete"
            />
          </button>
        </li>
      </div>
    )
  }
}

export default CommentItem
