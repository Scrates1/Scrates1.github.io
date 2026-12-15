---
title: "99｜图论中英术语、易混概念辨析与全 80 讲核心定理速查手册"
shortTitle: "99 术语与定理速查"
order: 99
date: 2026-12-11
article: false
category:
  - 图论
tag:
  - 图论
  - 术语表
  - 定理速查
  - 复习笔记
description: "Sarada Herke《图论入门》全 80 讲配套中英双语术语词典、八组高频易混概念对照表、25 大核心定理充要条件与证明套路速查手册。"
---

本篇汇总全 80 讲（`P02–P81`）的八组高频易混概念、中英双语符号记法、25 个核心定理证明套路与高频反例。正式推导以所在篇目为准，此处供快速检索与考前复盘。

<!-- more -->

## 1. 八组高频易混概念精准辨析

中文图论资料在不同译本中常把英文里泾渭分明的词译成近似汉字（如把 `Walk` 与 `Path` 混称“路径”，把 `Maximum` 与 `Maximal` 混看）。对照原课英文原词可彻底消除歧义：

| 易混组 | 概念 A（英文 / 标准译名） | 概念 B / C（英文 / 标准译名） | 严格边界与包含关系 | 详见篇目 |
| :--- | :--- | :--- | :--- | :--- |
| **1. 行走序列** | **Walk（途径）**：点边交替序列，点、边均可重复 | **Trail（迹）**：边不重复的 Walk<br>**Path（路）**：顶点不重复的 Walk | $\text{Path} \implies \text{Trail} \implies \text{Walk}$；闭迹称 Circuit/Tour，闭路（长度 $\ge 3$）称 Cycle（圈） | [第 03 篇](03-walks-bipartite-and-dijkstra.md) |
| **2. 子图截取** | **Spanning Subgraph（生成子图）**：保留原图**全部顶点**（$V(F)=V(G)$），仅删去部分边 | **Induced Subgraph（诱导/导出子图 $G[Y]$）**：选定顶点子集 $Y$，**必须保留** $Y$ 内部在原图中的所有边 | 生成子图“只删边不删点”；诱导子图“只删点（及其关联边），余下点之间有边必留” | [第 02 篇](02-isomorphism-subgraphs-and-cubic-graphs.md) |
| **3. 极值语义** | **Maximal（极大）**：局部不可扩充（再添任一元素即破坏性质） | **Maximum（最大）**：全局规模（顶点数/边数）达到所有合法对象中的最大值 | $\text{Maximum} \implies \text{Maximal}$，反之不成立（如星图中心单点构成极大独立集，但非最大独立集） | [第 07 篇](07-degree-sequences-and-graph-operations.md) |
| **4. 全图周游** | **Eulerian（欧拉迹 / 欧拉回路）**：每条**边**恰好经过一次（顶点可重复） | **Hamiltonian（哈密顿路 / 哈密顿圈）**：每个**顶点**恰好经过一次（不必经过所有边） | 欧拉性由**奇度顶点个数（0 或 2）**完全决定（多项式可判）；哈密顿性无已知简洁充要条件（NP-完全） | [第 04 篇](04-eulerian-trails-and-decompositions.md)<br>[第 05 篇](05-hamiltonian-graphs-and-petersen.md) |
| **5. 偶度 vs 二分** | **Even Graph（偶图）**：每个顶点的度数均为偶数的图 | **Bipartite Graph（二分图）**：顶点可划分为两个独立集 $(X, Y)$（等价于不含奇圈） | 英文 Even graph 指“度皆为偶”（Veblen 圈分解充要条件），绝非“偶圈图/二分图”；$C_3$ 是偶图但非二分图，$P_3$ 是二分图但非偶图 | [第 03 篇](03-walks-bipartite-and-dijkstra.md)<br>[第 04 篇](04-eulerian-trails-and-decompositions.md) |
| **6. 平面性** | **Planar Graph（可平面图）**：抽象图**存在**一种平面无交叉画法 | **Plane Graph（平面嵌入图）**：已经在平面上画出的一个具体无边交叉几何实现 | 同一个 Planar graph 可有多种外表面不同的 Plane embeddings，但只要连通，面数 $r = 2 - n + m$ 恒定 | [第 09 篇](09-planar-graphs-and-vertex-coloring.md) |
| **7. 拓扑约化** | **Subdivision（细分）**：在边上插入若干个度为 2 的新顶点（Kuratowski 定理） | **Graph Minor（图子式）**：任意次删点、删边与**边收缩（Edge Contraction $G/e$）**（Wagner 定理） | 含 $H$-细分子图 $\implies$ 必含 $H$-子式；反之未必（Petersen 图含 $K_5$ 子式，但因 $\Delta=3<4$ 不含 $K_5$ 细分） | [第 09 篇](09-planar-graphs-and-vertex-coloring.md) |
| **8. 结构映射** | **Isomorphism（同构 $\cong$）**：双射且双向保边与非边（$uv\in E \iff \alpha(u)\alpha(v)\in E$） | **Automorphism（自同构）**：$G$ 到自身的同构<br>**Homomorphism（同态 $G\to H$）**：不必双射，单向保边（$uv\in E(G) \implies \alpha(u)\alpha(v)\in E(H)$） | 同态允许把**不相邻顶点**粘合到同一点或连边两端；$G$ 可正常 $k$-着色 $\iff \exists$ 同态 $G \to K_k$ | [第 02 篇](02-isomorphism-subgraphs-and-cubic-graphs.md)<br>[第 10 篇](10-tournaments-automorphisms-and-homomorphisms.md) |

