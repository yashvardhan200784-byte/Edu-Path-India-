-- ==========================================
-- Seed Data for EduPath India
-- ==========================================

-- 1. Insert Roadmaps
INSERT INTO public.roadmaps (id, title, category, exam, duration, difficulty, estimated_time, description, is_featured) VALUES
('e7b9b1d0-4d32-4d1a-821f-818171120000', 'GATE CSE 2027', 'Competitive Exams', 'GATE Computer Science and Information Technology (CS)', '12 Months', 'Beginner → Advanced', '3–4 hours/day for college students | 6–8 hours/day for full-time aspirants', 'A complete 12-month roadmap for GATE CSE 2027 covering Engineering Mathematics, Digital Logic, Computer Organization, Programming, Data Structures, Algorithms, TOC, Compiler Design, Operating Systems, DBMS, Computer Networks, General Aptitude, Mock Tests, and Final Revision.', true),
('e7b9b1d0-4d32-4d1a-821f-818171120001', 'Data Structures & Algorithms (DSA)', 'Technical Skills', 'Coding Interviews & Placements', '3 Months', 'Beginner → Advanced', '2–3 hours/day', 'Master Data Structures and Algorithms from scratch. This roadmap covers basic structures (arrays, linked lists, stacks, queues) to advanced algorithms (Dynamic Programming, Graph algorithms) and coding patterns popular in FAANG/MAANG interviews.', true),
('e7b9b1d0-4d32-4d1a-821f-818171120002', 'Database Management Systems (DBMS)', 'Core Computer Science', 'University & Interviews', '2 Months', 'Beginner → Intermediate', '1–2 hours/day', 'Learn how databases store, retrieve, and manage data. Covers ER Diagrams, Relational Algebra, SQL queries (from basic to advanced), Normalization, Transaction Management (ACID, Concurrency), and Indexing structures (B/B+ Trees).', false),
('e7b9b1d0-4d32-4d1a-821f-818171120003', 'Computer Networks (CN)', 'Core Computer Science', 'University & GATE', '2 Months', 'Beginner → Intermediate', '1–2 hours/day', 'A complete roadmap to understanding communication protocols and architecture. Cover the OSI & TCP/IP models, routing algorithms, IP addressing, subnetting, flow/error control, TCP congestion control, and network security essentials.', false)
ON CONFLICT (id) DO UPDATE SET
  title = EXCLUDED.title,
  category = EXCLUDED.category,
  exam = EXCLUDED.exam,
  duration = EXCLUDED.duration,
  difficulty = EXCLUDED.difficulty,
  estimated_time = EXCLUDED.estimated_time,
  description = EXCLUDED.description,
  is_featured = EXCLUDED.is_featured;

-- 2. Insert Roadmap Stages (Modules)
INSERT INTO public.roadmap_stages (id, roadmap_id, title, stage_type, sequence_order, description, learning_objectives, weekly_milestones, topic_checklist, pyq_target) VALUES
-- GATE CSE 2027 Stages
('stage-gate-m1', 'e7b9b1d0-4d32-4d1a-821f-818171120000', 'Month 1: Engineering Mathematics', 'Beginner', 1, 
 'Build a strong foundation in Engineering Mathematics, covering Linear Algebra, Calculus, Probability, and Discrete Mathematics.',
 '["Understand matrix operations, systems of linear equations, eigenvalues, and eigenvectors.", "Master limits, continuity, differentiability, mean value theorems, and integration.", "Learn probability spaces, conditional probability, Bayes theorem, random variables, and distributions.", "Get comfortable with propositional logic, sets, relations, functions, and combinatorics (counting)."]'::jsonb,
 '["Week 1: Linear Algebra (Matrices, Determinants, Systems of Equations, Eigenvalues/Eigenvectors)", "Week 2: Calculus + Probability (Limits, Continuity, Derivatives, Probability Spaces, Bayes Theorem, Distributions)", "Week 3: Discrete Mathematics (Propositional & First-Order Logic, Sets, Relations, Functions, Group Theory)", "Week 4: Graph Theory + Combinatorics + Month 1 Revision & Practice"]'::jsonb,
 '["Matrices & Determinants", "System of Linear Equations", "Eigenvalues & Eigenvectors", "Limits, Continuity & Differentiability", "Mean Value Theorems", "Integration & Area Under Curves", "Probability Spaces & Conditional Probability", "Random Variables (Discrete & Continuous)", "Probability Distributions (Binomial, Poisson, Normal)", "Propositional & First Order Logic", "Set Theory, Relations & Functions", "Permutations, Combinations & Generating Functions", "Graph Theory (Isomorphism, Connectivity, Coloring)"]'::jsonb,
 80),

('stage-gate-m2', 'e7b9b1d0-4d32-4d1a-821f-818171120000', 'Month 2: Digital Logic & Computer Organization', 'Beginner', 2,
 'Dive into digital electronics logic gates and transition into computer architecture (COA), focusing on instruction sets, memory hierarchy, and pipelining.',
 '["Minimize boolean expressions using Boolean algebra laws and Karnaugh Maps.", "Design combinational circuits (multiplexers, decoders, adders) and sequential circuits (flip-flops, registers, counters).", "Understand instruction formats, addressing modes, and CPU control design.", "Understand cache memory organization, mapping techniques, virtual memory, and basic pipelining."]'::jsonb,
 '["Week 1: Boolean Algebra, Logic Gates, and K-Maps minimization", "Week 2: Design of Combinational Circuits (Adders, Multiplexers) & Sequential Circuits (Flip Flops, Counters)", "Week 3: Machine Instructions, Addressing Modes, CPU Organization (Data Path & Control Unit)", "Week 4: Memory Hierarchy (Cache mapping & replacement, Virtual memory) & ALU/Pipelining basics"]'::jsonb,
 '["Boolean Algebra & Logic Gates", "Karnaugh Maps (K-Maps) minimization", "Combinational Circuits (Adders, Subtractors, Multiplexers, Decoders)", "Sequential Circuits (Latches, Flip-Flops, Registers, Counters)", "Number Representations & Computer Arithmetic", "Instruction Formats & Addressing Modes", "Control Unit Design (Hardwired & Microprogrammed)", "Cache Memory (Direct, Associative, Set-Associative Mapping)", "Virtual Memory & Translation Lookaside Buffer (TLB)", "Pipelining Basics, Hazards (Structural, Data, Control)"]'::jsonb,
 95),

