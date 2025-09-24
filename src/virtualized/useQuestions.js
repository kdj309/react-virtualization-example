import { useCallback, useState } from "react";
import commentdata from "../data/comments.json";
import { normalizeComments } from "./utils.js";

export default function useComments() {
  const [normalizedComments, setNormalizedComments] = useState(() =>
    normalizeComments(commentdata)
  );



  const addNewComment = useCallback((content) => {
    const newComment = {
      id: crypto.randomUUID(),
      content,
      votes: 0,
      timestamp: new Date().toISOString(),
      isDeleted: false,
      parentId: null
    };

    setNormalizedComments(prev => ({
      ...prev,
      comments: {
        ...prev.comments,
        [newComment.id]: newComment
      },
      topLevelComments: [...prev.topLevelComments, newComment.id]
    }));
  }, []);

  const addReply = useCallback((parentId, content) => {
    const newReply = {
      id: crypto.randomUUID(),
      content,
      votes: 0,
      timestamp: new Date().toISOString(),
      isDeleted: false,
      parentId
    };

    setNormalizedComments(prev => ({
      ...prev,
      comments: {
        ...prev.comments,
        [newReply.id]: newReply
      },
      commentsByParent: {
        ...prev.commentsByParent,
        [parentId]: [...(prev.commentsByParent[parentId] || []), newReply.id]
      }
    }));
  }, []);

  const updateComment = useCallback((id, newContent) => {
    setNormalizedComments(prev => ({
      ...prev,
      comments: {
        ...prev.comments,
        [id]: {
          ...prev.comments[id],
          content: newContent
        }
      }
    }));
  }, []);

  const deleteComment = useCallback((id) => {
    setNormalizedComments(prev => {
      const comment = prev.comments[id];
      const hasReplies = prev.commentsByParent[id]?.length > 0;

      if (hasReplies) {
        return {
          ...prev,
          comments: {
            ...prev.comments,
            [id]: {
              ...comment,
              content: "Comment deleted",
              isDeleted: true
            }
          }
        };
      } else {
        const { [id]: removed, ...remainingComments } = prev.comments;

        const updatedCommentsByParent = { ...prev.commentsByParent };
        if (comment.parentId) {
          updatedCommentsByParent[comment.parentId] =
            updatedCommentsByParent[comment.parentId].filter(childId => childId !== id);
        }

        const updatedTopLevel = comment.parentId === null
          ? prev.topLevelComments.filter(topId => topId !== id)
          : prev.topLevelComments;

        return {
          comments: remainingComments,
          topLevelComments: updatedTopLevel,
          commentsByParent: updatedCommentsByParent
        };
      }
    });
  }, []);

  const incrementVote = useCallback((id) => {
    setNormalizedComments(prev => ({
      ...prev,
      comments: {
        ...prev.comments,
        [id]: {
          ...prev.comments[id],
          votes: prev.comments[id].votes + 1
        }
      }
    }));
  }, []);
  const sortHandler = useCallback((parentId, sortOption) => {
    setNormalizedComments(prev => {
      const replyIds = prev.commentsByParent[parentId] || [];
      if (!replyIds.length) return prev;

      const replies = replyIds.map(id => prev.comments[id]);

      const sortedReplies = [...replies].sort((a, b) => {
        if (sortOption === "recent") {
          return new Date(b.timestamp) - new Date(a.timestamp);
        }
        return b.votes - a.votes;
      });
        const sortedReplyIds = sortedReplies.map(reply => reply.id);

      return {
        ...prev,
        commentsByParent: {
          ...prev.commentsByParent,
          [parentId]: sortedReplyIds
        },
        comments: {
          ...prev.comments,
          [parentId]: {
            ...prev.comments[parentId],
            sortedBy: sortOption
          }
        }
      };
    });
  }, []);

  return {
    normalizedComments: normalizedComments.comments,
    topLevelComments: normalizedComments.topLevelComments,
    commentsByParent: normalizedComments.commentsByParent,
    addNewComment,
    deleteComment,
    updateComment,
    addReply,
    incrementVote,
    sortHandler
  };
}