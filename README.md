## 100 Days of Code + LeetCode: Lộ trình nghiên cứu và luyện tập

### 1) Giải thích chi tiết “100 Days of Code Challenge”

- **Mục tiêu**
  - **Kỷ luật 1–2 giờ/ngày trong 100 ngày** để hình thành thói quen học tập bền vững.
  - **Tăng tốc kỹ năng coding & giải thuật** qua lặp lại, phản hồi nhanh, và đa dạng bài.
  - **Xây portfolio**: commit, blog, và mini‑project.
- **Lợi ích**
  - **Kỹ năng**: tăng tốc độ đọc đề, thiết kế giải pháp, phân tích độ phức tạp.
  - **Thói quen**: “small wins” mỗi ngày, tránh quên kiến thức.
  - **Portfolio/career**: chuỗi commit, blog phân tích, mini‑project dễ trình bày với nhà tuyển dụng.
- **Khung 4 giai đoạn (100 ngày)**
  - **Ngày 1–30: Nền tảng** — Array, String, Linked List, Stack/Queue, Hash, Two Pointers, Sliding Window.
  - **Ngày 31–60: Trung cấp** — Tree, BST, Graph cơ bản (BFS/DFS), Heap/PQ, Greedy.
  - **Ngày 61–90: Nâng cao** — DP (1D/2D/Tree), Backtracking, Concurrency foundations.
  - **Ngày 91–100: Ôn tập & Mini‑project** — tích hợp nhiều chủ đề, mô phỏng phỏng vấn, thiết kế hệ thống (level entry).
- **Track tiến độ**
  - **GitHub**: 1+ commit/ngày (log/solutions/notes). Dán badge “streak”.
  - **#100DaysOfCode**: post ngắn mỗi ngày (tóm tắt bài đã làm, link gist).
  - **Blog/journal**: 100–200 từ/ngày: đề, ý tưởng, complexity, lỗi học được.
- **Tips duy trì động lực**
  - **Scope nhỏ, tăng dần**: 2–3 bài dễ/ngày tuần 1–2; tăng bài trung bình tuần 3–6.
  - **Không để miss 2 ngày liên tiếp**; nếu trễ, dùng “buffer day” ở cuối tuần để bắt kịp.
  - **Đổi platform** khi chán, giữ core là LeetCode.
  - **Flashcards** cho patterns/edge cases.
  - **Retrospective mỗi Chủ nhật**: điều chỉnh khối lượng/độ khó.

### 2) Danh sách đầy đủ nhóm chủ đề LeetCode (mô tả + mức khó tham chiếu)

- **Array & String**: duyệt, hai con trỏ, sắp xếp, prefix/suffix; khó: trung bình khi tối ưu.
- **Linked List**: reverse, cycle, merge, K‑group; khó: dễ→trung bình.
- **Stack & Queue**: monotonic stack, BFS queue; khó: dễ→trung bình.
- **Hash Table**: đếm tần suất, map/set; khó: dễ→trung bình.
- **Two Pointers & Sliding Window**: subarray/substring tối ưu; khó: trung bình.
- **Binary Tree & BST**: traversal, LCA, validate BST; khó: trung bình→khó.
- **Graph (BFS, DFS, Dijkstra, Topo Sort)**: duyệt, shortest path, DAG topo; khó: trung bình→khó.  
  Tham khảo khái niệm: Dijkstra, topo sort trên đồ thị có hướng.
- **Dynamic Programming (1D, 2D, Tree DP)**: knapsack, subsequence, grid, DP on trees; khó: khó.
- **Backtracking**: permutations/combinations/subsets, N‑Queens; khó: trung bình→khó.
- **Heap & Priority Queue**: k‑largest, merge k lists; khó: trung bình.
- **Greedy**: interval scheduling/merge, min jumps; khó: trung bình→khó.
- **Design Patterns (LRU Cache, Rate Limiter, FileSystem)**: thiết kế cấu trúc dữ liệu/điều tiết; khó: khó.
- **Concurrency (multithreading, thread‑safe design)**: lock, atomicity, order; khó: khó.
- **Math & Number Theory (gcd, prime, modulo)**: sieve, mod pow; khó: trung bình.
- **Bit Manipulation**: mask, xor tricks; khó: trung bình.
- **Union‑Find (Disjoint Set)**: components, Kruskal; khó: trung bình.
- **Segment Tree & Fenwick Tree**: range query/update; khó: khó.
- **Geometry (points, lines, polygons)**: orientation, sweep line; khó: khó.
- **Game Theory & Misc.**: Grundy, minimax cơ bản; khó: khó.

