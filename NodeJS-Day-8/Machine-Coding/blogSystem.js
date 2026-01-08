class BlogSystem {
  constructor(){
    this.users = new Map();     
    this.posts = new Map();     
    this.comments = new Map();  

    this.userPosts = new Map();      
    this.postComments = new Map();   
    this.userComments = new Map();   
  }


  createUser(id, name) {
    if (this.users.has(id)) return;

    this.users.set(id, { id, name });
    this.userPosts.set(id, new Set());
    this.userComments.set(id, new Set());
  }

  createPost(id, userId, title, content) {
    if (!this.users.has(userId)) return;

    this.posts.set(id, { id, userId, title, content });
    this.userPosts.get(userId).add(id);
    this.postComments.set(id, new Set());
  }

  createComment(id, postId, userId, text) {
    if (!this.posts.has(postId) || !this.users.has(userId)) return;

    this.comments.set(id, { id, postId, userId, text });
    this.postComments.get(postId).add(id);
    this.userComments.get(userId).add(id);
  }


  getPostsByUser(userId) {
    return [...(this.userPosts.get(userId) || [])]
      .map(id => this.posts.get(id));
  }

  getCommentsByPost(postId) {
    return [...(this.postComments.get(postId) || [])]
      .map(id => this.comments.get(id));
  }

  getCommentsByUser(userId) {
    return [...(this.userComments.get(userId) || [])]
      .map(id => this.comments.get(id));
  }


  deleteComment(commentId) {
    const comment = this.comments.get(commentId);
    if (!comment) return;

    this.comments.delete(commentId);
    this.postComments.get(comment.postId)?.delete(commentId);
    this.userComments.get(comment.userId)?.delete(commentId);
  }

  deletePost(postId) {
    const post = this.posts.get(postId);
    if (!post) return;

    for (let commentId of this.postComments.get(postId)) {
      this.deleteComment(commentId);
    }

    this.posts.delete(postId);
    this.postComments.delete(postId);
    this.userPosts.get(post.userId)?.delete(postId);
  }

  deleteUser(userId) {
    for (let postId of this.userPosts.get(userId) || []) {
      this.deletePost(postId);
    }

    for (let commentId of this.userComments.get(userId) || []) {
      this.deleteComment(commentId);
    }

    this.users.delete(userId);
    this.userPosts.delete(userId);
    this.userComments.delete(userId);
  }
}

module.exports = BlogSystem;
