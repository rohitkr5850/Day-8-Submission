1. What is a database? What are the types of databases?

A database is an organized collection of data that allows efficient storage, retrieval, and manipulation.
It helps applications manage large amounts of data reliably.
Types include Relational (SQL), NoSQL, In-memory, Distributed, Graph, and Time-series databases.

2. What is the difference between SQL and NoSQL databases?

SQL databases store data in structured tables with fixed schemas and use SQL queries.
NoSQL databases store data in flexible formats like documents, key-value, column, or graph.
SQL focuses on consistency, while NoSQL focuses on scalability and flexibility.

3. When would you choose SQL over NoSQL and vice versa?

Choose SQL when data relationships are complex and strong consistency is required.
Choose NoSQL when handling large-scale, unstructured, or rapidly changing data.
SQL suits banking systems, while NoSQL suits social media or real-time apps.

4. What is ACID in databases? Explain each property.

ACID ensures reliable database transactions.
Atomicity means all or nothing execution.
Consistency keeps data valid, Isolation prevents interference, and Durability ensures data is saved permanently.

5. What is BASE in NoSQL databases?

BASE is a consistency model used by many NoSQL systems.
It stands for Basically Available, Soft State, and Eventual Consistency.
It prioritizes availability and scalability over strict consistency.

6. What is database normalization? Explain 1NF, 2NF, 3NF.

Normalization organizes data to reduce redundancy and improve integrity.
1NF removes repeating groups, 2NF removes partial dependency.
3NF removes transitive dependency between non-key attributes.

7. What is denormalization? When would you denormalize data?

Denormalization is the process of combining tables to improve read performance.
It introduces redundancy intentionally.
Used when read speed is more important than write efficiency, like analytics systems.

8. What are database indexes? How do they improve performance?

Indexes are data structures that allow faster data retrieval.
They work like a book index, reducing full table scans.
Indexes significantly improve SELECT query performance.

9. What are the trade-offs of using indexes?

Indexes improve read speed but slow down write operations.
They consume additional storage space.
Too many indexes can negatively impact insert, update, and delete performance.

10. What is a primary key? What is a foreign key?

A primary key uniquely identifies each record in a table and cannot be null.
It ensures data uniqueness and integrity.
A foreign key links one table to another by referencing a primary key, maintaining relationships between tables.