('stage-gate-m3', 'e7b9b1d0-4d32-4d1a-821f-818171120000', 'Month 3: C Programming & Data Structures Part 1', 'Beginner', 3,
 'Master the C programming language and fundamental linear data structures such as linked lists, stacks, and queues.',
 '["Understand pointers, memory allocation, arrays, and recursion in C.", "Design, implement, and analyze operations on Singly, Doubly, and Circular Linked Lists.", "Implement Stack and Queue structures using arrays and linked lists.", "Apply stacks to recursion, infix-postfix conversions, and evaluation."]'::jsonb,
 '["Week 1: C Programming Core (Syntax, Loops, Functions, Arrays, structures)", "Week 2: Pointers, Dynamic Memory Allocation, and Recursion analysis", "Week 3: Linked Lists (Singly, Doubly, Circular Linked List operations & implementation)", "Week 4: Stacks & Queues (Array & LL representation, Applications, Deques, Priority Queues)"]'::jsonb,
 '["C Variables, Loops & Functions", "Pointers & Pointer Arithmetic", "Dynamic Memory Allocation (malloc, calloc, realloc, free)", "Recursion & Call Stack Analysis", "Structures & Unions", "Singly Linked Lists", "Doubly & Circular Linked Lists", "Stack representation & applications (Infix to Postfix, Parentheses matching)", "Queue representation & variations (Circular Queue, Deque)"]'::jsonb,
 70),

('stage-gate-m4', 'e7b9b1d0-4d32-4d1a-821f-818171120000', 'Month 4: Data Structures Part 2 & Algorithms Part 1', 'Beginner', 4,
 'Transition into non-linear data structures (trees, heaps) and study complexity analysis and basic sorting, searching, and greedy algorithms.',
 '["Understand binary trees, binary search trees (BST), and balanced trees (AVL trees).", "Implement binary heaps, heap sort, and priority queues.", "Analyze asymptotic time and space complexity (Big O, Omega, Theta notations).", "Master sorting and searching algorithms, and understand the Greedy design paradigm."]'::jsonb,
 '["Week 1: Tree Data Structures (Binary Trees, Traversals: Pre, In, Post, Level-order)", "Week 2: Binary Search Trees (BST), AVL Trees (Rotations & Balancing), Hashing techniques", "Week 3: Binary Heaps (Min/Max Heap, Heapify, Priority Queue), Asymptotic Complexity analysis", "Week 4: Sorting (Insertion, Merge, Quick, Heap) & Introduction to Greedy Algorithms"]'::jsonb,
 '["Binary Tree Properties & Traversals", "Binary Search Tree (BST) operations", "AVL Trees (Insertion, Rotations, Deletion)", "Hashing (Collision Resolution, Hash Functions)", "Binary Heaps & Priority Queues", "Asymptotic Notations (O, \\u03a9, \\u0398)", "Recurrence Relations (Master Theorem, Substitution)", "Searching (Linear & Binary Search)", "Sorting Algorithms (Bubble, Selection, Insertion, Merge, Quick, Heap)", "Greedy Method (Knapsack, Job Sequencing, Huffman Coding)"]'::jsonb,
 90),

('stage-gate-m5', 'e7b9b1d0-4d32-4d1a-821f-818171120000', 'Month 5: Algorithms Part 2 & TOC Part 1', 'Intermediate', 5,
 'Learn advanced algorithm design (Dynamic Programming, Graph algorithms) and begin the Theory of Computation (TOC), focusing on regular languages and automata.',
 '["Design Dynamic Programming algorithms for classic problems.", "Master graph traversal (BFS/DFS), shortest path algorithms, and minimum spanning trees.", "Design Deterministic Finite Automata (DFA) and Non-Deterministic Finite Automata (NFA).", "Write regular expressions and apply the Pumping Lemma to prove non-regularity."]'::jsonb,
 '["Week 1: Dynamic Programming (LCS, Matrix Chain Multiplication, 0/1 Knapsack)", "Week 2: Graph Algorithms (BFS, DFS, Dijkstra, Bellman-Ford, Kruskal, Prim)", "Week 3: Theory of Computation (Finite Automata, DFA design, NFA design, Conversions)", "Week 4: Regular Expressions, Minimization of DFA, Regular Grammars, Pumping Lemma for Regular Languages"]'::jsonb,
 '["Dynamic Programming concept & overlapping subproblems", "Longest Common Subsequence (LCS) & Edit Distance", "Breadth First Search (BFS) & Depth First Search (DFS)", "Minimum Spanning Trees (Kruskal & Prim)", "Single Source Shortest Path (Dijkstra & Bellman-Ford)", "Deterministic Finite Automata (DFA) design", "Non-Deterministic Finite Automata (NFA)", "DFA Minimization", "Regular Expressions & Regular Languages equivalence", "Pumping Lemma for Regular Languages"]'::jsonb,
 100),

