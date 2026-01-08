const BlogSystem = require("./blogSystem");

const blog = new BlogSystem();


// Users
blog.createUser("u1", "Alice");
blog.createUser("u2", "Bob");

// Posts
blog.createPost("p1", "u1", "JS Basics", "Learn JavaScript");
blog.createPost("p2", "u1", "React", "React is awesome");

// Comments
blog.createComment("c1", "p1", "u2", "Great post!");
blog.createComment("c2", "p1", "u1", "Thanks!");
blog.createComment("c3", "p2", "u2", "Very helpful");


console.log("Posts by Alice:");
console.log(blog.getPostsByUser("u1"));

console.log("\nComments on Post p1:");
console.log(blog.getCommentsByPost("p1"));

console.log("\nComments by Bob:");
console.log(blog.getCommentsByUser("u2"));


console.log("\nDeleting user Alice (u1)...\n");
blog.deleteUser("u1");

console.log("Remaining Users:", [...blog.users.values()]);
console.log("Remaining Posts:", [...blog.posts.values()]);
console.log("Remaining Comments:", [...blog.comments.values()]);