### 3) Lộ trình chi tiết theo tuần và theo dõi tiến độ (beginner, ngôn ngữ TS/JS + Java)

- **Ước lượng thời gian**: 1.5–2.5h/ngày (10–17.5h/tuần).
- **Sản lượng**: 14–21 bài/tuần (2–3 bài/ngày; Chủ nhật dành 50% thời gian review/catch‑up).
- **Phân chia độ khó**: tuần đầu chủ yếu Dễ; từ tuần 3 trở đi tăng tỉ lệ Trung bình; từ tuần 7–10 thêm Khó (chọn lọc).

#### Giai đoạn 1 — Ngày 1–30: Nền tảng

- Tuần 1 (Ngày 1–7): 10–14 bài Array/String Dễ; 4–6 bài Two Pointers cơ bản.
- Tuần 2 (8–14): 7–10 bài Linked List Dễ; 3–5 bài Stack/Queue Dễ.
- Tuần 3 (15–21): 7–10 bài Hash Table Dễ→TB; 5–7 bài Sliding Window (fixed/variable).
- Tuần 4 (22–28): 8–10 bài Binary Tree traversal/BST cơ bản; 4–6 bài Two Pointers/Window ôn tập.
- Ngày 29–30: Review + 2–4 bài “mixed fundamentals”.

#### Giai đoạn 2 — Ngày 31–60: Trung cấp

- Tuần 5 (31–37): 8–10 bài Tree/BST TB (LCA, serialize); 4–6 bài Graph BFS/DFS cơ bản.
- Tuần 6 (38–44): 6–8 bài Graph (islands, shortest path unweighted); 6–8 bài Heap/PQ, Greedy cơ bản.
- Tuần 7 (45–51): 10–12 bài DP 1D (climb stairs variants, coin change, LIS); 2–4 bài Backtracking dễ.
- Tuần 8 (52–58): 8–10 bài DP 2D (grid, edit distance cơ bản); 4–6 bài Backtracking (combination sum, subsets).
- Ngày 59–60: Review + 2–4 bài chọn lọc TB/Khó.

#### Giai đoạn 3 — Ngày 61–90: Nâng cao

- Tuần 9 (61–67): 10–12 bài DP TB/Khó (knapsack, partitions); 2–4 bài Tree DP.
- Tuần 10 (68–74): 6–8 bài Backtracking nâng cao (constraints, pruning); 6–8 bài Greedy nâng cao/Intervals.
- Tuần 11 (75–81): 6–8 bài Concurrency cơ bản (Java `synchronized`, `ReentrantLock`, wait/notify, thread‑safe DS); 6–8 bài Design (LRU, Rate Limiter).
- Tuần 12 (82–88): 6–8 bài Math/Bit/Union‑Find; 6–8 bài Segment/Fenwick (intro, point/range ops).
- Ngày 89–90: Review tổng + 2–3 bài Khó đa chủ đề.

#### Giai đoạn 4 — Ngày 91–100: Ôn tập & Mini‑project

- Ngày 91–95: Mock interview sets (Array/Graph/DP/Design), recap note + flashcards.
- Ngày 96–100: Mini‑project:
  - Chọn 1 trong 3:
    - **LRU + Rate Limiter** (TS & Java song ngữ).
    - **Pathfinding visualizer** (BFS/DFS/Dijkstra).
    - **Small system design**: URL shortener (in‑memory) + rate limit + concurrency notes.
  - Viết README, benchmark nhỏ, và blog tổng kết.

### Bảng tóm tắt số lượng bài/tuần (linh hoạt 14–21 bài)