('stage-gate-m6', 'e7b9b1d0-4d32-4d1a-821f-818171120000', 'Month 6: TOC Part 2 & Compiler Design', 'Intermediate', 6,
 'Complete the Theory of Computation (Context-free languages, Turing machines, complexity classes) and learn Compiler Design components (lexical analysis, parsing).',
 '["Analyze Context-Free Grammars (CFG) and pushdown automata (PDA).", "Understand Turing machines, decidability, and complexity classes (P, NP, NP-complete).", "Understand compiler phases: lexical analysis, LL/LR parsing, and syntax-directed translation.", "Understand basic code optimization and code generation techniques."]'::jsonb,
 '["Week 1: Context-Free Grammars, Ambiguity, Pushdown Automata (PDA) design", "Week 2: Turing Machines, Decidability, Halting Problem, Complexity Classes (P, NP, NPC)", "Week 3: Compiler Design Intro, Lexical Analysis, Parsing: LL(1) and LR parsers (SLR, LALR, CLR)", "Week 4: Syntax-Directed Translation (SDD/SDT), Intermediate Code Generation, Code Optimization"]'::jsonb,
 '["Context-Free Grammars & Chomsky Hierarchy", "Pushdown Automata (PDA)", "Pumping Lemma for CFLs", "Turing Machines & Undecidability", "P, NP, NP-Complete & NP-Hard classes", "Lexical Analysis & Lexemes/Tokens", "Top-down Parsing (Recursive Descent, LL(1))", "Bottom-up Parsing (Operator Precedence, LR(0), SLR(1), LALR(1), CLR(1))", "Syntax Directed Translation (S-attributed & L-attributed)", "Three-Address Code & Basic Blocks", "Code Optimization (Loop optimization, Common subexpression elimination)"]'::jsonb,
 85),

('stage-gate-m7', 'e7b9b1d0-4d32-4d1a-821f-818171120000', 'Month 7: Operating Systems', 'Intermediate', 7,
 'Examine Operating Systems internals including process scheduling, inter-process communication, synchronization, deadlocks, and virtual memory management.',
 '["Understand processes, threads, and apply CPU scheduling algorithms.", "Solve synchronization issues using semaphores, mutexes, and monitors.", "Detect, prevent, and avoid deadlocks using the Banker’s algorithm.", "Analyze paging, segmentation, virtual memory page replacement algorithms, and disk scheduling."]'::jsonb,
 '["Week 1: Process Management, Threads, and CPU Scheduling (FCFS, SJF, Round Robin, SRTF)", "Week 2: Inter-Process Communication & Synchronization (Critical Section, Semaphores, Classic Problems)", "Week 3: Deadlocks (Prevention, Avoidance - Banker\\\'s Algorithm, Detection & Recovery)", "Week 4: Memory Management (Paging, Segmentation, Page Replacement) & File/Disk Systems"]'::jsonb,
 '["Processes, Threads & System Calls", "CPU Scheduling Algorithms", "Critical Section Problem & Mutex/Semaphores", "Classical Synchronization Problems (Producer-Consumer, Reader-Writer, Dining Philosophers)", "Deadlock Characterization & Prevention", "Banker\\\'s Algorithm for Deadlock Avoidance", "Paging, Multi-level Paging & Segmentation", "Virtual Memory & Page Replacement Algorithms (FIFO, LRU, Optimal)", "File Systems & Free Space Management", "Disk Scheduling (FCFS, SSTF, SCAN, LOOK)"]'::jsonb,
 90),

('stage-gate-m8', 'e7b9b1d0-4d32-4d1a-821f-818171120000', 'Month 8: Database Management Systems', 'Intermediate', 8,
 'Learn database theory starting with Entity-Relationship models, relational algebra, SQL, database normalization, transaction isolation, and index design.',
 '["Map ER diagrams into relational tables and write Relational Algebra queries.", "Compose complex SQL queries (nested queries, aggregations, joins).", "Analyze functional dependencies and normalize tables (1NF, 2NF, 3NF, BCNF).", "Understand transaction properties (ACID), serializability, concurrency control protocols, and indexing."]'::jsonb,
 '["Week 1: Entity-Relationship Model & Relational Algebra (Operators, Queries)", "Week 2: SQL (DDL, DML, Joins, Group By, Subqueries, Views, Constraints)", "Week 3: Normalization (Functional Dependencies, 1NF, 2NF, 3NF, BCNF, Decomposition)", "Week 4: Transaction & Concurrency Control (ACID, Serializability, 2PL, Timestamp) & B/B+ Trees Indexing"]'::jsonb,
 '["ER Diagram components & mapping to tables", "Relational Algebra operators (Select, Project, Join, Set Ops)", "SQL Queries (Select, Join, Group By, Having, Nested queries)", "Integrity Constraints & Triggers", "Functional Dependencies & Attribute Closure", "Database Normalization (1NF, 2NF, 3NF, BCNF)", "Lossless Join & Dependency Preserving decomposition", "ACID Properties & Transaction States", "Conflict & View Serializability", "Concurrency Control (Lock-Based, Two-Phase Locking (2PL), Timestamp-ordering)", "Indexing structures (B-Tree, B+ Tree properties)"]'::jsonb,
 85),