---

## 2. 全课中英双语术语速查总表

| 英文原词 | 中文标准译名 | 常用记号 / 定义要点 | 首次精讲 |
| :--- | :--- | :--- | :--- |
| Order / Size | 阶 / 规模（边数） | 阶 $n = \lvert V(G)\rvert$，规模 $m = \lvert E(G)\rvert$ | [01](01-graph-foundations-and-matrices.md) |
| Simple Graph | 简单图 | 无自环（no loops）、无平行重边（no multiple edges），$E$ 为 $V$ 的二元子集集合 | [01](01-graph-foundations-and-matrices.md) |
| Multigraph / Pseudograph | 多重图 / 伪图 | 三元组 $(V, E, f)$；$f$ 非单射产生重边，映射到单点集产生自环 | [10](10-tournaments-automorphisms-and-homomorphisms.md) |
| Incident / Adjacent | 关联 / 相邻 | 顶点与边之间称关联（incident）；有公共边的两点或有公共端点的两边称相邻（adjacent） | [01](01-graph-foundations-and-matrices.md) |
| Open / Closed Neighbourhood | 开邻域 / 闭邻域 | $N_G(v) = \{u \in V \mid uv \in E\}$；$N_G[v] = N_G(v) \cup \{v\}$ | [01](01-graph-foundations-and-matrices.md) |
| Degree / Min & Max Degree | 度 / 最小度与最大度 | 简单图中 $\deg_G(v) = \lvert N_G(v)\rvert$（自环计 2 次）；$\delta(G) = \min \deg(v)$，$\Delta(G) = \max \deg(v)$ | [01](01-graph-foundations-and-matrices.md) |
| $r$-Regular / Cubic Graph | $r$-正则图 / 三次图 | $\forall v \in V, \deg(v) = r$（等价于 $\delta(G)=\Delta(G)=r$）；3-正则图称 Cubic graph | [01](01-graph-foundations-and-matrices.md), [02](02-isomorphism-subgraphs-and-cubic-graphs.md) |
| Complete / Empty Graph | 完全图 / 空图 | $K_n$ 含全部 $n(n-1)/2$ 条边；空图 $E = \emptyset$（又称零边图） | [01](01-graph-foundations-and-matrices.md) |
| Bipartite / Complete Bipartite | 二分图 / 完全二分图 | 顶点集划分为独立集 $X \sqcup Y$；两部间满连边记为 $K_{m,n}$，$K_{1,m}$ 为星图（Star） | [01](01-graph-foundations-and-matrices.md), [03](03-walks-bipartite-and-dijkstra.md) |
| Adjacency / Incidence Matrix | 邻接矩阵 / 关联矩阵 | 邻接矩阵 $A_{n\times n}$；关联矩阵 $M_{n\times m}$（无自环时每列和恒为 2，自环记 2） | [01](01-graph-foundations-and-matrices.md), [10](10-tournaments-automorphisms-and-homomorphisms.md) |
| Connected Component | 连通分支 | 极大连通子图，分支个数记作 $c(G)$ | [03](03-walks-bipartite-and-dijkstra.md) |
| Distance | 距离 | 最短 $u\text{-}v$ 路的长度 $d_G(u,v)$（带权图中为最小路径权和 $d_G^\alpha(u,v)$；不连通记 $\infty$） | [03](03-walks-bipartite-and-dijkstra.md) |
| Graph Decomposition | 图分解 | 边集的不相交划分 $\bigsqcup_{F\in\mathcal{F}} E(F) = E(G)$（如路分解、圈分解、一因子分解） | [04](04-eulerian-trails-and-decompositions.md), [10](10-tournaments-automorphisms-and-homomorphisms.md) |
| Vertex-Transitive Graph | 顶点传递图 | $\forall u,v \in V, \exists \alpha \in \operatorname{Aut}(G)$ 使 $\alpha(u)=v$（必为正则图，但正则未必顶点传递） | [05](05-hamiltonian-graphs-and-petersen.md) |
| Bridge (Cut-Edge) | 桥（割边） | 满足 $c(G\setminus e) > c(G)$ 的边 $e$（连通图中删桥恰好裂为 2 个分支） | [06](06-bridges-trees-and-cayley-prufer.md) |
| Tree / Forest / Spanning Tree | 树 / 森林 / 生成树 | 无圈图称森林；连通无圈图称树；包含原图所有顶点的树子图称生成树 | [06](06-bridges-trees-and-cayley-prufer.md) |
| Caterpillar | 毛毛虫树 | 一次性删去所有叶节点（度 1 顶点）后退化为一条路图（或单点/空）的树 | [06](06-bridges-trees-and-cayley-prufer.md) |
| Prüfer Sequence | Prüfer 序列 | 将 $n$ 阶有标号树双射编码为 $\{1,\dots,n\}^{n-2}$ 中的序列，每个点 $v$ 出现 $\deg(v)-1$ 次 | [06](06-bridges-trees-and-cayley-prufer.md) |
| Graphical Sequence | 可图序列（图形序列） | 存在某个简单图以其为度序列的非负整数序列 | [07](07-degree-sequences-and-graph-operations.md) |
| Complement / Self-Complementary | 补图 / 自补图 | $\overline{G}$ 与 $G$ 同顶点集且非邻接变邻接；若 $G \cong \overline{G}$ 则称自补图（如 $P_4, C_5$） | [07](07-degree-sequences-and-graph-operations.md) |
| Cartesian Product / Hypercube | 笛卡尔积 / 超立方体 | $G \square H$（课程记 $G\times H$）；$n$ 维超立方体 $Q_n = Q_{n-1} \times K_2$（$2^n$ 阶 $n$-正则二分图） | [07](07-degree-sequences-and-graph-operations.md) |
| Eccentricity / Radius / Diameter | 离心率 / 半径 / 直径 | $e(v) = \max_u d(u,v)$；$\operatorname{rad}(G)=\min_v e(v)$；$\operatorname{diam}(G)=\max_v e(v)$ | [08](08-distance-metrics-cut-vertices-and-blocks.md) |
| Centre / Periphery | 中心 / 外围 | $\operatorname{Cen}(G) = \{v \mid e(v)=\operatorname{rad}(G)\}$；外围为 $\{v \mid e(v)=\operatorname{diam}(G)\}$ | [08](08-distance-metrics-cut-vertices-and-blocks.md) |
| Cut-Vertex / Nonseparable / Block | 割点 / 不可分图 / 块 | $c(G-v)>c(G)$ 的点 $v$ 为割点；无割点的连通图为不可分图；极大不可分子图称为块（Block） | [08](08-distance-metrics-cut-vertices-and-blocks.md) |
| Maximal Planar / Triangulation | 极大平面图 / 三角剖分 | 再加任一边即非平面，所有面（含外部面）边界均为 $C_3$，满足 $m = 3n - 6$ | [09](09-planar-graphs-and-vertex-coloring.md) |
| Proper Colouring / Chromatic Number | 正常顶点着色 / 色数 | 相邻顶点异色的最少颜色数记为 $\chi(G)$，每个同色集合是一个独立集（颜色类） | [09](09-planar-graphs-and-vertex-coloring.md) |
| Tournament / Regular Tournament | 竞赛图 / 正则（平衡）竞赛图 | 完全图 $K_n$ 的有向化；每个点出度等于入度 $(n-1)/2$ 时称平衡竞赛图（仅奇数 $n$ 存在） | [10](10-tournaments-automorphisms-and-homomorphisms.md) |
| 1-Factorisation / Perfect 1-Factorisation | 一因子分解 / 完美一因子分解（P1F） | 将 $E(K_{2m})$ 分解为 $2m-1$ 个完美匹配；若任意两个完美匹配的并集都是单个哈密顿圈则称 P1F | [10](10-tournaments-automorphisms-and-homomorphisms.md) |