| Tuần | Chủ đề chính                 |  Dễ |  TB | Khó | Tổng (min–max) |
| ---- | ---------------------------- | --: | --: | --: | -------------: |
| 1    | Array/String, Two Pointers   |  10 |   4 |   0 |          14–18 |
| 2    | Linked List, Stack/Queue     |  10 |   4 |   0 |          14–18 |
| 3    | Hash, Sliding Window         |   8 |   6 |   0 |          14–20 |
| 4    | Binary Tree/BST cơ bản       |   6 |   8 |   0 |          14–18 |
| 5    | Tree TB, Graph BFS/DFS       |   4 |  10 |   0 |          14–18 |
| 6    | Graph, Heap/PQ, Greedy       |   3 |  12 |   0 |          15–20 |
| 7    | DP 1D, Backtracking dễ       |   2 |  12 |   0 |          14–18 |
| 8    | DP 2D, Backtracking          |   1 |  13 |   0 |          14–18 |
| 9    | DP nâng cao, Tree DP         |   0 |  12 |   2 |          14–18 |
| 10   | Backtracking/Greedy nâng cao |   0 |  10 |   4 |          14–18 |
| 11   | Concurrency, Design          |   0 |  10 |   4 |          14–18 |
| 12   | Math/Bit/UF, Segment/Fenwick |   0 |  12 |   2 |          14–18 |
| 13   | Ôn tập (mock sets)           |   - |   - |   - |          10–14 |
| 14   | Mini‑project                 |   - |   - |   - |      1 project |

### Bảng chi tiết từng ngày làm bài

