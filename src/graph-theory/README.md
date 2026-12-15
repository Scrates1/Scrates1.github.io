---
title: "图论入门全 80 讲板书精讲系列：从七桥问题到平面图、着色与图同态"
shortTitle: "总览"
index: true
article: false
category:
  - 图论
---

本系列整理自昆士兰大学 Sarada Herke 博士公开课《Graph Theory（图论入门）》全 80 讲（B 站合集 [BV1zSAEzkEqH](https://www.bilibili.com/video/BV1zSAEzkEqH)，对应正课 `P02–P81`，总长约 13 小时）。

全系列从 80 讲的板书与幻灯片中精选了 217 张截图，整理成 **10 篇专题精讲**，另有第一篇的入门伴读和一本中英术语、定理与反例速查手册。

---

## 怎样读这门课

第一次学图论，可以先读[第 01 篇](./01-graph-foundations-and-matrices.md)的前五节。读到握手定理时，打开[伴读《握一次手，为什么记了两笔？》](./01-handshaking.md)，跟着四个人的五次握手填出两张矩阵，再回到正文看证明。

- **先看图再推演**：遇到定理证明时，建议先看命题与紧随其后的终态板书截图，合上正文独立推演一遍，再对照分步证明。
- **手算跟算表**：第 03 篇的 Dijkstra 列式追踪表、第 06 篇的 Prüfer 序列双向编解码表、第 10 篇的 6 盘 RAID 异或恢复链与置换矩阵乘法均可遮住结果列自行手算核对。
- **考前与跨篇速查**：第 01、02、05 篇完整收录了原课习题集（按“问题 → 证明/反例”编排）；八组高频易混概念、全课中英符号与 25 大核心定理证明锚点集中见 [99｜术语、定理与反例速查](99-glossary-and-theorems.md)。

---

## 知识脉络与阅读路线图

![知识脉络与阅读路线图](./assets/00-series-roadmap.svg#light)

![知识脉络与阅读路线图](./assets/00-series-roadmap.dark.svg#dark)

- **零基础系统顺读**：按 `01 → 02 → 03 → 04 → 05 → 06 → 07 → 08 → 09 → 10` 顺序推进，前后证明引理严丝合缝（例如第 02 篇的“$\delta(G)\ge 2$ 必含圈”直接支撑第 04 篇 Veblen 圈分解归纳步与第 06 篇树的性质）。
- **算法与图遍历专题**：`01 → 03（二分图奇圈定理 + Dijkstra）→ 04（欧拉图）→ 06（生成树与 Prüfer 编码）`。
- **结构图论与拓扑着色专题**：`02 → 05（Petersen 图）→ 08（割点与块）→ 09（平面图子式与着色）→ 10（自同构群与图同态）`。

---

## 十篇专题、入门伴读与速查手册

| 篇目 | 覆盖分P（讲次） | 核心问题 | 学完应掌握的核心定理与方法 |
| :--- | :--- | :--- | :--- |
| [01｜图的起源、基本定义与矩阵表示](01-graph-foundations-and-matrices.md) | `P02–P10`<br>（第 01–08b 讲） | 现实网络如何抽象为集合对 $G=(V,E)$ 与代数矩阵？ | 简单图定义、常见图族（$K_n, K_{m,n}, P_n, C_n$）、邻域与正则图、**握手定理与奇度点偶数性**、邻接矩阵与关联矩阵、双计数法 |
| [01 伴读｜握一次手，为什么记了两笔？](./01-handshaking.md) | 第 01 篇第六至八节 | 度数和是偶数，就一定能画成简单图吗？ | [从一次握手开始](./01-handshaking.md) · [动手填矩阵](./01-handshaking.md#四、邻接矩阵是什么) · [三道自测](./01-handshaking.md#七、先检验一下自己有没有理解) |
| [02｜图的同构、子图结构与正则图构造](02-isomorphism-subgraphs-and-cubic-graphs.md) | `P11–P20`<br>（第 09–15 讲） | 画法不同的两个图何时本质相同？局部结构如何制约圈的存在？ | 同构双射与结构不变量判别、Petersen 图两种画法同构、**生成子图 vs 诱导子图**、**$\delta(G)\ge 2$ 必含圈（极长路法）**、偶数阶 3-正则图归纳构造 |
| [03｜途径与路、二分图奇圈定理及 Dijkstra 最短路](03-walks-bipartite-and-dijkstra.md) | `P21–P27`<br>（第 16–22 讲） | 如何严格定义可达与距离？二分图的本质结构特征是什么？ | `Walk / Trail / Path` 体系与消圈引理、距离与连通分支、**二分图 $\iff$ 无奇圈（距离奇偶分层证明）**、带权图 **Dijkstra 算法与列式手算追踪表** |
| [04｜欧拉迹、欧拉回路与图的圈分解](04-eulerian-trails-and-decompositions.md) | `P28–P31`<br>（第 23–26 讲） | 何时能一笔画遍历所有边？何时能把边集拆成不相交的圈？ | **Euler-Hierholzer 欧拉回路全偶度充要定理**、**欧拉迹 $0/2$ 奇度点充要定理（虚拟顶点归约）**、图分解与 **Veblen 圈分解定理** |
| [05｜哈密顿图、Lovász 猜想与 Petersen 图判定](05-hamiltonian-graphs-and-petersen.md) | `P32–P38`<br>（第 27–33 讲） | 遍历所有顶点的哈密顿圈为何比欧拉回路难得多？ | $K_{m,n}$ 哈密顿充要条件、自同构与顶点传递图、**Lovász 猜想**与 5 个例外、**割集分支引理 $c(G-S)\le \lvert S\rvert$**、**Petersen 图非哈密顿严格反证** |
| [06｜桥边、树的等价刻画与 Cayley 公式（Prüfer 序列）](06-bridges-trees-and-cayley-prufer.md) | `P39–P46`<br>（第 34–41 讲） | 极小连通无圈结构有哪些等价判据？$n$ 阶标号树为何恰有 $n^{n-2}$ 棵？ | 桥不在任何圈上及 $c(G\setminus e)=2$、**识别树的三种等价方法**、生成树、毛毛虫树、**Cayley 公式 $n^{n-2}$ 与 Prüfer 序列编解码双射** |
| [07｜可图度序列、Havel-Hakimi 定理与图的运算](07-degree-sequences-and-graph-operations.md) | `P47–P55`<br>（第 42–50 讲） | 给定一串非负整数能否画出简单图？如何由小图构造高维网络？ | **Havel-Hakimi 定理及 2-边交换证明**、树度序列与叶子计数公式、$\delta(G)\ge k-1$ 嵌树定理、König 正则诱导嵌入、自补图模 4 条件、**笛卡尔积与超立方体 $Q_n$**、`Maximal vs Maximum` |
| [08｜离心率、半径直径与连通脆弱性（割点与块）](08-distance-metrics-cut-vertices-and-blocks.md) | `P56–P61`<br>（第 51–56 讲） | 如何度量图的中心位置与单点失效脆弱性？ | 离心率、**$\operatorname{rad}(G)\le\operatorname{diam}(G)\le 2\operatorname{rad}(G)$**、任意图中心嵌入构造、割点路径刻画与至少 2 个非割点定理、**块（极大不可分子图）与中心单块定理** |
| [09｜平面图欧拉公式、Kuratowski/Wagner 定理与顶点着色](09-planar-graphs-and-vertex-coloring.md) | `P62–P71`<br>（第 57–66 讲） | 哪些图画在平面上必然交叉？最少用几种颜色能让相邻点异色？ | **平面图欧拉公式 $n-m+r=2$**、边数上界 $3n-6$ 与无三角形 $2n-4$（证 $K_5, K_{3,3}$ 非平面）、**细分与 Kuratowski 定理**、**边收缩子式与 Wagner 定理**、色数 $\chi(G)\le \Delta(G)+1$ 与 Brooks 定理 |
| [10｜完全图应用（RPSLS 与 RAID）、自同构群与图同态](10-tournaments-automorphisms-and-homomorphisms.md) | `P72–P81`<br>（第 71–80 讲） | 完全图分解如何设计公平游戏与双盘容错 RAID？如何用群与同态统一着色与对称？ | 平衡竞赛图与 RPSLS、Walecki 哈密顿分解、**完美一因子分解（P1F）与 6 盘 RAID 双盘恢复**、多重图三元组定义、**自同构群 $\operatorname{Aut}(G)$**、置换矩阵判同构 $A_G=PA_HP^T$、**图同态 $G\to K_k$ 等价 $k$-着色** |
| [99｜中英术语、易混辨析与全 80 讲核心定理速查手册](99-glossary-and-theorems.md) | 全 80 讲汇总 | 考前复盘与跨篇查词 | 八组高频易混概念对照表、全课中英双语符号词典、**25 大核心定理充要条件与证明套路速查表** |

---

## 全 80 讲（P02–P81）逐讲导航与板书目录对照总表

> 说明：原视频合集 `P01` 为中文导读配音短片；正课共 80 讲对应 `P02`（第 01 讲）至 `P81`（第 80 讲）。

| 分P | 原课标题 | 时长 | 正文嵌入板书 | 所属专题篇目 | B 站直达 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `P02` | 01 - 图论：01. 哥尼斯堡七桥问题 | `12:28` | 3 张 | [01 图的定义与矩阵表示](01-graph-foundations-and-matrices.md) | [P02](https://www.bilibili.com/video/BV1zSAEzkEqH?p=2) |
| `P03` | 02 - 图论：02. 图的定义 | `08:20` | 2 张 | [01 图的定义与矩阵表示](01-graph-foundations-and-matrices.md) | [P03](https://www.bilibili.com/video/BV1zSAEzkEqH?p=3) |
| `P04` | 03 - 图论：03. 图的示例 | `05:31` | 2 张 | [01 图的定义与矩阵表示](01-graph-foundations-and-matrices.md) | [P04](https://www.bilibili.com/video/BV1zSAEzkEqH?p=4) |
| `P05` | 04 - 图论：04. 图的族 | `09:15` | 3 张 | [01 图的定义与矩阵表示](01-graph-foundations-and-matrices.md) | [P05](https://www.bilibili.com/video/BV1zSAEzkEqH?p=5) |
| `P06` | 05 - 图论：05. 连通图与正则图 | `08:30` | 3 张 | [01 图的定义与矩阵表示](01-graph-foundations-and-matrices.md) | [P06](https://www.bilibili.com/video/BV1zSAEzkEqH?p=6) |
| `P07` | 06 - 图论：06. 度数之和永远是边数的两倍 | `03:32` | 3 张 | [01 图的定义与矩阵表示](01-graph-foundations-and-matrices.md) | [P07](https://www.bilibili.com/video/BV1zSAEzkEqH?p=7) |
| `P08` | 07 - 图论：07. 邻接矩阵与关联矩阵 | `09:28` | 3 张 | [01 图的定义与矩阵表示](01-graph-foundations-and-matrices.md) | [P08](https://www.bilibili.com/video/BV1zSAEzkEqH?p=8) |
| `P09` | 08 - 图论：08-a 基础问题集（第1部分÷2） | `05:36` | 3 张 | [01 图的定义与矩阵表示](01-graph-foundations-and-matrices.md) | [P09](https://www.bilibili.com/video/BV1zSAEzkEqH?p=9) |
| `P10` | 09 - 图论：08-b 基础问题集（第2部分÷2） | `11:29` | 5 张 | [01 图的定义与矩阵表示](01-graph-foundations-and-matrices.md) | [P10](https://www.bilibili.com/video/BV1zSAEzkEqH?p=10) |
| `P11` | 10 - 图论：09. 图的同构 | `08:19` | 1 张 | [02 同构、子图与正则图](02-isomorphism-subgraphs-and-cubic-graphs.md) | [P11](https://www.bilibili.com/video/BV1zSAEzkEqH?p=11) |
| `P12` | 11 - 图论：10. 同构与不同构的图 | `10:14` | 2 张 | [02 同构、子图与正则图](02-isomorphism-subgraphs-and-cubic-graphs.md) | [P12](https://www.bilibili.com/video/BV1zSAEzkEqH?p=12) |
| `P13` | 12 - 附加内容：10-b 图论与Sage | `04:45` | 1 张 | [02 同构、子图与正则图](02-isomorphism-subgraphs-and-cubic-graphs.md) | [P13](https://www.bilibili.com/video/BV1zSAEzkEqH?p=13) |
| `P14` | 13 - 图论：11. 邻域与二分图着色检验 | `11:02` | 3 张 | [02 同构、子图与正则图](02-isomorphism-subgraphs-and-cubic-graphs.md) | [P14](https://www.bilibili.com/video/BV1zSAEzkEqH?p=14) |
| `P15` | 14 - 图论：12. 生成子图与诱导子图 | `15:37` | 3 张 | [02 同构、子图与正则图](02-isomorphism-subgraphs-and-cubic-graphs.md) | [P15](https://www.bilibili.com/video/BV1zSAEzkEqH?p=15) |
| `P16` | 15 - 图论：13. 度数至少为2则必含圈 | `07:49` | 3 张 | [02 同构、子图与正则图](02-isomorphism-subgraphs-and-cubic-graphs.md) | [P16](https://www.bilibili.com/video/BV1zSAEzkEqH?p=16) |
| `P17` | 16 - 图论：14a. 图论基础问题集2 | `16:47` | 2 张 | [02 同构、子图与正则图](02-isomorphism-subgraphs-and-cubic-graphs.md) | [P17](https://www.bilibili.com/video/BV1zSAEzkEqH?p=17) |
| `P18` | 17 - 图论：14b. 图论基础问题集2 | `06:47` | 2 张 | [02 同构、子图与正则图](02-isomorphism-subgraphs-and-cubic-graphs.md) | [P18](https://www.bilibili.com/video/BV1zSAEzkEqH?p=18) |
| `P19` | 18 - 图论：14c. 图论基础问题集2 | `13:19` | 2 张 | [02 同构、子图与正则图](02-isomorphism-subgraphs-and-cubic-graphs.md) | [P19](https://www.bilibili.com/video/BV1zSAEzkEqH?p=19) |
| `P20` | 19 - 图论：15. 存在所有偶数阶(至少4阶)的3-正则图 | `19:38` | 4 张 | [02 同构、子图与正则图](02-isomorphism-subgraphs-and-cubic-graphs.md) | [P20](https://www.bilibili.com/video/BV1zSAEzkEqH?p=20) |
| `P21` | 20 - 图论：16. 路径、迹与路 | `12:47` | 3 张 | [03 路径、二分图与最短路](03-walks-bipartite-and-dijkstra.md) | [P21](https://www.bilibili.com/video/BV1zSAEzkEqH?p=21) |
| `P22` | 21 - 图论：17. 顶点间距离与连通分支 | `12:43` | 3 张 | [03 路径、二分图与最短路](03-walks-bipartite-and-dijkstra.md) | [P22](https://www.bilibili.com/video/BV1zSAEzkEqH?p=22) |
| `P23` | 22 - 图论：18. 任意路径都包含一条路 | `06:19` | 3 张 | [03 路径、二分图与最短路](03-walks-bipartite-and-dijkstra.md) | [P23](https://www.bilibili.com/video/BV1zSAEzkEqH?p=23) |
| `P24` | 23 - 图论：19. 图是二分图当且仅当无奇圈 | `25:13` | 5 张 | [03 路径、二分图与最短路](03-walks-bipartite-and-dijkstra.md) | [P24](https://www.bilibili.com/video/BV1zSAEzkEqH?p=24) |
| `P25` | 24 - 图论：20. 边权最短路径问题 | `08:07` | 2 张 | [03 路径、二分图与最短路](03-walks-bipartite-and-dijkstra.md) | [P25](https://www.bilibili.com/video/BV1zSAEzkEqH?p=25) |
| `P26` | 25 - 图论：21. Dijkstra算法 | `21:19` | 3 张 | [03 路径、二分图与最短路](03-walks-bipartite-and-dijkstra.md) | [P26](https://www.bilibili.com/video/BV1zSAEzkEqH?p=26) |
| `P27` | 26 - 图论：22. Dijkstra算法示例 | `15:48` | 3 张 | [03 路径、二分图与最短路](03-walks-bipartite-and-dijkstra.md) | [P27](https://www.bilibili.com/video/BV1zSAEzkEqH?p=27) |
| `P28` | 27 - 图论：23. 欧拉路径与欧拉回路 | `19:08` | 4 张 | [04 欧拉图与圈分解](04-eulerian-trails-and-decompositions.md) | [P28](https://www.bilibili.com/video/BV1zSAEzkEqH?p=28) |
| `P29` | 28 - 图论：24. 欧拉路径当且仅当0或2个顶点度为奇数 | `18:43` | 4 张 | [04 欧拉图与圈分解](04-eulerian-trails-and-decompositions.md) | [P29](https://www.bilibili.com/video/BV1zSAEzkEqH?p=29) |
| `P30` | 29 - 图论：25. 图分解 | `12:22` | 2 张 | [04 欧拉图与圈分解](04-eulerian-trails-and-decompositions.md) | [P30](https://www.bilibili.com/video/BV1zSAEzkEqH?p=30) |
| `P31` | 30 - 图论：26. 圈分解当且仅当所有顶点度为偶数 | `17:04` | 4 张 | [04 欧拉图与圈分解](04-eulerian-trails-and-decompositions.md) | [P31](https://www.bilibili.com/video/BV1zSAEzkEqH?p=31) |
| `P32` | 31 - 图论：27. 哈密顿图与问题集 | `08:29` | 3 张 | [05 哈密顿图与 Petersen 图](05-hamiltonian-graphs-and-petersen.md) | [P32](https://www.bilibili.com/video/BV1zSAEzkEqH?p=32) |
| `P33` | 32 - 图论：28. 哈密顿图问题 | `12:33` | 2 张 | [05 哈密顿图与 Petersen 图](05-hamiltonian-graphs-and-petersen.md) | [P33](https://www.bilibili.com/video/BV1zSAEzkEqH?p=33) |
| `P34` | 33 - 图论：29. Lovasz关于哈密顿路径的猜想 | `09:12` | 3 张 | [05 哈密顿图与 Petersen 图](05-hamiltonian-graphs-and-petersen.md) | [P34](https://www.bilibili.com/video/BV1zSAEzkEqH?p=34) |
| `P35` | 34 - 图论：30. 5个已知的顶点传递非哈密顿图 | `04:43` | 2 张 | [05 哈密顿图与 Petersen 图](05-hamiltonian-graphs-and-petersen.md) | [P35](https://www.bilibili.com/video/BV1zSAEzkEqH?p=35) |
| `P36` | 35 - 图论：31. 哈密顿图的引理 | `13:47` | 3 张 | [05 哈密顿图与 Petersen 图](05-hamiltonian-graphs-and-petersen.md) | [P36](https://www.bilibili.com/video/BV1zSAEzkEqH?p=36) |
| `P37` | 36 - 图论：32. 哈密顿圈存在的必要（不充分）条件 | `04:57` | 2 张 | [05 哈密顿图与 Petersen 图](05-hamiltonian-graphs-and-petersen.md) | [P37](https://www.bilibili.com/video/BV1zSAEzkEqH?p=37) |
| `P38` | 37 - 图论：33. Petersen图不是哈密顿图 | `08:30` | 3 张 | [05 哈密顿图与 Petersen 图](05-hamiltonian-graphs-and-petersen.md) | [P38](https://www.bilibili.com/video/BV1zSAEzkEqH?p=38) |
| `P39` | 38 - 图论：34. 桥边 | `12:12` | 4 张 | [06 桥、树与 Prüfer 序列](06-bridges-trees-and-cayley-prufer.md) | [P39](https://www.bilibili.com/video/BV1zSAEzkEqH?p=39) |
| `P40` | 39 - 图论：35. 连通图中的桥 | `05:37` | 2 张 | [06 桥、树与 Prüfer 序列](06-bridges-trees-and-cayley-prufer.md) | [P40](https://www.bilibili.com/video/BV1zSAEzkEqH?p=40) |
| `P41` | 40 - 图论：36. 树的定义 | `08:23` | 4 张 | [06 桥、树与 Prüfer 序列](06-bridges-trees-and-cayley-prufer.md) | [P41](https://www.bilibili.com/video/BV1zSAEzkEqH?p=41) |
| `P42` | 41 - 图论：37. 哪些图是树 | `13:36` | 2 张 | [06 桥、树与 Prüfer 序列](06-bridges-trees-and-cayley-prufer.md) | [P42](https://www.bilibili.com/video/BV1zSAEzkEqH?p=42) |
| `P43` | 42 - 图论：38. 识别树的三种方法 | `12:52` | 3 张 | [06 桥、树与 Prüfer 序列](06-bridges-trees-and-cayley-prufer.md) | [P43](https://www.bilibili.com/video/BV1zSAEzkEqH?p=43) |
| `P44` | 43 - 图论：39. 树的类型 | `04:08` | 1 张 | [06 桥、树与 Prüfer 序列](06-bridges-trees-and-cayley-prufer.md) | [P44](https://www.bilibili.com/video/BV1zSAEzkEqH?p=44) |
| `P45` | 44 - 图论：40. Cayley公式与Prufer序列 第1部分÷2 | `13:30` | 3 张 | [06 桥、树与 Prüfer 序列](06-bridges-trees-and-cayley-prufer.md) | [P45](https://www.bilibili.com/video/BV1zSAEzkEqH?p=45) |
| `P46` | 45 - 图论：41. Cayley公式与Prufer序列 第2部分÷2 | `11:17` | 2 张 | [06 桥、树与 Prüfer 序列](06-bridges-trees-and-cayley-prufer.md) | [P46](https://www.bilibili.com/video/BV1zSAEzkEqH?p=46) |
| `P47` | 46 - 图论：42. 度序列与图形序列 | `11:03` | 4 张 | [07 度序列与图运算](07-degree-sequences-and-graph-operations.md) | [P47](https://www.bilibili.com/video/BV1zSAEzkEqH?p=47) |
| `P48` | 47 - 图论：43. 图形序列的Havel-Hakimi定理 | `08:47` | 3 张 | [07 度序列与图运算](07-degree-sequences-and-graph-operations.md) | [P48](https://www.bilibili.com/video/BV1zSAEzkEqH?p=48) |
| `P49` | 48 - 图论：44. 树的度序列 | `06:58` | 3 张 | [07 度序列与图运算](07-degree-sequences-and-graph-operations.md) | [P49](https://www.bilibili.com/video/BV1zSAEzkEqH?p=49) |
| `P50` | 49 - 图论：45. 树中的特定度数 | `05:17` | 2 张 | [07 度序列与图运算](07-degree-sequences-and-graph-operations.md) | [P50](https://www.bilibili.com/video/BV1zSAEzkEqH?p=50) |
| `P51` | 50 - 图论：46. 最小度数与子树的关系 | `06:18` | 2 张 | [07 度序列与图运算](07-degree-sequences-and-graph-operations.md) | [P51](https://www.bilibili.com/video/BV1zSAEzkEqH?p=51) |
| `P52` | 51 - 图论：47. 正则图的子图 | `05:22` | 3 张 | [07 度序列与图运算](07-degree-sequences-and-graph-operations.md) | [P52](https://www.bilibili.com/video/BV1zSAEzkEqH?p=52) |
| `P53` | 52 - 图论：48. 图的补图 | `06:08` | 2 张 | [07 度序列与图运算](07-degree-sequences-and-graph-operations.md) | [P53](https://www.bilibili.com/video/BV1zSAEzkEqH?p=53) |
| `P54` | 53 - 图论：49. 图的笛卡尔积 | `08:05` | 2 张 | [07 度序列与图运算](07-degree-sequences-and-graph-operations.md) | [P54](https://www.bilibili.com/video/BV1zSAEzkEqH?p=54) |
| `P55` | 54 - 图论：50. 最大与极大 | `03:00` | 1 张 | [07 度序列与图运算](07-degree-sequences-and-graph-operations.md) | [P55](https://www.bilibili.com/video/BV1zSAEzkEqH?p=55) |
| `P56` | 55 - 图论：51. 离心率、半径与直径 | `08:35` | 3 张 | [08 距离度量、割点与块](08-distance-metrics-cut-vertices-and-blocks.md) | [P56](https://www.bilibili.com/video/BV1zSAEzkEqH?p=56) |
| `P57` | 56 - 图论：52. 半径与直径示例 | `11:46` | 2 张 | [08 距离度量、割点与块](08-distance-metrics-cut-vertices-and-blocks.md) | [P57](https://www.bilibili.com/video/BV1zSAEzkEqH?p=57) |
| `P58` | 57 - 图论：53. 割点 | `05:23` | 3 张 | [08 距离度量、割点与块](08-distance-metrics-cut-vertices-and-blocks.md) | [P58](https://www.bilibili.com/video/BV1zSAEzkEqH?p=58) |
| `P59` | 58 - 图论：54. 割点数量 | `04:05` | 2 张 | [08 距离度量、割点与块](08-distance-metrics-cut-vertices-and-blocks.md) | [P59](https://www.bilibili.com/video/BV1zSAEzkEqH?p=59) |
| `P60` | 59 - 图论：55. 桥与块 | `07:29` | 4 张 | [08 距离度量、割点与块](08-distance-metrics-cut-vertices-and-blocks.md) | [P60](https://www.bilibili.com/video/BV1zSAEzkEqH?p=60) |
| `P61` | 60 - 图论：56. 中心顶点位于单个块中 | `04:36` | 2 张 | [08 距离度量、割点与块](08-distance-metrics-cut-vertices-and-blocks.md) | [P61](https://www.bilibili.com/video/BV1zSAEzkEqH?p=61) |
| `P62` | 61 - 图论：57. 平面图 | `05:54` | 4 张 | [09 平面图与顶点着色](09-planar-graphs-and-vertex-coloring.md) | [P62](https://www.bilibili.com/video/BV1zSAEzkEqH?p=62) |
| `P63` | 62 - 图论：58. 平面图的Euler公式 | `09:14` | 4 张 | [09 平面图与顶点着色](09-planar-graphs-and-vertex-coloring.md) | [P63](https://www.bilibili.com/video/BV1zSAEzkEqH?p=63) |
| `P64` | 63 - 图论：59. 极大平面图 | `04:48` | 3 张 | [09 平面图与顶点着色](09-planar-graphs-and-vertex-coloring.md) | [P64](https://www.bilibili.com/video/BV1zSAEzkEqH?p=64) |
| `P65` | 64 - 图论：60. 非平面图 | `08:10` | 3 张 | [09 平面图与顶点着色](09-planar-graphs-and-vertex-coloring.md) | [P65](https://www.bilibili.com/video/BV1zSAEzkEqH?p=65) |
| `P66` | 65 - 图论：61. 平面图的特征刻画 | `08:17` | 3 张 | [09 平面图与顶点着色](09-planar-graphs-and-vertex-coloring.md) | [P66](https://www.bilibili.com/video/BV1zSAEzkEqH?p=66) |
| `P67` | 66 - 图论：62. 图的细分与Wagner定理 | `10:04` | 3 张 | [09 平面图与顶点着色](09-planar-graphs-and-vertex-coloring.md) | [P67](https://www.bilibili.com/video/BV1zSAEzkEqH?p=67) |
| `P68` | 67 - 图论：63. Petersen图是非平面图 | `04:50` | 1 张 | [09 平面图与顶点着色](09-planar-graphs-and-vertex-coloring.md) | [P68](https://www.bilibili.com/video/BV1zSAEzkEqH?p=68) |
| `P69` | 68 - 图论：64. 顶点着色 | `07:53` | 4 张 | [09 平面图与顶点着色](09-planar-graphs-and-vertex-coloring.md) | [P69](https://www.bilibili.com/video/BV1zSAEzkEqH?p=69) |
| `P70` | 69 - 图论：65. 2-色图 | `05:50` | 2 张 | [09 平面图与顶点着色](09-planar-graphs-and-vertex-coloring.md) | [P70](https://www.bilibili.com/video/BV1zSAEzkEqH?p=70) |
| `P71` | 70 - 图论：66. 色数的基本界 | `05:45` | 2 张 | [09 平面图与顶点着色](09-planar-graphs-and-vertex-coloring.md) | [P71](https://www.bilibili.com/video/BV1zSAEzkEqH?p=71) |
| `P72` | 71 - 图的趣味应用：剪刀石头布蜥蜴斯波克（第1部分） | `10:35` | 3 张 | [10 完全图应用、自同构与同态](10-tournaments-automorphisms-and-homomorphisms.md) | [P72](https://www.bilibili.com/video/BV1zSAEzkEqH?p=72) |
| `P73` | 72 - 图的趣味应用：剪刀石头布蜥蜴斯波克（第2部分） | `09:08` | 2 张 | [10 完全图应用、自同构与同态](10-tournaments-automorphisms-and-homomorphisms.md) | [P73](https://www.bilibili.com/video/BV1zSAEzkEqH?p=73) |
| `P74` | 73 - 图的趣味应用：剪刀石头布蜥蜴斯波克（第3部分） | `09:23` | 2 张 | [10 完全图应用、自同构与同态](10-tournaments-automorphisms-and-homomorphisms.md) | [P74](https://www.bilibili.com/video/BV1zSAEzkEqH?p=74) |
| `P75` | 74 - 图的趣味应用：剪刀石头布蜥蜴斯波克（第4部分） | `10:30` | 3 张 | [10 完全图应用、自同构与同态](10-tournaments-automorphisms-and-homomorphisms.md) | [P75](https://www.bilibili.com/video/BV1zSAEzkEqH?p=75) |
| `P76` | 75 - 图的趣味应用：剪刀石头布蜥蜴斯波克（第5部分） | `16:37` | 3 张 | [10 完全图应用、自同构与同态](10-tournaments-automorphisms-and-homomorphisms.md) | [P76](https://www.bilibili.com/video/BV1zSAEzkEqH?p=76) |
| `P77` | 76 - 图的趣味应用：剪刀石头布蜥蜴斯波克（第6部分） | `09:33` | 2 张 | [10 完全图应用、自同构与同态](10-tournaments-automorphisms-and-homomorphisms.md) | [P77](https://www.bilibili.com/video/BV1zSAEzkEqH?p=77) |
| `P78` | 77 - 图论常见问题：01. 更一般的图定义 | `04:57` | 2 张 | [10 完全图应用、自同构与同态](10-tournaments-automorphisms-and-homomorphisms.md) | [P78](https://www.bilibili.com/video/BV1zSAEzkEqH?p=78) |
| `P79` | 78 - 图论常见问题：02. 图的自同构 | `11:27` | 3 张 | [10 完全图应用、自同构与同态](10-tournaments-automorphisms-and-homomorphisms.md) | [P79](https://www.bilibili.com/video/BV1zSAEzkEqH?p=79) |
| `P80` | 79 - 图论常见问题：03. 用邻接矩阵判断同构 | `08:22` | 2 张 | [10 完全图应用、自同构与同态](10-tournaments-automorphisms-and-homomorphisms.md) | [P80](https://www.bilibili.com/video/BV1zSAEzkEqH?p=80) |
| `P81` | 80 - 图论常见问题：04. 同构与同态 | `09:52` | 3 张 | [10 完全图应用、自同构与同态](10-tournaments-automorphisms-and-homomorphisms.md) | [P81](https://www.bilibili.com/video/BV1zSAEzkEqH?p=81) |