---

## 3. 全 80 讲 25 大核心定理、证明手法与高频反例速查

复习图论证明题时，**记住证明的构造动作（套路标签）比死背结论重要得多**：

| 编号 | 定理 / 结论名称 | 核心公式或充要刻画 | 原课证明核心手法（背诵锚点） | 篇目 |
| :--- | :--- | :--- | :--- | :--- |
| **T01** | **握手定理（Handshaking Lemma）** | $\sum_{v\in V(G)} \deg(v) = 2\lvert E(G)\rvert$ | **双计数法**：每条边有 2 个端点，在度数和中恰好被两端各计 1 次 | [01](01-graph-foundations-and-matrices.md) |
| **T02** | **奇度顶点偶数性推论** | 任意图中度数为奇数的顶点个数必为偶数 | 按偶度点、奇度点拆分握手定理左端：$2\lvert E\rvert - \sum_{\text{even}} \deg(v)$ 为偶数 | [01](01-graph-foundations-and-matrices.md) |
| **T03** | **二分图两部度数恒等式** | 二分图 $(X,Y)$ 中 $\sum_{x\in X}\deg(x) = \sum_{y\in Y}\deg(y) = \lvert E(G)\rvert$ | **双计数法**：每条边恰有一端在 $X$、一端在 $Y$ | [01](01-graph-foundations-and-matrices.md) |
| **T04** | **最小度 $\ge 2$ 必含圈定理** | 若有限简单图 $\delta(G) \ge 2$，则 $G$ 必包含圈 | **极长路法**：取最长路 $P=[v_0,\dots,v_k]$，$v_k$ 至少有 2 邻居，均不能在路外故必回连 $v_i\ (i\le k-2)$ | [02](02-isomorphism-subgraphs-and-cubic-graphs.md) |
| **T05** | **偶数阶 3-正则图存在定理** | $\forall$ 偶数 $n \ge 4$，均存在 $n$ 阶 3-正则图（奇数阶不存在） | **跳步归纳构造**：基例 $K_4$；在 $k$ 阶图中选 $u$ 及其二邻居 $v,w$，删 $uv,uw$，增 $x,y$ 连 $\{ux,vx,xy,uy,wy\}$ | [02](02-isomorphism-subgraphs-and-cubic-graphs.md) |
| **T06** | **途径含路引理** | 任意 $x\text{-}y$ walk 必包含一条 $x\text{-}y$ path | **消圈剪接法（无穷递降）**：遇重复顶点 $u_i=u_j$ 直接切除中间段，长度严格下降必终止 | [03](03-walks-bipartite-and-dijkstra.md) |
| **T07** | **二分图奇圈充要定理（König）** | $G$ 是二分图 $\iff G$ 不含奇圈 | **距离奇偶分层法**：固定源点 $v_0$，按 $d(v_0,x)$ 奇偶分 $X,Y$；同侧两点最短路取最后公共点 $w$ 拼出奇圈矛盾 | [03](03-walks-bipartite-and-dijkstra.md) |
| **T08** | **欧拉回路充要定理（Euler-Hierholzer）** | 连通图存在欧拉回路 $\iff$ 所有顶点度数均为偶数 | **极长迹反证法**：全偶度保证极长迹必闭合；若未盖满全边，借连通性跨出一条新边拼接出更长迹矛盾 | [04](04-eulerian-trails-and-decompositions.md) |
| **T09** | **欧拉迹充要定理** | 连通图存在欧拉迹 $\iff$ 奇度顶点个数恰为 0 或 2 | **虚拟顶点归约法**：对 2 个奇度点 $u,v$，引入外部新点 $w$ 连 $uw,vw$ 变全偶度图，取欧拉回路再删去 $w$ | [04](04-eulerian-trails-and-decompositions.md) |
| **T10** | **Veblen 圈分解定理** | 图 $G$ 可分解为边不相交圈 $\iff G$ 所有顶点度均为偶数 | **对边数强归纳**：剥去孤立点后 $\delta(F)\ge 2$，由 T04 摘出一个圈 $C$，对 $G\setminus E(C)$ 用归纳假设 | [04](04-eulerian-trails-and-decompositions.md) |
| **T11** | **哈密顿图割集分支必要条件** | 若 $G$ 是哈密顿图，则 $\forall \emptyset \ne S \subsetneq V(G),\ c(G-S) \le \lvert S\rvert$ | **定向圈最后离开点单射**：给哈密顿圈定向，每个分支 $G_i$ 最后离开点 $u_i$ 的后继 $v_i \in S$ 两两不同 | [05](05-hamiltonian-graphs-and-petersen.md) |
| **T12** | **Petersen 图非哈密顿定理** | Petersen 图满足 $c(G-S)\le \lvert S\rvert$ 且有哈密顿路，但**不是**哈密顿图 | **围长 5 + 弦距离排除法**：假设有 10-圈加 5 条弦，无 $C_3,C_4$ 迫使存在距离 4 的弦 $v_1v_5$，导致 $v_6$ 无处连弦 | [05](05-hamiltonian-graphs-and-petersen.md) |
| **T13** | **桥边无圈刻画与二分性** | 边 $e$ 是桥 $\iff e$ 不在任何圈上；连通图删一桥恰得 $c(G\setminus e)=2$ | 逆否双向构造；任一点 $w$ 到 $u$ 的原路径按是否首经 $e$ 必归入 $u$ 或 $v$ 所在分支 | [06](06-bridges-trees-and-cayley-prufer.md) |
| **T14** | **树的三种等价刻画** | ① 连通且无圈 $\iff$ ② 无圈且 $m=n-1$ $\iff$ ③ 连通且 $m=n-1$ | 极长路两端证“$n\ge 2$ 树必有 $\ge 2$ 叶” $\to$ 删叶归纳证 $m=n-1$；森林满足 $m = n - c(G)$ | [06](06-bridges-trees-and-cayley-prufer.md) |
| **T15** | **Cayley 有标号树计数公式** | $n$ 个有标号顶点的生成树共有 $n^{n-2}$ 棵（$n \ge 2$） | **Prüfer 序列双射**：每次摘最小标号叶节点记录其邻居，建立与 $\{1,\dots,n\}^{n-2}$ 的一一对应 | [06](06-bridges-trees-and-cayley-prufer.md) |
| **T16** | **Havel-Hakimi 可图性定理** | 非增序列 $(d_1,\dots,d_n)$ 可图 $\iff (d_2-1,\dots,d_{d_1+1}-1,d_{d_1+2},\dots,d_n)$ 可图 | **极值选取 + 2-边交叉交换（Edge-switching）**：选 $v_1$ 邻居度数和最大的实现图，否则交叉换边严格增和矛盾 | [07](07-degree-sequences-and-graph-operations.md) |
| **T17** | **树的度序列与叶节点公式** | 正整数序列是树度序列 $\iff \sum d_i = 2n-2$；且 $n_1 = 2 + \sum_{i=3}^\Delta (i-2)n_i$ | 归纳剥离 $d_n=1$ 挂叶构造；联立 $\sum n_i = n$ 与 $\sum i\cdot n_i = 2(n-1)$ 消去 $n_2$ | [07](07-degree-sequences-and-graph-operations.md) |
| **T18** | **最小度嵌树与 König 正则诱导嵌入** | $\delta(G)\ge k-1 \implies G$ 含任意 $k$ 阶树；任意 $\Delta(G)=r$ 图是某 $r$-正则图的诱导子图 | 删叶贪心找空闲邻居；**镜像复制配对法**：复制 $G'$ 将未满 $r$ 度同名点对应连边，每轮 $\delta$ 升 1 | [07](07-degree-sequences-and-graph-operations.md) |
| **T19** | **自补图阶数模 4 必要条件** | 若 $n$ 阶图 $G \cong \overline{G}$，则 $n \equiv 0 \text{ 或 } 1 \pmod 4$ | $2m = n(n-1)/2 \implies m = \frac{n(n-1)}{4} \in \mathbb{Z}$，故 $4 \mid n(n-1)$；加 $P_4$ 可由 $n$ 阶递推构造 $n+4$ 阶 | [07](07-degree-sequences-and-graph-operations.md) |
| **T20** | **半径直径不等式与任意图中心化** | $\operatorname{rad}(G) \le \operatorname{diam}(G) \le 2\operatorname{rad}(G)$；任意图 $G$ 均可作为某连通图 $H$ 的中心 | 经中心点 $w$ 用三角不等式 $d(u,v)\le d(u,w)+d(w,v)\le 2e(w)$；外接 $u_1,u_2$ 全连 $G$ 再挂叶 $v_1,v_2$ | [08](08-distance-metrics-cut-vertices-and-blocks.md) |
| **T21** | **非割点存在性与中心单块定理** | $n\ge 2$ 连通图至少有 2 个非割点；连通图中心 $\operatorname{Cen}(G)$ 必位于单个块内 | 取直径两端点反证更远点；若割点 $v$ 分隔两个中心点，取距 $v$ 最远点 $u$ 迫使另一侧中心离心率 $>e(v)$ 矛盾 | [08](08-distance-metrics-cut-vertices-and-blocks.md) |
| **T22** | **平面图欧拉公式与边数双上界** | 连通平面图 $n - m + r = 2$；一般简单平面图 $m \le 3n-6$，无三角形则 $m \le 2n-4$ | 对边数 $m$ 归纳（树 vs 删非桥圈边合二面为一）；面度数和 $2m \ge 3r$（证 $K_5$ 非平面）与 $2m \ge 4r$（证 $K_{3,3}$ 非平面） | [09](09-planar-graphs-and-vertex-coloring.md) |
| **T23** | **Kuratowski 与 Wagner 平面性特征定理** | $G$ 可平面 $\iff$ 不含 $K_5, K_{3,3}$ 细分子图（Kuratowski）$\iff$ 不含 $K_5, K_{3,3}$ 子式（Wagner） | Petersen 图既可找出 $K_{3,3}$ 细分，也可直接收缩 5 条内外辐条边一步化为 $K_5$ 子式 | [09](09-planar-graphs-and-vertex-coloring.md) |
| **T24** | **顶点色数基本界与 2-色刻画** | $\chi(G)=2 \iff$ 非零边二分图；任意图 $\chi(G) \le \Delta(G)+1$（Brooks：非 $K_n$、非奇圈连通图 $\le \Delta$） | 删点归纳贪心着色：邻居至多占掉 $\Delta(G)$ 种颜色，$\Delta(G)+1$ 色池中必剩可用色 | [09](09-planar-graphs-and-vertex-coloring.md) |
| **T25** | **矩阵判同构、Walecki/P1F 与着色同态** | $G \cong H \iff \exists$ 置换矩阵 $P, A_G = P A_H P^T$；$G$ 可 $k$-着色 $\iff \exists$ 同态 $G \to K_k$ | 奇数 $K_n$ 可分解为 $\frac{n-1}{2}$ 个哈密顿圈（RPSLS）；$K_8$ 完美一因子分解支撑 6 盘 RAID 双盘损毁异或恢复 | [10](10-tournaments-automorphisms-and-homomorphisms.md) |