| Ngày | Tiêu đề bài                                               | Mức độ     | Chủ đề                | Tuần | Giai đoạn | Ngôn ngữ    |
| ---- | --------------------------------------------------------- | ---------- | --------------------- | ---- | --------- | ----------- |
| 1    | Two Sum                                                   | Dễ         | Array & String        | 1    | Nền tảng  | TS/JS, Java |
| 2    | Valid Parentheses                                         | Dễ         | Stack & Queue         | 1    | Nền tảng  | TS/JS, Java |
| 3    | Best Time to Buy and Sell Stock                           | Dễ         | Array & String        | 1    | Nền tảng  | TS/JS, Java |
| 4    | Valid Palindrome                                          | Dễ         | Two Pointers          | 1    | Nền tảng  | TS/JS, Java |
| 5    | Contains Duplicate                                        | Dễ         | Hash Table            | 1    | Nền tảng  | TS/JS, Java |
| 6    | Maximum Subarray                                          | Trung bình | Array & String        | 1    | Nền tảng  | TS/JS, Java |
| 7    | Move Zeroes                                               | Dễ         | Two Pointers          | 1    | Nền tảng  | TS/JS, Java |
| 8    | Reverse Linked List                                       | Dễ         | Linked List           | 2    | Nền tảng  | TS/JS, Java |
| 9    | Merge Two Sorted Lists                                    | Dễ         | Linked List           | 2    | Nền tảng  | TS/JS, Java |
| 10   | Linked List Cycle                                         | Dễ         | Linked List           | 2    | Nền tảng  | TS/JS, Java |
| 11   | Min Stack                                                 | Dễ         | Stack & Queue         | 2    | Nền tảng  | TS/JS, Java |
| 12   | Valid Anagram                                             | Dễ         | Hash Table            | 2    | Nền tảng  | TS/JS, Java |
| 13   | Group Anagrams                                            | Trung bình | Hash Table            | 2    | Nền tảng  | TS/JS, Java |
| 14   | Top K Frequent Elements                                   | Trung bình | Hash Table            | 2    | Nền tảng  | TS/JS, Java |
| 15   | Product of Array Except Self                              | Trung bình | Array & String        | 3    | Nền tảng  | TS/JS, Java |
| 16   | Valid Sudoku                                              | Trung bình | Hash Table            | 3    | Nền tảng  | TS/JS, Java |
| 17   | Encode and Decode Strings                                 | Trung bình | Array & String        | 3    | Nền tảng  | TS/JS, Java |
| 18   | Longest Consecutive Sequence                              | Trung bình | Hash Table            | 3    | Nền tảng  | TS/JS, Java |
| 19   | Longest Substring Without Repeating Characters            | Trung bình | Sliding Window        | 3    | Nền tảng  | TS/JS, Java |
| 20   | Longest Repeating Character Replacement                   | Trung bình | Sliding Window        | 3    | Nền tảng  | TS/JS, Java |
| 21   | Permutation in String                                     | Trung bình | Sliding Window        | 3    | Nền tảng  | TS/JS, Java |
| 22   | Maximum Depth of Binary Tree                              | Dễ         | Binary Tree           | 4    | Nền tảng  | TS/JS, Java |
| 23   | Same Tree                                                 | Dễ         | Binary Tree           | 4    | Nền tảng  | TS/JS, Java |
| 24   | Invert Binary Tree                                        | Dễ         | Binary Tree           | 4    | Nền tảng  | TS/JS, Java |
| 25   | Binary Tree Level Order Traversal                         | Trung bình | Binary Tree           | 4    | Nền tảng  | TS/JS, Java |
| 26   | Validate Binary Search Tree                               | Trung bình | Binary Tree           | 4    | Nền tảng  | TS/JS, Java |
| 27   | Kth Smallest Element in a BST                             | Trung bình | Binary Tree           | 4    | Nền tảng  | TS/JS, Java |
| 28   | Construct Binary Tree from Preorder and Inorder Traversal | Trung bình | Binary Tree           | 4    | Nền tảng  | TS/JS, Java |
| 29   | Binary Tree Maximum Path Sum                              | Khó        | Binary Tree           | 4    | Nền tảng  | TS/JS, Java |
| 30   | Serialize and Deserialize Binary Tree                     | Khó        | Binary Tree           | 4    | Nền tảng  | TS/JS, Java |
| 31   | Lowest Common Ancestor of a Binary Tree                   | Trung bình | Binary Tree           | 5    | Trung cấp | TS/JS, Java |
| 32   | Binary Tree Right Side View                               | Trung bình | Binary Tree           | 5    | Trung cấp | TS/JS, Java |
| 33   | Count Good Nodes in Binary Tree                           | Trung bình | Binary Tree           | 5    | Trung cấp | TS/JS, Java |
| 34   | Validate Binary Search Tree                               | Trung bình | Binary Tree           | 5    | Trung cấp | TS/JS, Java |
| 35   | Kth Smallest Element in a BST                             | Trung bình | Binary Tree           | 5    | Trung cấp | TS/JS, Java |
| 36   | Construct Binary Tree from Preorder and Inorder Traversal | Trung bình | Binary Tree           | 5    | Trung cấp | TS/JS, Java |
| 37   | Binary Tree Maximum Path Sum                              | Khó        | Binary Tree           | 5    | Trung cấp | TS/JS, Java |
| 38   | Number of Islands                                         | Trung bình | Graph                 | 6    | Trung cấp | TS/JS, Java |
| 39   | Clone Graph                                               | Trung bình | Graph                 | 6    | Trung cấp | TS/JS, Java |
| 40   | Max Area of Island                                        | Trung bình | Graph                 | 6    | Trung cấp | TS/JS, Java |
| 41   | Pacific Atlantic Water Flow                               | Trung bình | Graph                 | 6    | Trung cấp | TS/JS, Java |
| 42   | Surrounded Regions                                        | Trung bình | Graph                 | 6    | Trung cấp | TS/JS, Java |
| 43   | Rotting Oranges                                           | Trung bình | Graph                 | 6    | Trung cấp | TS/JS, Java |
| 44   | Walls and Gates                                           | Trung bình | Graph                 | 6    | Trung cấp | TS/JS, Java |
| 45   | Course Schedule                                           | Trung bình | Graph                 | 6    | Trung cấp | TS/JS, Java |
| 46   | Course Schedule II                                        | Trung bình | Graph                 | 6    | Trung cấp | TS/JS, Java |
| 47   | Redundant Connection                                      | Trung bình | Graph                 | 6    | Trung cấp | TS/JS, Java |
| 48   | Number of Connected Components in an Undirected Graph     | Trung bình | Graph                 | 6    | Trung cấp | TS/JS, Java |
| 49   | Graph Valid Tree                                          | Trung bình | Graph                 | 6    | Trung cấp | TS/JS, Java |
| 50   | Word Ladder                                               | Khó        | Graph                 | 6    | Trung cấp | TS/JS, Java |
| 51   | Kth Largest Element in an Array                           | Trung bình | Heap & Priority Queue | 7    | Trung cấp | TS/JS, Java |
| 52   | Last Stone Weight                                         | Dễ         | Heap & Priority Queue | 7    | Trung cấp | TS/JS, Java |
| 53   | K Closest Points to Origin                                | Trung bình | Heap & Priority Queue | 7    | Trung cấp | TS/JS, Java |
| 54   | Kth Largest Element in a Stream                           | Trung bình | Heap & Priority Queue | 7    | Trung cấp | TS/JS, Java |
| 55   | Find K Pairs with Smallest Sums                           | Trung bình | Heap & Priority Queue | 7    | Trung cấp | TS/JS, Java |
| 56   | Merge k Sorted Lists                                      | Khó        | Heap & Priority Queue | 7    | Trung cấp | TS/JS, Java |
| 57   | Find Median from Data Stream                              | Khó        | Heap & Priority Queue | 7    | Trung cấp | TS/JS, Java |
| 58   | Largest Number                                            | Trung bình | Greedy                | 7    | Trung cấp | TS/JS, Java |
| 59   | Gas Station                                               | Trung bình | Greedy                | 7    | Trung cấp | TS/JS, Java |
| 60   | Hand of Straights                                         | Trung bình | Greedy                | 7    | Trung cấp | TS/JS, Java |
| 61   | Merge Triplets to Form Target Triplet                     | Trung bình | Greedy                | 7    | Trung cấp | TS/JS, Java |
| 62   | Partition Labels                                          | Trung bình | Greedy                | 7    | Trung cấp | TS/JS, Java |
| 63   | Valid Parenthesis String                                  | Trung bình | Greedy                | 7    | Trung cấp | TS/JS, Java |
| 64   | Climbing Stairs                                           | Dễ         | Dynamic Programming   | 8    | Trung cấp | TS/JS, Java |
| 65   | Min Cost Climbing Stairs                                  | Dễ         | Dynamic Programming   | 8    | Trung cấp | TS/JS, Java |
| 66   | House Robber                                              | Trung bình | Dynamic Programming   | 8    | Trung cấp | TS/JS, Java |
| 67   | House Robber II                                           | Trung bình | Dynamic Programming   | 8    | Trung cấp | TS/JS, Java |
| 68   | Longest Palindromic Substring                             | Trung bình | Dynamic Programming   | 8    | Trung cấp | TS/JS, Java |
| 69   | Palindromic Substrings                                    | Trung bình | Dynamic Programming   | 8    | Trung cấp | TS/JS, Java |
| 70   | Decode Ways                                               | Trung bình | Dynamic Programming   | 8    | Trung cấp | TS/JS, Java |
| 71   | Coin Change                                               | Trung bình | Dynamic Programming   | 8    | Trung cấp | TS/JS, Java |
| 72   | Maximum Product Subarray                                  | Trung bình | Dynamic Programming   | 8    | Trung cấp | TS/JS, Java |
| 73   | Word Break                                                | Trung bình | Dynamic Programming   | 8    | Trung cấp | TS/JS, Java |
| 74   | Longest Increasing Subsequence                            | Trung bình | Dynamic Programming   | 8    | Trung cấp | TS/JS, Java |
| 75   | Unique Paths                                              | Trung bình | Dynamic Programming   | 8    | Trung cấp | TS/JS, Java |
| 76   | Longest Common Subsequence                                | Trung bình | Dynamic Programming   | 8    | Trung cấp | TS/JS, Java |
| 77   | Best Time to Buy and Sell Stock with Cooldown             | Trung bình | Dynamic Programming   | 8    | Trung cấp | TS/JS, Java |
| 78   | Coin Change II                                            | Trung bình | Dynamic Programming   | 8    | Trung cấp | TS/JS, Java |
| 79   | Target Sum                                                | Trung bình | Dynamic Programming   | 8    | Trung cấp | TS/JS, Java |
| 80   | Interleaving String                                       | Trung bình | Dynamic Programming   | 8    | Trung cấp | TS/JS, Java |
| 81   | Unique Paths II                                           | Trung bình | Dynamic Programming   | 9    | Nâng cao  | TS/JS, Java |
| 82   | Minimum Path Sum                                          | Trung bình | Dynamic Programming   | 9    | Nâng cao  | TS/JS, Java |
| 83   | Dungeon Game                                              | Khó        | Dynamic Programming   | 9    | Nâng cao  | TS/JS, Java |
| 84   | Cherry Pickup                                             | Khó        | Dynamic Programming   | 9    | Nâng cao  | TS/JS, Java |
| 85   | Minimum Falling Path Sum                                  | Trung bình | Dynamic Programming   | 9    | Nâng cao  | TS/JS, Java |
| 86   | Triangle                                                  | Trung bình | Dynamic Programming   | 9    | Nâng cao  | TS/JS, Java |
| 87   | Maximal Square                                            | Trung bình | Dynamic Programming   | 9    | Nâng cao  | TS/JS, Java |
| 88   | Count Square Submatrices with All Ones                    | Trung bình | Dynamic Programming   | 9    | Nâng cao  | TS/JS, Java |
| 89   | Range Sum Query 2D - Immutable                            | Trung bình | Dynamic Programming   | 9    | Nâng cao  | TS/JS, Java |
| 90   | Range Sum Query 2D - Mutable                              | Khó        | Dynamic Programming   | 9    | Nâng cao  | TS/JS, Java |
| 91   | Binary Tree Maximum Path Sum                              | Khó        | Tree DP               | 9    | Nâng cao  | TS/JS, Java |
| 92   | Diameter of Binary Tree                                   | Dễ         | Tree DP               | 9    | Nâng cao  | TS/JS, Java |
| 93   | Binary Tree Cameras                                       | Khó        | Tree DP               | 9    | Nâng cao  | TS/JS, Java |
| 94   | House Robber III                                          | Trung bình | Tree DP               | 9    | Nâng cao  | TS/JS, Java |
| 95   | Distribute Coins in Binary Tree                           | Trung bình | Tree DP               | 9    | Nâng cao  | TS/JS, Java |
| 96   | Sum of Distances in Tree                                  | Khó        | Tree DP               | 9    | Nâng cao  | TS/JS, Java |
| 97   | Longest Increasing Path in a Matrix                       | Khó        | Dynamic Programming   | 9    | Nâng cao  | TS/JS, Java |
| 98   | Palindrome Partitioning                                   | Trung bình | Backtracking          | 10   | Nâng cao  | TS/JS, Java |
| 99   | Combination Sum                                           | Trung bình | Backtracking          | 10   | Nâng cao  | TS/JS, Java |
| 100  | Permutations                                              | Trung bình | Backtracking          | 10   | Nâng cao  | TS/JS, Java |