('stage-gate-m9', 'e7b9b1d0-4d32-4d1a-821f-818171120000', 'Month 9: Computer Networks', 'Advanced', 9,
 'Deep dive into computer network protocol layers, focusing on data link framing, sliding window protocols, IP routing, TCP flow control, and application services.',
 '["Understand the OSI/ISO Reference Model and TCP/IP protocol stack.", "Analyze Data Link protocols (framing, error control, Flow control: Stop & Wait, Go-Back-N, Selective Repeat).", "Perform IPv4 addressing, subnetting, supernetting, and analyze routing algorithms.", "Analyze Transport layer mechanisms (TCP flow/congestion control, UDP, sliding window) and Application services (DNS, HTTP)."]'::jsonb,
 '["Week 1: Network Architecture (OSI & TCP/IP), Physical Layer, DLL basics (Framing, Error Detection/Correction)", "Week 2: Flow Control (Stop & Wait, GBN, SR protocols) & Medium Access Control (CSMA/CD, CSMA/CA, Token Ring)", "Week 3: Network Layer (IPv4 addressing, Subnetting, Routing: Distance Vector, Link State, ICMP, ARP)", "Week 4: Transport Layer (TCP connection setup, flow control, congestion control, UDP) & Application Layer (DNS, HTTP, SMTP)"]'::jsonb,
 '["OSI vs TCP/IP Protocol stacks", "Error Detection & Correction (Parity, CRC, Hamming code)", "Sliding Window Protocols (Stop & Wait, GBN, SR)", "MAC Layer protocols (CSMA/CD, CSMA/CA, Aloha)", "IPv4 Addressing, Subnetting & Supernetting", "Routing Algorithms (Dijkstra, Distance Vector, Link State)", "IPv4 vs IPv6 headers & helper protocols (ARP, DHCP, ICMP)", "TCP Protocol (Headers, Connection lifecycle, Congestion window)", "UDP Protocol (Headers, Applications)", "Application Layer Protocols (DNS, HTTP, SMTP, FTP)"]'::jsonb,
 95),

('stage-gate-m10', 'e7b9b1d0-4d32-4d1a-821f-818171120000', 'Month 10: General Aptitude & Weak Subject Revision', 'Advanced', 10,
 'Master General Aptitude (weightage 15 marks in GATE) and spend time strengthening weak concepts identified during subject revisions.',
 '["Solve quantitative aptitude questions (arithmetic, algebra, geometry, probability).", "Master logical reasoning, data interpretation, and spatial aptitude patterns.", "Improve verbal ability, grammar, vocabulary, and reading comprehension.", "Systematically review and clear doubts in your lowest-performing subjects."]'::jsonb,
 '["Week 1: Quantitative Aptitude (Time & Work, Speed, Percentages, Algebra, Probability, Combinations)", "Week 2: Logical Reasoning, Data Interpretation, and Spatial Aptitude practice", "Week 3: Verbal Ability (English Grammar, Vocabulary, Critical Reasoning, Sentence Completion)", "Week 4: Targeted revision of weak CSE topics (re-read notes, solve pending PYQs)"]'::jsonb,
 '["Quantitative Aptitude (Arithmetic, Algebra, Geometry, Probability)", "Data Interpretation (Charts, Tables, Graphs)", "Logical Reasoning (Deductions, Number Series, Relationships)", "Spatial Aptitude (Rotation, Paper folding, 2D/3D shapes)", "Verbal Ability (Grammar, Synonyms/Antonyms, Comprehension)", "Weak Subject 1 Revision (focused)", "Weak Subject 2 Revision (focused)"]'::jsonb,
 120),

('stage-gate-m11', 'e7b9b1d0-4d32-4d1a-821f-818171120000', 'Month 11: Grand Revision & Full Length Mocks', 'Advanced', 11,
 'Simulate real exam conditions by taking 15+ full-length mock tests, analyze errors, and revise formula sheets.',
 '["Take full-length simulated mock exams under strict 3-hour timing constraints.", "Maintain an error log to track and eliminate silly mistakes, conceptual gaps, and time-management issues.", "Perform rapid daily revisions of short notes and formulas.", "Implement strategies for question selection and marking schema optimization."]'::jsonb,
 '["Week 1: Take 3 Full Length Mock Tests + Detailed analysis of each + Formula revision", "Week 2: Take 4 Full Length Mock Tests + Maintain error log + Subjectwise revision", "Week 3: Take 4 Full Length Mock Tests + Focus on time management and silly mistake reduction", "Week 4: Take 4 Full Length Mock Tests + Final grand revision of all short notes"]'::jsonb,
 '["Full Length Mock Test 1 - 4", "Full Length Mock Test 5 - 8", "Full Length Mock Test 9 - 12", "Full Length Mock Test 13 - 15+", "Review Error Log (weekly)", "Daily Formula Sheet Revision", "Short Notes Revision (All subjects)"]'::jsonb,
 150),

('stage-gate-m12', 'e7b9b1d0-4d32-4d1a-821f-818171120000', 'Month 12: Final Revision & Exam Strategy', 'Advanced', 12,
 'Finalize preparation. Focus on formula checklists, high-weightage PYQ recaps, mental conditioning, and exam day planning.',
 '["Perform final review of high-yield formulas and short notes.", "Re-solve selected challenging PYQs from the last 5 years.", "Regulate sleep schedule to align with the scheduled GATE exam slot.", "Establish a clear strategy for exam day (time splits, navigation, handling difficult questions)."]'::jsonb,
 '["Week 1: Final quick review of high weightage topics + selected challenging PYQs", "Week 2: Daily revision of formula sheets + review of the mock test error log", "Week 3: Relax, adjust sleep cycle, practice mind calibration & time division", "Week 4: Exam Day preparation + Mental relaxation + GATE 2027 D-Day"]'::jsonb,
 '["Re-solve selected PYQs (2022 - 2026)", "Final review of Formula Booklet", "Silly Mistakes checklist review", "Sleep schedule adjustment (9:30 AM - 12:30 PM & 2:30 PM - 5:30 PM slots)", "Exam Day strategy finalized (Question sweep order)", "All exam documents gathered (Admit card, ID proof)"]'::jsonb,
 50),

