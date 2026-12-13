window.COURSE_DATA = {
  "examOverview": {
    "title_en": "CDS522 Final Examination Blueprint",
    "title_zh": "CDS522 商业数据管理期末考试蓝图",
    "rules_en": "Date & Time: Tue, Dec 8, 2026 · 18:00–20:00 | Venue: Jackie Chan Gymnasium (成龙体育馆) · Open-book written examination (2 hours) · 100 Marks total · Attempt ALL questions · NO electronic devices allowed · MUST answer all questions in English.",
    "rules_zh": "考试时间：2026年12月8日（星期二）18:00 – 20:00 ｜ 考场地点：成龙体育馆（Jackie Chan Gymnasium）· 开卷笔试（2 小时）· 满分 100 分 · 所有题目必答 · 严禁携带任何电子设备（仅限纸质资料）· 必须全程用英文作答。",
    "parts": [
      {
        "name_en": "Part 1: Multiple Choice",
        "marks": 30,
        "desc_en": "10 MC Questions (30 Marks). Focuses on basic concepts across DBMS, EER, Relational Model, SQL, and NoSQL.",
        "desc_zh": "10 道选择题（共 30 分），侧重考查全书核心基础概念（含 Exam Review 8 张重点图）。"
      },
      {
        "name_en": "Part 2: Short Answer",
        "marks": 16,
        "desc_en": "4 Short Answer Questions (16 Marks). Each answer MUST be less than 6 sentences.",
        "desc_zh": "4 道简答题（共 16 分），每道题的英文回答必须少于 6 句话，要求精炼踩点。"
      },
      {
        "name_en": "Part 3: Application Questions",
        "marks": 54,
        "desc_en": "3 Application Questions (54 Marks): (1) Relational Database Normalization; (2) SQL Query Execution; (3) NoSQL Database Selection & Architectural Justification.",
        "desc_zh": "3 道综合应用大题（共 54 分）：① 关系数据库规范化（1NF→2NF→3NF）；② SQL 查询执行结果手推；③ NoSQL 数据库选型与架构论证。"
      }
    ]
  },
  "decks": [
    {
      "id": "exam_review",
      "code": "Exam Review",
      "title_en": "Final Exam Review & 8 Core Concepts",
      "title_zh": "期末总复习与 8 大核心考点",
      "description_en": "Exam structure (100 marks), open-book rules, and 8 key slides selected by the instructor.",
      "description_zh": "期末试卷结构（100分）、开卷规定，以及老师考前精选的 8 张核心复习原图。",
      "slideCount": 10,
      "priority": "high",
      "priorityLabel_zh": "考前必看 · 极高权重",
      "featured": true,
      "coverImage": "assets/slides/exam_review/slide_001.webp"
    },
    {
      "id": "l01",
      "code": "L01",
      "title_en": "Database Management Concepts",
      "title_zh": "数据库管理基础概念",
      "description_en": "Data vs Information, Metadata, FPS vs DBMS, Data Models, ACID vs BASE, NewSQL, DW/Lake/Lakehouse, Three-Schema.",
      "description_zh": "数据与信息、元数据、文件系统对比 DBMS、9 大数据模型、ACID 与 BASE、数据仓库/湖/湖仓、三层模式架构。",
      "slideCount": 25,
      "priority": "high",
      "priorityLabel_zh": "极高权重（Review 占 4 页）",
      "featured": false,
      "coverImage": "assets/slides/l01/slide_001.webp"
    },
    {
      "id": "l02",
      "code": "L02",
      "title_en": "Entity-Relationship (E-R) Model",
      "title_zh": "实体-联系模型 (E-R Model)",
      "description_en": "Business rules, entities, identifiers, weak entities, attribute types, associative entities, unary & ternary relationships.",
      "description_zh": "业务规则、实体与标识符、弱实体、属性分类、关联实体、一元递归与三元联系。",
      "slideCount": 46,
      "priority": "medium",
      "priorityLabel_zh": "中权重（选择/简答概念）",
      "featured": false,
      "coverImage": "assets/slides/l02/slide_001.webp"
    },
    {
      "id": "l03",
      "code": "L03",
      "title_en": "Enhanced Entity-Relationship (EER) Model",
      "title_zh": "增强型实体-联系模型 (EER)",
      "description_en": "Supertype/subtype hierarchies, Generalization vs Specialization, Total/Partial & Disjoint/Overlap, Health Insurance case study.",
      "description_zh": "超类/子类继承、泛化与特化、完全性/不相交约束、健康保险综合建模案例。",
      "slideCount": 37,
      "priority": "medium",
      "priorityLabel_zh": "中权重（含 Review 考点）",
      "featured": false,
      "coverImage": "assets/slides/l03/slide_001.webp"
    },
    {
      "id": "l04",
      "code": "L04",
      "title_en": "Relational Database Design (Part 1)",
      "title_zh": "关系数据库设计（上）：EER 转关系表",
      "description_en": "Relations, domains, keys, integrity rules, and the 8 EER-to-Relational mapping rules.",
      "description_zh": "关系/元组/域、主键外键与完整性约束、以及 EER 到关系表的 8 大映射规则。",
      "slideCount": 55,
      "priority": "medium-high",
      "priorityLabel_zh": "中高权重（映射与完整性）",
      "featured": false,
      "coverImage": "assets/slides/l04/slide_001.webp"
    },
    {
      "id": "l05",
      "code": "L05",
      "title_en": "Relational Database Design (Part 2)",
      "title_zh": "关系数据库设计（下）：规范化与性能",
      "description_en": "Update/Insert/Delete anomalies, FDs, Candidate Keys, 1NF→2NF→3NF, B-Tree indexes, OLTP vs OLAP, Denormalization, Multi-tenancy.",
      "description_zh": "三大异常、函数依赖与候选键、1NF→2NF→3NF 规范化大题、B-Tree 索引、OLTP vs OLAP、反规范化与多租户。",
      "slideCount": 39,
      "priority": "high",
      "priorityLabel_zh": "极高权重（Part 3 大题 1）",
      "featured": false,
      "coverImage": "assets/slides/l05/slide_001.webp"
    },
    {
      "id": "l06",
      "code": "L06",
      "title_en": "Basic SQL",
      "title_zh": "基础 SQL 查询与数据操作",
      "description_en": "Logical execution order, SELECT/DISTINCT/WHERE/NULL, ORDER BY/LIMIT/OFFSET, GROUP BY/HAVING, JOINs, Set Ops, CTE, DDL/DML.",
      "description_zh": "SQL 逻辑执行顺序、过滤与空值陷阱、排序分页、分组聚合 HAVING、各类 JOIN、集合运算、CTE 与增删改。",
      "slideCount": 47,
      "priority": "high",
      "priorityLabel_zh": "极高权重（Part 3 大题 2）",
      "featured": false,
      "coverImage": "assets/slides/l06/slide_001.webp"
    },
    {
      "id": "l07",
      "code": "L07",
      "title_en": "Advanced SQL",
      "title_zh": "高级 SQL 与 PL/pgSQL 编程",
      "description_en": "Views, CREATE INDEX & EXPLAIN, PL/pgSQL blocks, control flow, loops, Functions, Stored Procedures, and Triggers.",
      "description_zh": "视图 View、索引与 EXPLAIN 执行计划、PL/pgSQL 块结构、控制流与循环、函数、存储过程与触发器。",
      "slideCount": 48,
      "priority": "medium",
      "priorityLabel_zh": "中权重（概念/无 Quiz 补盲）",
      "featured": false,
      "coverImage": "assets/slides/l07/slide_001.webp"
    },
    {
      "id": "l08",
      "code": "L08",
      "title_en": "NoSQL – Document DB (MongoDB)",
      "title_zh": "NoSQL 文档数据库 (MongoDB)",
      "description_en": "Schema-on-read vs write, BASE model, JSON/BSON, Reference vs Embedded design, PyMongo queries & Aggregation Pipeline.",
      "description_zh": "读时模式与 BASE 模型、JSON/BSON、引用 vs 嵌套建模权衡、PyMongo 查询与聚合管道。",
      "slideCount": 36,
      "priority": "high",
      "priorityLabel_zh": "极高权重（Part 3 大题 3）",
      "featured": false,
      "coverImage": "assets/slides/l08/slide_001.webp"
    },
    {
      "id": "l09",
      "code": "L09",
      "title_en": "NoSQL – Graph & Vector DB",
      "title_zh": "NoSQL 图数据库与向量数据库",
      "description_en": "Property graphs, Neo4j Cypher multi-hop traversal, Embeddings & ANN similarity search, pgvector, and 4-way DB selection matrix.",
      "description_zh": "属性图与 Neo4j Cypher 多跳路径查询、Embedding 向量与 ANN 检索、pgvector，以及四大数据库选型终极对比表。",
      "slideCount": 19,
      "priority": "high",
      "priorityLabel_zh": "极高权重（Part 3 大题 3）",
      "featured": false,
      "coverImage": "assets/slides/l09/slide_001.webp"
    }
  ],
  "deckSlides": {},
  "quizzes": []
};