Gợi ý nhịp ngày (mẫu):

- Thứ 2–6: 2–3 bài/ngày (tăng/giảm theo tuần).
- Thứ 7: 1–2 bài chọn lọc + blog/notes.
- Chủ nhật: Review, flashcards, catch‑up.

#### 📈 Thống kê theo chủ đề

##### Array & String (7 bài)

- Two Sum (Dễ)
- Best Time to Buy and Sell Stock (Dễ)
- Maximum Subarray (Trung bình)
- Product of Array Except Self (Trung bình)
- Encode and Decode Strings (Trung bình)

##### Stack & Queue (2 bài)

- Valid Parentheses (Dễ)
- Min Stack (Dễ)

##### Two Pointers (2 bài)

- Valid Palindrome (Dễ)
- Move Zeroes (Dễ)

##### Hash Table (6 bài)

- Contains Duplicate (Dễ)
- Valid Anagram (Dễ)
- Group Anagrams (Trung bình)
- Top K Frequent Elements (Trung bình)
- Valid Sudoku (Trung bình)
- Longest Consecutive Sequence (Trung bình)

##### Sliding Window (3 bài)

- Longest Substring Without Repeating Characters (Trung bình)
- Longest Repeating Character Replacement (Trung bình)
- Permutation in String (Trung bình)