-- DSA Stages
('stage-dsa-b1', 'e7b9b1d0-4d32-4d1a-821f-818171120001', 'Stage 1: Beginner - Foundational Data Structures', 'Beginner', 1,
 'Master time and space complexity, fundamental linear structures, and the concepts of arrays, recursion, and linked lists.',
 '["Analyze algorithmic time and space complexity (Big-O notation).", "Master basic array operations (two pointers, sliding window basics).", "Implement Singly, Doubly, and Circular Linked Lists.", "Apply recursion to solve sub-problems and understand Stacks & Queues."]'::jsonb,
 '["Week 1: Big O notation, Space complexity, and Array fundamentals (Two-pointer technique)", "Week 2: Singly & Doubly Linked Lists (Insertion, Deletion, Reversing, Loop detection)", "Week 3: Stacks (LIFO) and Queues (FIFO) implementation using arrays & linked lists", "Week 4: Recursion fundamentals, Recursion trees, and stack space analysis"]'::jsonb,
 '["Time & Space Complexity", "Array Operations (Insert, Delete, Search)", "Two Pointers Technique", "Singly Linked List", "Doubly Linked List", "Recursion basics", "Stack implementation & applications", "Queue implementation & variations"]'::jsonb,
 30),

('stage-dsa-i2', 'e7b9b1d0-4d32-4d1a-821f-818171120001', 'Stage 2: Intermediate - Trees, Heaps, and Sorting', 'Intermediate', 2,
 'Learn hierarchical data structures (Trees), priority queues (Heaps), hash maps, sorting, and greedy algorithms.',
 '["Understand binary trees, traversals, and Binary Search Trees (BST).", "Master Heaps for priority queue operations and Heap Sort.", "Learn Hash functions, hash collisions, and solve lookup problems.", "Analyze and implement Quick Sort, Merge Sort, and Greedy Algorithms."]'::jsonb,
 '["Week 1: Binary Trees (Properties, Traversals: Inorder, Preorder, Postorder, Level order)", "Week 2: Binary Search Trees (BST - Insert, Delete, Search) & Balanced Trees (AVL basics)", "Week 3: Heaps (Min/Max Heap, Heapify, Priority Queue) & Hash Maps (Collision resolution)", "Week 4: Searching, Sorting algorithms (Merge, Quick, Heap sort) & Greedy patterns"]'::jsonb,
 '["Binary Trees & Properties", "Tree Traversals (Pre, In, Post, Level-order)", "Binary Search Tree (BST) Operations", "Binary Heaps (Min/Max)", "Hashing & Hash Tables", "Quick Sort & Merge Sort", "Binary Search & variations", "Greedy Algorithms (Activity Selection, Fractional Knapsack)"]'::jsonb,
 45),

('stage-dsa-a3', 'e7b9b1d0-4d32-4d1a-821f-818171120001', 'Stage 3: Advanced - DP, Graphs, & Interview Patterns', 'Advanced', 3,
 'Dive into Dynamic Programming, Graph theory traversals, shortest path, and popular advanced coding patterns for interviews.',
 '["Solve dynamic programming problems (memoization, tabulation).", "Model relationships using Graphs, traverse them (BFS/DFS), and find shortest paths.", "Apply advanced interview patterns: Sliding Window, Sliding Window Variable, Mono-stack.", "Solve classic DP problems (LCS, LIS, Knapsack)."]'::jsonb,
 '["Week 1: Graph Representation, Traversals (BFS, DFS) & Topological Sorting", "Week 2: Shortest Paths (Dijkstra, Bellman-Ford) & Minimum Spanning Trees (Kruskal, Prim)", "Week 3: Dynamic Programming basics (Memoization vs Tabulation, LCS, LIS, 0/1 Knapsack)", "Week 4: Advanced interview patterns (Sliding Window, Two Pointers, Trie, Segment trees)"]'::jsonb,
 '["Graph Representations (Adj Matrix/List)", "Breadth First Search (BFS) & Depth First Search (DFS)", "Topological Sort & Cycle Detection", "Dijkstra\\\'s Shortest Path Algorithm", "Dynamic Programming (1D & 2D)", "Longest Common Subsequence (LCS)", "Longest Increasing Subsequence (LIS)", "Sliding Window & Subarray patterns", "Trie Data Structure (Insert, Search)", "Segment Tree / Disjoint Set Union (DSU) basics"]'::jsonb,
 60),

-- DBMS Stages
('stage-dbms-b1', 'e7b9b1d0-4d32-4d1a-821f-818171120002', 'Stage 1: Beginner - Database Design & SQL', 'Beginner', 1,
 'Learn database architectures, Entity-Relationship modeling, and relational database SQL basics.',
 '["Understand Database Management Systems vs File Systems.", "Design Entity-Relationship (ER) models and map them to relational tables.", "Understand Relational Algebra operations (select, project, join).", "Write basic SQL queries (SELECT, INSERT, UPDATE, DELETE, constraints)."]'::jsonb,
 '["Week 1: Introduction to DBMS, ER Diagrams, entities, attributes, and relationships", "Week 2: Mapping ER diagrams to Relational Schema, and basic Relational Algebra operators", "Week 3: SQL basics (DDL, DML, data types, primary/foreign key constraints)", "Week 4: SQL queries (Joins, aggregations: Group By, Having, ORDER BY)"]'::jsonb,
 '["DBMS vs File Systems", "Entity-Relationship (ER) Diagram", "ER to Relational Mapping", "Relational Algebra fundamentals", "SQL Data Definition (DDL)", "SQL Data Manipulation (DML)", "Primary, Foreign, and Unique Keys", "Basic Joins (Inner, Left, Right, Full)"]'::jsonb,
 20),

