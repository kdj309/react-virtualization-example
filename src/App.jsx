import "./App.css";
import Comment from "./components/Comment";
import CommentInput from "./components/CommentInput";
import useComments from "./hooks/useQuestions";
function App() {
  const { comments, deleteComment, updateComment, addReply,incrementVote,addNewComment,sortHandler } =
    useComments();

  return (
    <div className="comment-container">
      <CommentInput addNewComment={addNewComment} />
      {comments.map((c,index) => {
        return (
        <Comment
          onAddReply={addReply}
          onEdit={updateComment}
          onDelete={deleteComment}
          key={c.id}
          comment={c}
          onVoteIncrement={incrementVote}
          onSort={sortHandler}
        ></Comment>
      )})}
    </div>
  );
}

export default App;