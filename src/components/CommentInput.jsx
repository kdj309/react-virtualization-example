import { useState } from "react";

export default function CommentInput({
  addNewComment,
}) {
  const [content, setContent] = useState("");
  return (
    <div className="comment-wrapper">
      <textarea
        value={content}
        name=""
        id=""
        onChange={(e) => setContent(e.target.value)}
        rows={4}
        placeholder="New Comment"
      ></textarea>
      <button
        type="button"
        onClick={() => {
          addNewComment(content);
          setContent("");
        }}
      >
        submit
      </button>
    </div>
  );
}