('stage-dbms-i2', 'e7b9b1d0-4d32-4d1a-821f-818171120002', 'Stage 2: Intermediate - SQL Queries & Normalization', 'Intermediate', 2,
 'Learn advanced SQL (subqueries, triggers) and relational schema design (normalization, functional dependencies).',
 '["Write advanced SQL nested subqueries, views, and triggers.", "Understand functional dependencies and find attribute closures.", "Perform database normalization (1NF, 2NF, 3NF, BCNF) to reduce redundancy.", "Check for lossless join and dependency preserving decompositions."]'::jsonb,
 '["Week 1: Advanced SQL (Subqueries, Correlated Subqueries, Views, Triggers)", "Week 2: Functional Dependencies, Attribute Closure, and finding Candidate Keys", "Week 3: Normalization rules (1NF, 2NF, 3NF, and BCNF definitions and conversion)", "Week 4: Dependency Preservation & Lossless Join properties in decomposition"]'::jsonb,
 '["Nested & Correlated Subqueries", "Database Views & Triggers", "Functional Dependencies (FDs)", "Candidate Keys & Super Keys", "First, Second, Third Normal Forms (1NF, 2NF, 3NF)", "Boyce-Codd Normal Form (BCNF)", "Lossless Join Decomposition", "Dependency Preservation"]'::jsonb,
 30),

('stage-dbms-a3', 'e7b9b1d0-4d32-4d1a-821f-818171120002', 'Stage 3: Advanced - Transactions, Concurrency, & Indexing', 'Advanced', 3,
 'Understand transactional systems, concurrency control, system indexing (B+ Trees), and modern database variants.',
 '["Understand ACID properties and database transaction states.", "Analyze transaction serializability (conflict and view serializable schedules).", "Implement concurrency control protocols: Two-Phase Locking (2PL), Timestamp-ordering.", "Analyze database indexing strategies (dense, sparse, B/B+ trees)."]'::jsonb,
 '["Week 1: Transactions, ACID properties, schedules, and serializability", "Week 2: Concurrency Control protocols (Locking: 2PL, Strict 2PL, Timestamp ordering, Deadlocks)", "Week 3: File Organization & Database Indexing (Primary, Secondary, B-Trees, B+ Trees)", "Week 4: Crash Recovery (Log-based recovery, Checkpoints) & Introduction to NoSQL databases"]'::jsonb,
 '["ACID Properties", "Conflict & View Serializability", "Recoverable & Cascading schedules", "Two-Phase Locking Protocol (2PL)", "Timestamp Ordering Protocol", "B-Tree and B+ Tree Indexing", "Log-Based Recovery & Write-Ahead Logging (WAL)", "NoSQL Database Basics"]'::jsonb,
 25),

-- Computer Networks Stages
('stage-cn-b1', 'e7b9b1d0-4d32-4d1a-821f-818171120003', 'Stage 1: Beginner - Network Models & Physical/Link Layer', 'Beginner', 1,
 'Understand overall networking stacks (OSI/TCP-IP models) and transmission issues on the Data Link Layer (framing, error control).',
 '["Identify layers of the OSI model and TCP/IP protocol stack.", "Analyze physical layer concepts: transmission media, bandwidth, bit rate, delay.", "Apply error detection and correction algorithms: parity, CRC, Hamming code.", "Analyze flow control protocols: Stop-and-Wait, Go-Back-N, Selective Repeat."]'::jsonb,
 '["Week 1: Networking Basics, OSI layers, TCP/IP stack, Physical Layer concepts", "Week 2: Data Link Layer framing, error detection (Parity, checksum, CRC) & correction (Hamming)", "Week 3: Sliding Window Protocols (Stop & Wait flow control, GBN protocol, Selective Repeat protocol)", "Week 4: Medium Access Control (Aloha, CSMA/CD in Ethernet, CSMA/CA in Wi-Fi, Token Ring)"]'::jsonb,
 '["OSI 7-Layer Architecture", "TCP/IP 4-Layer Architecture", "Transmission Media & Channel capacity (Nyquist, Shannon)", "Error Detection: Parity, CRC (Cyclic Redundancy Check)", "Error Correction: Hamming Code", "Stop & Wait Protocol", "Go-Back-N & Selective Repeat Protocols", "CSMA/CD & CSMA/CA"]'::jsonb,
 25),

('stage-cn-i2', 'e7b9b1d0-4d32-4d1a-821f-818171120003', 'Stage 2: Intermediate - Routing & IP Addressing', 'Intermediate', 2,
 'Learn Network Layer routing, IPv4/IPv6 packet structure, subnetting, CIDR, and network configuration protocols.',
 '["Perform IPv4 classful and classless (CIDR) addressing, subnetting, and supernetting.", "Understand IPv4 header structure, fragmentation, and ARP/DHCP/ICMP protocols.", "Analyze routing algorithms: Distance Vector Routing (Bellman-Ford), Link State Routing (Dijkstra).", "Understand basic differences in IPv6."]'::jsonb,
 '["Week 1: IP Addressing classful vs classless (CIDR), Subnetting & Supernetting calculations", "Week 2: IPv4 header fields, fragmentation, and helper protocols (ARP, RARP, ICMP, DHCP)", "Week 3: Routing Algorithms (Distance Vector Routing & Count-to-Infinity problem, Link State Routing, OSPF, BGP)", "Week 4: Network address translation (NAT), IPv6 features, and intermediate revision"]'::jsonb,
 '["IPv4 Classful Addressing", "CIDR & Subnetting/Supernetting", "IPv4 Header & Packet Fragmentation", "ARP (Address Resolution Protocol)", "ICMP (Internet Control Message Protocol)", "Distance Vector Routing (DVR)", "Link State Routing (LSR) / Dijkstra", "DHCP & NAT operations"]'::jsonb,
 30),