---

## 4. 高频经典反例速查

判断图论命题真伪时，优先用以下原课标准反例试探边界：

| 待证伪的错误直觉 | 最小/标准反例 | 结构原因 | 篇目 |
| :--- | :--- | :--- | :--- |
| “$u\to v$ 有偶长路且 $v\to w$ 有偶长路 $\implies u\to w$ 有偶长路” | 4 阶掌图（Paw Graph：三角形 $\{w,v,x\}$ 挂悬挂边 $uw$） | $u-w-v$ 与 $v-x-w$ 长均为 2，但 $\deg(u)=1$ 使唯一简单 $u\text{-}w$ 路为单边 $u-w$（长 1 为奇） | [01](01-graph-foundations-and-matrices.md) |
| “阶数、边数、度序列完全相同的两个正则图一定同构” | 三棱柱 vs $K_{3,3}$（6 阶 3-正则）；$Q_3$ vs $M_8$（8 阶 3-正则） | 前者含 $C_3$ 非二分、后者二分；$Q_3$ 最大独立集为 4，$M_8$ 为 3 | [02](02-isomorphism-subgraphs-and-cubic-graphs.md) |
| “正则图都是顶点传递图” | 12 阶 3-正则 **Frucht 图** | 所有点度数皆为 3，但自同构群为平凡群 $\{\varepsilon\}$，无任何非平凡对称 | [05](05-hamiltonian-graphs-and-petersen.md) |
| “连通顶点传递图都有哈密顿圈” / “满足 $c(G-S)\le \lvert S\rvert$ 必有哈密顿圈” | **Petersen 图**（10 阶 15 边 3-正则，围长 5） | 含哈密顿路且满足割集必要条件，但无哈密顿圈（已知仅 5 个连通顶点传递非哈密顿图之一） | [05](05-hamiltonian-graphs-and-petersen.md) |
| “满足 $\sum d_i$ 为偶数且 $d_i \le n-1$ 的非负序列一定可图” | $(3, 3, 3, 1)$ | 4 阶图中三个度为 3 的顶点必须连遍其余所有点，迫使第 4 个点度数为 $3 \ne 1$ | [07](07-degree-sequences-and-graph-operations.md) |
| “任意 $\Delta(G)=r$ 的图都是某个 $r$-正则图的**生成**子图” | 5 阶 $\Delta=3$ 图（如 $K_4$ 外挂一点） | 只能保证是**诱导**子图；5 阶 3-正则图总度数 15 为奇数，违背握手定理不存在 | [07](07-degree-sequences-and-graph-operations.md) |
| “不含 $K_5$ 子图且满足 $m \le 3n-6$ 的图就一定可平面” | **$K_{3,3}$**（$n=6, m=9 \le 12$），或 $K_5$ 边细分图 | 二分图无三角形，受更紧上界 $m \le 2n-4=8$ 约束；细分度 2 顶点会绕过子图判定 | [09](09-planar-graphs-and-vertex-coloring.md) |
| “含 $H$-子式（Minor）就一定含 $H$-细分子图（Subdivision）” | **Petersen 图**对 $H = K_5$ | 缩 5 条辐条边即得 $K_5$ 子式，但 $\Delta(\text{Petersen})=3 < 4$，不可能含 $K_5$ 细分 | [09](09-planar-graphs-and-vertex-coloring.md) |
| “奇数种手势的竞赛图一定公平（平衡）” | 5 手势 `RPS-Fire-Water` | $n$ 为奇数只是必要条件，还必须满足每个点出度 $=$ 入度 $=(n-1)/2$ | [10](10-tournaments-automorphisms-and-homomorphisms.md) |

---

[上一篇：10｜完全图应用（RPSLS 与 RAID）、自同构群与图同态](10-tournaments-automorphisms-and-homomorphisms.md) · [返回系列总览](README.md)
