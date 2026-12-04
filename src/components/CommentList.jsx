import { FaRegCommentDots } from 'react-icons/fa'
import SingleComment from './SingleComment'

const CommentList = ({ comments, onDelete }) => {
  if (comments.length === 0) {
    return (
      <div className="text-center text-secondary my-4">
        <FaRegCommentDots size={40} className="mb-2" />
        <p className="mb-0">Sii il primo a recensire questo film</p>
      </div>
    )
  }

  return (
    <div className="comment-list">
      {comments.map((c) => (
        <SingleComment key={c._id} comment={c} onDelete={onDelete} />
      ))}
    </div>
  )
}

export default CommentList