('stage-cn-a3', 'e7b9b1d0-4d32-4d1a-821f-818171120003', 'Stage 3: Advanced - Transport & Application Layer Security', 'Advanced', 3,
 'Learn Transport Layer transport mechanisms (TCP/UDP), Application protocols (DNS, HTTP, SMTP), and network security.',
 '["Analyze TCP headers, connection setup (3-way handshake), flow control, and congestion control.", "Differentiate between TCP and UDP, and identify their use cases.", "Understand DNS query resolution, HTTP/HTTPS methods, and email protocols (SMTP, IMAP).", "Learn basic network security concepts: symmetric/asymmetric encryption, digital signatures, SSL/TLS."]'::jsonb,
 '["Week 1: Transport Layer duties, UDP header, TCP header, and TCP connection establishment (3-Way Handshake)", "Week 2: TCP Flow Control (sliding window) & Congestion Control (Slow Start, Congestion Avoidance, Fast Retransmit/Recovery)", "Week 3: Application Layer Protocols: DNS (Query types, Caching), HTTP/HTTPS, SMTP, POP3, IMAP", "Week 4: Network Security: Cryptography (Symmetric/Asymmetric, RSA), Digital Signatures, Firewalls, SSL/TLS"]'::jsonb,
 '["TCP Header & 3-Way Handshake", "TCP Congestion Control (Slow Start, Avoidance)", "UDP Header & sockets", "Domain Name System (DNS)", "HTTP & HTTPS (Stateless, cookies, methods)", "Email Protocols (SMTP, POP3, IMAP)", "Symmetric & Asymmetric Cryptography (RSA)", "Digital Signatures & SSL/TLS Handshake"]'::jsonb,
 30)
ON CONFLICT (id) DO UPDATE SET
  title = EXCLUDED.title,
  stage_type = EXCLUDED.stage_type,
  sequence_order = EXCLUDED.sequence_order,
  description = EXCLUDED.description,
  learning_objectives = EXCLUDED.learning_objectives,
  weekly_milestones = EXCLUDED.weekly_milestones,
  topic_checklist = EXCLUDED.topic_checklist,
  pyq_target = EXCLUDED.pyq_target;

-- 3. Insert Resources
INSERT INTO public.resources (id, stage_id, title, resource_type, url) VALUES
-- GATE CSE Math Resources
('res-gate-m1-1', 'stage-gate-m1', 'GO Classes Engineering Mathematics Course', 'Playlist', 'https://www.youtube.com/playlist?list=PLIPZ2_p3RNHgX0tN6qF1Z-q8l4c1Z01W3'),
('res-gate-m1-2', 'stage-gate-m1', 'GateSmashers Engineering Mathematics Playlist', 'Playlist', 'https://www.youtube.com/playlist?list=PLxCzCOWd7aiFM9LJ5G9G_IL8FliD0D5n3'),
('res-gate-m1-3', 'stage-gate-m1', 'NPTEL Engineering Mathematics - IIT Kharagpur', 'NPTEL', 'https://nptel.ac.in/courses/111105115'),

-- GATE CSE Digital/COA Resources
('res-gate-m2-1', 'stage-gate-m2', 'Neso Academy Digital Electronics Playlist', 'Playlist', 'https://www.youtube.com/playlist?list=PLBlnK6fEyqRjMH3mWf6kwqiTbT798eAOm'),
('res-gate-m2-2', 'stage-gate-m2', 'GateSmashers COA Playlist', 'Playlist', 'https://www.youtube.com/playlist?list=PLxCzCOWd7aiHMonh3G6QNKq53C6oB3Xjs'),
('res-gate-m2-3', 'stage-gate-m2', 'NPTEL Computer Organization and Architecture - IIT Madras', 'NPTEL', 'https://nptel.ac.in/courses/106106092'),

-- GATE CSE Month 3
('res-gate-m3-1', 'stage-gate-m3', 'Jenny''s Lectures C Programming Playlist', 'Playlist', 'https://www.youtube.com/playlist?list=PLdo5W4Nhv31a8UcMN9-35ghv8qyFWD9_S'),
('res-gate-m3-2', 'stage-gate-m3', 'GateSmashers Data Structures', 'Playlist', 'https://www.youtube.com/playlist?list=PLxCzCOWd7aiEed7SKADgn9619a9eT37nZ'),

-- GATE CSE Month 4
('res-gate-m4-1', 'stage-gate-m4', 'Abdul Bari Algorithms Playlist', 'Playlist', 'https://www.youtube.com/playlist?list=PLDN4rRLgldDcP5166x198_0f2T5s1p24S'),
('res-gate-m4-2', 'stage-gate-m4', 'GateSmashers Algorithms Playlist', 'Playlist', 'https://www.youtube.com/playlist?list=PLxCzCOWd7aiHcmSBeL6624eKG2rCo0uEE'),

-- GATE CSE Month 5
('res-gate-m5-1', 'stage-gate-m5', 'GateSmashers Theory of Computation', 'Playlist', 'https://www.youtube.com/playlist?list=PLxCzCOWd7aiFMxxAL1270FpKNW1hIQa0M'),
('res-gate-m5-2', 'stage-gate-m5', 'Abdul Bari Dynamic Programming Lectures', 'Video', 'https://www.youtube.com/watch?v=5CGyA4aeoeY'),

