import { useCallback, useState } from "react";
import commentdata from "../data/comments.json";

const initialComment = {
  id: Date.now(),
  votes: 0,
  timestamp: new Date().toISOString(),
  replies: [],
  isDeleted:false,
 sortedBy:"recent"

};
export default function useComments() {
  const [comments, setComments] = useState(commentdata);

  const addNewComment = useCallback((content) => {
    const withContent = { ...initialComment, content };
    setComments((prev) => [...prev, withContent]);
  }, []);

  const deleteComment = useCallback(
    (id) => {
      function deletCommentHelper(commentsData, commentid) {
        const copy = [...commentsData];
        const filteredComments = copy.map((c) => {
          if (c.id === commentid) {
            if (c.replies.length) {
              return { ...c, content: "comment deleted",isDeleted:true };
            } else {
              return null;
            }
          }
          return {
            ...c,
            replies: deletCommentHelper(c.replies, commentid),
          };
        });
        return filteredComments.filter((c) => c !== null);
      }
      setComments(deletCommentHelper(comments, id));
    },
    [comments]
  );

  const updateComment = useCallback(
    (id, newContent) => {
      function updateCommentHelper(commentsData, commentid, newContentdata) {
        const copy = [...commentsData];

        const filteredComments = copy.map((c) => {
          if (c.id === commentid) {
            return {
              ...c,
              content: newContentdata,
            };
          } else {
            return {
              ...c,
              replies: updateCommentHelper(
                c.replies,
                commentid,
                newContentdata
              ),
            };
          }
        });
        return filteredComments;
      }
      setComments(updateCommentHelper(comments, id, newContent));
    },
    [comments]
  );

  const addReply = useCallback(
    (id, replycontent) => {
      function addReplyHelper(commentsData, commentid) {
        const copy = [...commentsData];

        const filteredComments = copy.map((c) => {
          if (c.id === commentid) {
            return {
              ...c,
              replies: c.replies.concat([
                { ...initialComment, content: replycontent },
              ]),
            };
          } else {
            return {
              ...c,
              replies: addReplyHelper(c.replies, commentid),
            };
          }
        });
        return filteredComments;
      }
      setComments(addReplyHelper(comments, id));
    },
    [comments]
  );
  const incrementVote = useCallback(
    (id) => {
      function voteHelper(commentData, commentId) {
        const copy = [...commentData];
        const filteredComments = copy.map((c) => {
          if (c.id === commentId) {
            return {
              ...c,
              votes: c.votes + 1,
            };
          } else {
            return {
              ...c,
              replies: voteHelper(c.replies, commentId),
            };
          }
        });
        return filteredComments;
      }
      setComments(voteHelper(comments, id));
    },
    [comments]
  );
  const sortHandler=useCallback((id,sortOption)=>{
    function sortHelper(commentData, commentId) {
        const copy = [...commentData];
        const filteredComments = copy.map((c) => {
          if (c.id === commentId) {
            if (sortOption==="recent") {
                 return {
              ...c,
              replies:c.replies.sort((a,b)=>new Date(b.timestamp)-new Date(a.timestamp))
            };
            }
            return  {
              ...c,
              replies:c.replies.sort((a,b)=>b.votes-a.votes)
            };
           
          } else {
            return {
              ...c,
              replies: sortHelper(c.replies, commentId),
            };
          }
        });
        return filteredComments;
      }
      setComments(sortHelper(comments, id));
  },[comments])

  return {
    comments,
    addNewComment,
    deleteComment,
    updateComment,
    addReply,
    incrementVote,
    sortHandler
  };
}