##### Linked List (3 bài)

- Reverse Linked List (Dễ)
- Merge Two Sorted Lists (Dễ)
- Linked List Cycle (Dễ)

##### Binary Tree (15 bài)

- Maximum Depth of Binary Tree (Dễ)
- Same Tree (Dễ)
- Invert Binary Tree (Dễ)
- Binary Tree Level Order Traversal (Trung bình)
- Validate Binary Search Tree (Trung bình)
- Kth Smallest Element in a BST (Trung bình)
- Construct Binary Tree from Preorder and Inorder Traversal (Trung bình)
- Binary Tree Maximum Path Sum (Khó)
- Serialize and Deserialize Binary Tree (Khó)
- Lowest Common Ancestor of a Binary Tree (Trung bình)
- Binary Tree Right Side View (Trung bình)
- Count Good Nodes in Binary Tree (Trung bình)

##### Graph (12 bài)

- Number of Islands (Trung bình)
- Clone Graph (Trung bình)
- Max Area of Island (Trung bình)
- Pacific Atlantic Water Flow (Trung bình)
- Surrounded Regions (Trung bình)
- Rotting Oranges (Trung bình)
- Walls and Gates (Trung bình)
- Course Schedule (Trung bình)
- Course Schedule II (Trung bình)
- Redundant Connection (Trung bình)
- Number of Connected Components in an Undirected Graph (Trung bình)
- Graph Valid Tree (Trung bình)
- Word Ladder (Khó)