-- GATE CSE Month 6
('res-gate-m6-1', 'stage-gate-m6', 'GateSmashers Compiler Design Playlist', 'Playlist', 'https://www.youtube.com/playlist?list=PLxCzCOWd7aiEKtKSIyRJiA5o_RUFSl1rA'),
('res-gate-m6-2', 'stage-gate-m6', 'NPTEL Compiler Design - IIT Kharagpur', 'NPTEL', 'https://nptel.ac.in/courses/106105190'),

-- GATE CSE Month 7
('res-gate-m7-1', 'stage-gate-m7', 'GateSmashers Operating Systems Playlist', 'Playlist', 'https://www.youtube.com/playlist?list=PLxCzCOWd7aiGz9donHRrE9I3Mwn6XdP8p'),
('res-gate-m7-2', 'stage-gate-m7', 'Knowledge Gate Operating Systems Course', 'Playlist', 'https://www.youtube.com/playlist?list=PLmXKhU9FNesSfvj6gASuWmQd23Ul5omtD'),

-- GATE CSE Month 8
('res-gate-m8-1', 'stage-gate-m8', 'GateSmashers DBMS Playlist', 'Playlist', 'https://www.youtube.com/playlist?list=PLxCzCOWd7aiFAN6I81UbTbXGUNG3gV6OP'),
('res-gate-m8-2', 'stage-gate-m8', 'Amit Khurana Complete DBMS Lectures', 'Playlist', 'https://www.youtube.com/playlist?list=PL1AxD7g23P7esv4S8cE3Srm29qS3fNkiG'),

-- GATE CSE Month 9
('res-gate-m9-1', 'stage-gate-m9', 'GateSmashers Computer Networks Playlist', 'Playlist', 'https://www.youtube.com/playlist?list=PLxCzCOWd7aiGFBD2-2joCpWOLUrDLvVV_'),
('res-gate-m9-2', 'stage-gate-m9', 'Ravindrababu Ravula Networks Lectures', 'Playlist', 'https://www.youtube.com/playlist?list=PLZ24584gP8eWqP4h0n1yQ1G4mde5w19Y-'),

-- GATE CSE Month 10
('res-gate-m10-1', 'stage-gate-m10', 'GateSmashers General Aptitude Playlist', 'Playlist', 'https://www.youtube.com/playlist?list=PLxCzCOWd7aiGD6wXj946xGg1tL1S53s51'),
('res-gate-m10-2', 'stage-gate-m10', 'IndiaBIX Quantitative Aptitude Practice', 'Website', 'https://www.indiabix.com/aptitude/questions-and-answers/'),

-- GATE CSE Month 11
('res-gate-m11-1', 'stage-gate-m11', 'GATE Overflow PYQs Book PDF (Free)', 'Notes', 'https://gateoverflow.in/blog/15124/gate-overflow-pdf-books-for-gate-cse'),

-- GATE CSE Month 12
('res-gate-m12-1', 'stage-gate-m12', 'GateSmashers Exam Strategy Videos', 'Video', 'https://www.youtube.com/watch?v=F0O5vK0Gq24'),

-- DSA Resources
('res-dsa-1', 'stage-dsa-b1', 'Kunal Kushwaha Java + DSA BootCamp', 'Playlist', 'https://www.youtube.com/playlist?list=PL9gnSGHSqcnr_gIbBUacEl35cXk-9p1Ob'),
('res-dsa-2', 'stage-dsa-b1', 'NeetCode Roadmap & Practice Problems', 'Website', 'https://neetcode.io/roadmap'),
('res-dsa-3', 'stage-dsa-i2', 'Striver''s A2Z DSA Course (takeUforward)', 'Playlist', 'https://www.youtube.com/playlist?list=PLgUwDviBIf0oF1EA51WyAp0gpIAAKtEG7'),
('res-dsa-4', 'stage-dsa-i2', 'Love Babbar Placement DSA Series', 'Playlist', 'https://www.youtube.com/playlist?list=PLDzeHZWIZsTrytFrKBar85oENIpVnLkXS'),
('res-dsa-5', 'stage-dsa-a3', 'Aditya Verma Dynamic Programming Playlist', 'Playlist', 'https://www.youtube.com/playlist?list=PL_z_8CaSLPWekqgliFrnAVibADYnQ4nE1'),
('res-dsa-6', 'stage-dsa-a3', 'LeetCode 150 Interview Problems List', 'Website', 'https://leetcode.com/studyplan/top-interview-150/'),

-- DBMS Resources
('res-dbms-1', 'stage-dbms-b1', 'SQL Bolt - Interactive SQL Lessons', 'Website', 'https://sqlbolt.com/'),
('res-dbms-2', 'stage-dbms-i2', 'Database Normalization - Complete Tutorial', 'Video', 'https://www.youtube.com/watch?v=UrYLYV7WSHc'),
('res-dbms-3', 'stage-dbms-a3', 'CMU Database Systems Course (Andy Pavlo)', 'Playlist', 'https://www.youtube.com/playlist?list=PLSE8ODhjZxza3X25V57tS5vOAm4oJ1467'),

-- CN Resources
('res-cn-1', 'stage-cn-b1', 'Computer Networking Course - FreeCodeCamp', 'Video', 'https://www.youtube.com/watch?v=qiQR5rTSshw'),
('res-cn-2', 'stage-cn-i2', 'IP Addressing and Subnetting Guide', 'Website', 'https://www.cisco.com/c/en/us/support/docs/ip/routing-information-protocol-rip/13788-3.html'),
('res-cn-3', 'stage-cn-a3', 'Computer Networks - Kurose and Ross (Book Companion)', 'Book', 'https://jimiles.github.io/files/Computer-Networking-A-Top-Down-Approach.pdf')
ON CONFLICT (id) DO UPDATE SET
  title = EXCLUDED.title,
  resource_type = EXCLUDED.resource_type,
  url = EXCLUDED.url;
