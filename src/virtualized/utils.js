export function normalizeComments(nestedComments) {
  const comments = {};
  const topLevelComments = [];
  const commentsByParent = {};

  function processComment(comment, parentId = null) {
    const { replies, ...commentData } = comment;
    
    comments[comment.id] = {
      ...commentData,
      parentId
    };

    if (parentId === null) {
      topLevelComments.push(comment.id);
    }

    if (replies && replies.length > 0) {
      commentsByParent[comment.id] = replies.map(reply => reply.id);
      replies.forEach(reply => processComment(reply, comment.id));
    }
  }

  nestedComments.forEach(comment => processComment(comment));

  return {
    comments,
    topLevelComments,
    commentsByParent
  }
}