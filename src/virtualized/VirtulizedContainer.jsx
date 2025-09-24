import React from 'react'
import useComments from './useQuestions';
import CommentInput from '../components/CommentInput';
import Comment from '../components/Comment';
export default function VirtulizedContainer() {
const { 
    normalizedComments, 
    topLevelComments,
    commentsByParent,
    deleteComment, 
    updateComment, 
    addReply,
    incrementVote,
    addNewComment,
    sortHandler 
  } = useComments();
  return (
     <div className="comment-container">
      <CommentInput addNewComment={addNewComment} />
      {topLevelComments.map((commentId) => (
        <Comment
          key={commentId}
          comment={normalizedComments[commentId]}
          normalizedComments={normalizedComments}
          commentsByParent={commentsByParent}
          onAddReply={addReply}
          onEdit={updateComment}
          onDelete={deleteComment}
          onVoteIncrement={incrementVote}
          onSort={sortHandler}
        />
      ))}
    </div>
  )
}