##### Heap & Priority Queue (7 bài)

- Kth Largest Element in an Array (Trung bình)
- Last Stone Weight (Dễ)
- K Closest Points to Origin (Trung bình)
- Kth Largest Element in a Stream (Trung bình)
- Find K Pairs with Smallest Sums (Trung bình)
- Merge k Sorted Lists (Khó)
- Find Median from Data Stream (Khó)

##### Greedy (6 bài)

- Largest Number (Trung bình)
- Gas Station (Trung bình)
- Hand of Straights (Trung bình)
- Merge Triplets to Form Target Triplet (Trung bình)
- Partition Labels (Trung bình)
- Valid Parenthesis String (Trung bình)

##### Dynamic Programming (23 bài)

- Climbing Stairs (Dễ)
- Min Cost Climbing Stairs (Dễ)
- House Robber (Trung bình)
- House Robber II (Trung bình)
- Longest Palindromic Substring (Trung bình)
- Palindromic Substrings (Trung bình)
- Decode Ways (Trung bình)
- Coin Change (Trung bình)
- Maximum Product Subarray (Trung bình)
- Word Break (Trung bình)
- Longest Increasing Subsequence (Trung bình)
- Unique Paths (Trung bình)
- Longest Common Subsequence (Trung bình)
- Best Time to Buy and Sell Stock with Cooldown (Trung bình)
- Coin Change II (Trung bình)
- Target Sum (Trung bình)
- Interleaving String (Trung bình)
- Unique Paths II (Trung bình)
- Minimum Path Sum (Trung bình)
- Dungeon Game (Khó)
- Cherry Pickup (Khó)
- Minimum Falling Path Sum (Trung bình)
- Triangle (Trung bình)
- Maximal Square (Trung bình)
- Count Square Submatrices with All Ones (Trung bình)
- Range Sum Query 2D - Immutable (Trung bình)
- Range Sum Query 2D - Mutable (Khó)
- Longest Increasing Path in a Matrix (Khó)

##### Tree DP (6 bài)

- Binary Tree Maximum Path Sum (Khó)
- Diameter of Binary Tree (Dễ)
- Binary Tree Cameras (Khó)
- House Robber III (Trung bình)
- Distribute Coins in Binary Tree (Trung bình)
- Sum of Distances in Tree (Khó)

##### Backtracking (3 bài)

- Palindrome Partitioning (Trung bình)
- Combination Sum (Trung bình)
- Permutations (Trung bình)

#### 📊 Thống kê theo độ khó

- **Dễ**: 23 bài
- **Trung bình**: 65 bài
- **Khó**: 12 bài

#### 🎯 Hướng dẫn sử dụng

1. **Cập nhật trạng thái**: Đánh dấu ✓ vào cột "Check" khi hoàn thành bài
2. **Ghi chú**: Điền thời gian và ghi chú vào các cột tương ứng
3. **Commit**: Ghi mô tả commit khi push code lên repository
4. **Theo dõi tiến độ**: Sử dụng file này để theo dõi tiến độ học tập

#### 📝 Ghi chú

- File này được tạo tự động từ danh sách bài LeetCode
- Có thể tùy chỉnh thêm các cột khác theo nhu cầu
- Khuyến nghị commit thường xuyên để theo dõi tiến độ

### 4) Nguồn tham khảo & repo/blog gợi ý (đa nền tảng)

- **Luyện tập & danh sách curated**
  - LeetCode Study Plans: `https://leetcode.com/study-plan/` và LeetCode 75 [`https://leetcode.com/studyplan/leetcode-75/`]
  - NeetCode roadmap & solutions: [`https://neetcode.io/`], GitHub: [`https://github.com/neetcode-gh/leetcode`]
  - Sean Prashad LeetCode Patterns: [`https://seanprashad.com/leetcode-patterns/`], GitHub: [`https://github.com/seanprashad/leetcode-patterns`]
  - Tech Interview Handbook (patterns, tips): [`https://www.techinterviewhandbook.org/`], GitHub: [`https://github.com/yangshun/tech-interview-handbook`]
  - Blind 75 (nhiều biến thể, xem NeetCode repo ở trên)
  - CSES Problem Set (toán/DSA sạch, có editorials): [`https://cses.fi/problemset/`]
  - USACO Guide (DSA theo lộ trình): [`https://usaco.guide/`]
