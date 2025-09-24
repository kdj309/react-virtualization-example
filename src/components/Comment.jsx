import { useState, forwardRef } from "react";

const Comment = forwardRef(function Comment(
  {
    comment,
    onDelete,
    onAddReply,
    onEdit,
    onVoteIncrement,
    onSort,
    normalizedComments,
    commentsByParent,
  },
  ref
) {
  const { content, votes, timestamp, replies, id } = comment;
  const [showReplies, setshowReplies] = useState(false);
  const [enableEdit, setenableEdit] = useState(false);
  const [commentText, setcommentText] = useState(content);
  const [replyText, setReplyText] = useState("");
  const [sortOption, setSortOption] = useState(() => comment?.sortedBy);
  let replyIds;
  if (commentsByParent) {
    replyIds = commentsByParent[id] || [];
  }
  const childrensLength = commentsByParent !== undefined ? replyIds?.length : replies.length
  return (
    <div className="comment-card" ref={ref}>
      {!enableEdit ? (
        <h3>{content}</h3>
      ) : (
        <div className="comment-reply">
          <textarea
            value={commentText}
            rows={4}
            placeholder="Add Comment"
            onChange={(e) => setcommentText(e.target.value)}
          ></textarea>
          <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
            <button
              type="button"
              onClick={() => {
                onEdit(comment.id, commentText);
                setenableEdit(false);
              }}
            >
              Save
            </button>
            <button onClick={() => setenableEdit(false)} type="button">
              Cancel
            </button>
          </div>
        </div>
      )}

      <div>
        <p>Votes:{votes}</p>
        <p>{new Date(timestamp).toISOString()}</p>
      </div>
      <div className="comment-button-container">
        <button
          disabled={comment?.isDeleted}
          onClick={() => onVoteIncrement(comment.id)}
        >
          👍
        </button>
        <button onClick={() => setshowReplies((prev) => !prev)}>
          {showReplies ? "Hide Replies" : "Show Replies"}
        </button>
        <button
          disabled={comment?.isDeleted}
          onClick={() => setenableEdit((prev) => !prev)}
        >
          Edit
        </button>
        {!comment?.isDeleted && (
          <button onClick={() => onDelete(comment.id)}>Delete</button>
        )}
        {childrensLength > 0 && (
          <>
            <label htmlFor={`comment-sort-${comment.id}`}>Sort By</label>
            <select
              id={`comment-sort-${comment.id}`}
              value={sortOption}
              onChange={(e) => {
                setSortOption(e.target.value);
                console.log(e.target.value);
                onSort(comment?.id, e.target.value);
              }}
            >
              <option value="recent">Most recenet</option>
              <option value="upvoted">Most Upvoted</option>
            </select>
          </>
        )}
      </div>
      {showReplies && !comment.isDeleted && (
        <div className="comment-reply">
          <textarea
            rows={4}
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            placeholder="Add Relpy"
          ></textarea>
          <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
            <button
              type="button"
              onClick={() => {
                onAddReply(comment.id, replyText);
                setReplyText("");
              }}
            >
              Add
            </button>
          </div>
        </div>
      )}
      {
        childrensLength > 0 &&
        showReplies && (
          <div className="comment-replies">
            {commentsByParent
              ? replyIds?.map((replyId) => {
                return (
                  <Comment
                    key={replyId}
                    comment={normalizedComments[replyId]}
                    normalizedComments={normalizedComments}
                    commentsByParent={commentsByParent}
                    onAddReply={onAddReply}
                    onEdit={onEdit}
                    onDelete={onDelete}
                    onVoteIncrement={onVoteIncrement}
                    onSort={onSort}
                  />
                );
              })
              : replies.map((c) => (
                <Comment
                  onAddReply={onAddReply}
                  onEdit={onEdit}
                  onDelete={onDelete}
                  onVoteIncrement={onVoteIncrement}
                  key={c.id}
                  comment={c}
                  onSort={onSort}
                ></Comment>
              ))}
          </div>
        )}
    </div>
  );
});
export default Comment;