- **Hình dung thuật toán**
  - Algorithm Visualizer: [`https://github.com/algorithm-visualizer/algorithm-visualizer`]
  - VisuAlgo: [`https://visualgo.net/`]
- **Kiến thức nền & bài viết chuyên sâu**
  - CP‑Algorithms: [`https://cp-algorithms.com/`]
  - MIT OCW 6.006/6.046 (Algorithms): [`https://ocw.mit.edu/`]
  - MDN Asynchronous JS (Promise, async/await): [`https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Asynchronous`]
  - Oracle Java Concurrency Tutorial: [`https://docs.oracle.com/javase/tutorial/essential/concurrency/`]
- **Nền tảng bổ sung để “đa môi trường”**
  - Codeforces: [`https://codeforces.com/`]
  - AtCoder: [`https://atcoder.jp/`]
  - CodeSignal: [`https://codesignal.com/`]
  - HackerRank: [`https://www.hackerrank.com/`]
  - Kattis: [`https://open.kattis.com/`]
  - InterviewBit: [`https://www.interviewbit.com/`]
  - GeeksforGeeks (editorials, patterns): [`https://www.geeksforgeeks.org/`]
- **Playlist/series tham khảo**
  - NeetCode YouTube: [`https://www.youtube.com/@NeetCode`]
  - ThePrimeagen LeetCode/DSA: [`https://www.youtube.com/@ThePrimeagen`]

Chú giải trích dẫn:

- Thông tin về study plan LeetCode 75: trang chính thức LeetCode 75 [`https://leetcode.com/studyplan/leetcode-75/`].
- Tập hợp patterns LeetCode: Sean Prashad [`https://seanprashad.com/leetcode-patterns/`].
- Tài liệu concurrency Java chính thống: Oracle Tutorial [`https://docs.oracle.com/javase/tutorial/essential/concurrency/`].
- Tài liệu async JS: MDN [`https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Asynchronous`].
- Visual hóa thuật toán: Algorithm Visualizer [`https://github.com/algorithm-visualizer/algorithm-visualizer`], VisuAlgo [`https://visualgo.net/`].
- Tài liệu thuật toán chuyên sâu: CP‑Algorithms [`https://cp-algorithms.com/`], Tech Interview Handbook [`https://www.techinterviewhandbook.org/`].

### Gợi ý triển khai thực tế (TS/JS và Java)

- **Template repo**: mỗi chủ đề 1 thư mục, gồm `readme.md` (ý tưởng + complexity), `solution.ts` và `Solution.java`, kèm test cơ bản.
- **Chấm dứt “tái phát minh”**: dùng patterns note (từ Sean Prashad/NeetCode) để map đề → kỹ thuật.
- **Concurrency (Java)**: thực nghiệm với `ExecutorService`, `ReentrantLock`, `Semaphore`, `ConcurrentHashMap`; so sánh với async JS (`Promise.all`, `AbortController`).

### Cách catch‑up khi trễ

- Dùng Chủ nhật làm “buffer”: nếu thiếu 3–4 bài, chia đều vào 2 ngày kế tiếp.
- Nếu backlog > 8 bài, hạ độ khó tạm thời (ưu tiên ôn pattern) và tăng dần lại sau 1 tuần.

- **Ước tính tổng thời gian**: 100–250 giờ (1–2.5 giờ/ngày), tùy tốc độ.
- **Đề xuất cho beginner**: bắt đầu 1.5 giờ/ngày (≈150 giờ), tuần 1–2 giữ 14–16 bài; từ tuần 3–6: 16–18 bài; tuần 7–12: 16–20 bài.

Tóm nhanh

- Bạn ở mức beginner, dùng TS/JS + Java: lộ trình trên tối ưu để vừa nắm chắc nền tảng vừa mở rộng đến DP/Concurrency.
- Theo dõi bằng GitHub + blog ngắn + #100DaysOfCode; mỗi tuần review/catch‑up.
- Dùng các curated lists (NeetCode, Sean Prashad) và tài liệu chính thống (LeetCode plan, MDN, Oracle).
- Kết thúc bằng mini‑project có README và bài blog tổng kết — bổ sung mạnh cho portfolio.

I've completed the research-backed 100‑day plan with week-by-week targets, summary table, tracking/tips, and links.
