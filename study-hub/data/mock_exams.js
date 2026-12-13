window.COURSE_DATA.mockExams = [
  {
    "id": "mock_s",
    "recommended": true,
    "recommendBadge_zh": "🔥 最值得做 · 考前必刷核心卷",
    "recommendNote_zh": "⭐ 考前时间紧张首刷本套！100% 集中覆盖核心考点：三层模式、EER 泛化/特化、函数依赖与候选键两步法、1NF→3NF（含两跳传递链）、OLTP/OLAP 场景判题、Crow's Foot 读图、SQL 逻辑手推与多模选型。",
    "title_en": "CDS522 Final Exam Mock Paper S — High-Yield Core Mastery (100 Marks)",
    "title_zh": "🔥 核心重点冲刺卷 S（满分 100 分 · 最值得做）",
    "subtitle_en": "Flagship high-yield final paper covering Three-Schema, Generalization/Specialization, Functional Dependencies & Candidate Keys, 1NF–3NF Normalization, OLTP vs. OLAP context judgment, Crow's Foot, SQL trace, and Polyglot NoSQL.",
    "subtitle_zh": "最值得优先刷完的 100 分全真押题卷（10 选择 30分 + 4 简答 16分·<6句 + 3 大题 54分），题题对标 Exam Review 与 L01–L09 最高频考点。",
    "durationMinutes": 120,
    "totalMarks": 100,
    "parts": [
      {
        "partId": "part1",
        "title_en": "Part 1: Multiple Choice Questions (10 Questions · 30 Marks)",
        "title_zh": "第一部分：单项选择题（10 题 × 3 分 = 30 分 · 支持当场自动判分）",
        "desc_en": "Choose the best answer for each question (3 marks each). Covers Three-Schema, Lakehouse, EER, FD/Candidate Key, 3NF, OLTP/OLAP, Crow's Foot, and Graph DB.",
        "desc_zh": "每题 3 分，共 30 分。重点覆盖三层模式、湖仓治理、泛化/特化、函数依赖与候选键、3NF、OLTP 场景判断、Crow's Foot 读图与图数据库。",
        "marks": 30,
        "questions": [
          {
            "id": "ms_q1",
            "number": 1,
            "marks": 3,
            "part": "part1",
            "type": "mcq",
            "prompt_en": "In the **Three-Schema Architecture**, which pair correctly matches each level to its primary responsibility?",
            "prompt_zh": "在**三层模式架构 (Three-Schema Architecture)** 中，哪一项最准确地匹配了各层级的职责？",
            "options": [
              {
                "key": "a",
                "text_en": "External = physical disk blocks; Conceptual = individual user screens; Internal = ER diagram",
                "text_zh": "外模式 = 物理磁盘块；概念模式 = 单一用户屏幕界面；内模式 = ER 图"
              },
              {
                "key": "b",
                "text_en": "External = user views (reports/forms); Conceptual = overall logical design & ER/table relationships; Internal = logical/physical data location & storage (files, indexes, partitions)",
                "text_zh": "外模式 = 用户视图（报表/表单）；概念模式 = 全局逻辑结构与 ER/表关系设计；内模式 = 逻辑与物理层如何定位及存储数据（文件、索引、分区）"
              },
              {
                "key": "c",
                "text_en": "External = SQL indexes; Conceptual = file partitions; Internal = user access permissions",
                "text_zh": "外模式 = SQL 索引；概念模式 = 文件分区；内模式 = 用户访问权限"
              },
              {
                "key": "d",
                "text_en": "External = overall company data rules; Conceptual = hardware RAID arrays; Internal = BI dashboards",
                "text_zh": "外模式 = 全公司整体规则；概念模式 = 硬件磁盘阵列；内模式 = BI 看板"
              }
            ],
            "correct": "b",
            "answer_en": "B. External = user views; Conceptual = ER/logical table design; Internal = how data is located and stored (files, indexes, partitions)",
            "answer_zh": "B. 外模式对应用户视图；概念模式对应 ER 图与表关系逻辑设计；内模式对应数据定位与存储（文件、索引、分区）",
            "explanation_en": "Three-Schema Architecture separates user views (External), overall logical ER/relationship design (Conceptual), and physical/logical storage location details such as files, indexes, and partitions (Internal).",
            "explanation_zh": "Exam Review P6 & L01 P25 核心考点：External schema 负责不同用户看到的视图；Conceptual schema 负责全局逻辑建模（ER 图与表关系）；Internal schema 负责逻辑与物理层如何定位与存储数据（文件、索引、分区）。"
          },
          {
            "id": "ms_q2",
            "number": 2,
            "marks": 3,
            "part": "part1",
            "type": "mcq",
            "prompt_en": "An enterprise suffers from a disorganized **Data Swamp** because raw files lack metadata tracking and quality checks. Moving to a **Data Lakehouse** (e.g., Delta Lake or Apache Iceberg) fixes this primarily by:",
            "prompt_zh": "某企业因原始文件缺乏元数据跟踪与质量校验而陷入无序的**数据沼泽 (Data Swamp)**。升级为 **Data Lakehouse**（如 Delta Lake / Apache Iceberg）主要通过以下哪种机制解决该问题？",
            "options": [
              {
                "key": "a",
                "text_en": "Rejecting all semi-structured and unstructured files so only fixed SQL tables remain",
                "text_zh": "拒收所有半结构化与非结构化文件，只保留固定 SQL 表"
              },
              {
                "key": "b",
                "text_en": "Adding a metadata and data governance layer on top of the data lake before usage across BI and ML",
                "text_zh": "在数据湖之上叠加元数据与数据治理层，在使用前保障质量与合规并统一支撑 BI 和机器学习"
              },
              {
                "key": "c",
                "text_en": "Replacing relational schemas with manual flat-file processing scripts",
                "text_zh": "用手工文件处理脚本替代关系模式"
              },
              {
                "key": "d",
                "text_en": "Disabling schema-on-read in favor of vertical-only server scaling",
                "text_zh": "禁用读时模式并仅采用纵向单机扩展"
              }
            ],
            "correct": "b",
            "answer_en": "B. Adding a metadata and data governance layer on top of the data lake before usage across BI and ML",
            "answer_zh": "B. 在数据湖之上叠加元数据与治理层，治理先行并统一支撑 BI 与 ML",
            "explanation_en": "A Data Lakehouse combines Data Lake low-cost flexibility with Data Warehouse governance by enforcing a metadata and governance layer prior to BI, data engineering, and ML workloads.",
            "explanation_zh": "Exam Review Slide 5：Data Lakehouse（典型代表 Delta Lake、Apache Iceberg）在数据湖上叠加 Metadata & Governance Layer，解决 Data Swamp 问题。"
          },
          {
            "id": "ms_q3",
            "number": 3,
            "marks": 3,
            "part": "part1",
            "type": "mcq",
            "prompt_en": "A clinic currently stores all records in one `PATIENT_VISIT(visit_id, visit_date, patient_id, anesthesia_code, operating_room, prescription_refill)` table, leaving `anesthesia_code` and `operating_room` `NULL` for 85% of visits. Splitting out `SURGERY_VISIT` and `OUTPATIENT_VISIT` subtypes demonstrates:",
            "prompt_zh": "某诊所目前把全部记录存在单表 `PATIENT_VISIT(visit_id, visit_date, patient_id, anesthesia_code, operating_room, prescription_refill)` 中，导致 `anesthesia_code` 和 `operating_room` 在 85% 的就诊中为空（`NULL`）。据此向下拆分出 `SURGERY_VISIT` 与 `OUTPATIENT_VISIT` 子类属于哪种建模过程？",
            "options": [
              {
                "key": "a",
                "text_en": "Generalization (bottom-up), creating a supertype for repeated attributes across multiple tables",
                "text_zh": "泛化（自底向上），合并多张表的重复属性创建超类"
              },
              {
                "key": "b",
                "text_en": "Specialization (top-down), moving attributes that apply only to certain instances down into subtypes",
                "text_zh": "特化（自顶向下），将仅适用于特定子集实例的属性向下剥离到子类"
              },
              {
                "key": "c",
                "text_en": "Denormalization, duplicating columns to eliminate all foreign keys",
                "text_zh": "反规范化，通过复制列消除所有外键"
              },
              {
                "key": "d",
                "text_en": "1NF flattening of multivalued repeating groups",
                "text_zh": "1NF 对多值重复组的拆平处理"
              }
            ],
            "correct": "b",
            "answer_en": "B. Specialization (top-down), moving attributes that apply only to certain instances down into subtypes",
            "answer_zh": "B. 特化 (Specialization · 自顶向下)，把只适用部分实例的属性下放至子类",
            "explanation_en": "Starting from one general entity (PATIENT_VISIT) where some attributes apply only to certain instances (many NULLs) and pushing type-specific attributes downward is top-down Specialization (analogous to PAYMENT -> CARD_PAYMENT / BANK_TRANSFER in L03 P13).",
            "explanation_zh": "对应 L03 P13 `PAYMENT` 原例：从单个通用实体出发，发现某些属性只适用少数实例（大量空值）时，采取自顶向下（Top-down）的特化拆分出子类。"
          },
          {
            "id": "ms_q4",
            "number": 4,
            "marks": 3,
            "part": "part1",
            "type": "mcq",
            "prompt_en": "A media platform already models three separate entities: `EBOOK(item_id, title, release_date, page_count)`, `AUDIOBOOK(item_id, title, release_date, narrator)`, and `DOCUMENTARY(item_id, title, release_date, resolution)`. Creating a supertype `CONTENT_ITEM` via **Generalization (bottom-up)** should place `title` and `release_date` in:",
            "prompt_zh": "某媒体平台已有三个独立实体：`EBOOK(item_id, title, release_date, page_count)`、`AUDIOBOOK(item_id, title, release_date, narrator)` 和 `DOCUMENTARY(item_id, title, release_date, resolution)`。若采用**泛化（Generalization · 自底向上）**创建超类 `CONTENT_ITEM`，则 `title` 与 `release_date` 应放在哪里？",
            "options": [
              {
                "key": "a",
                "text_en": "Inside the supertype `CONTENT_ITEM` only, because shared attributes move upward while `page_count`, `narrator`, and `resolution` stay in their respective subtypes",
                "text_zh": "仅放在超类 `CONTENT_ITEM` 中（共有属性上移），而 `page_count`、`narrator`、`resolution` 留在各自子类中"
              },
              {
                "key": "b",
                "text_en": "Repeated inside all three subtypes as well as in `CONTENT_ITEM`",
                "text_zh": "同时在 `CONTENT_ITEM` 和三个子类中全部重复存放"
              },
              {
                "key": "c",
                "text_en": "Only inside `EBOOK` as the primary subtype",
                "text_zh": "仅放在主子类 `EBOOK` 中"
              },
              {
                "key": "d",
                "text_en": "Discarded completely because attributes cannot move upward in EER",
                "text_zh": "直接删除，因为 EER 不允许属性向上移动"
              }
            ],
            "correct": "a",
            "answer_en": "A. Inside the supertype `CONTENT_ITEM` only, while type-specific attributes remain in the subtypes",
            "answer_zh": "A. 仅放在超类 `CONTENT_ITEM` 中，独有属性留在各自子类",
            "explanation_en": "In bottom-up Generalization (L03 P12 & P15), repeated attributes shared across existing entities move up once into the supertype, while type-specific attributes remain at the subtype level.",
            "explanation_zh": "对应 L03 P12 `CAR/TRUCK -> VEHICLE` 与 P15 `MEDIA_ITEM`：泛化自底向上把共有属性抽入超类，子类只保留专有属性（通过属性归位检验）。"
          },
          {
            "id": "ms_q5",
            "number": 5,
            "marks": 3,
            "part": "part1",
            "type": "mcq",
            "prompt_en": "Look at the table `STAFF_DEPT` with rows: `(101, D1, FinTech)`, `(102, D1, FinTech)`, `(103, D2, Compliance)`. Which functional dependency statement is **TRUE**?",
            "prompt_zh": "观察表 `STAFF_DEPT` 中的数据行：`(101, D1, FinTech)`、`(102, D1, FinTech)`、`(103, D2, Compliance)`（列依次为 `staff_id, dept_id, dept_name`）。以下关于函数依赖的说法哪项为**真**？",
            "options": [
              {
                "key": "a",
                "text_en": "`dept_id -> staff_id` holds because every `dept_id` identifies one employee",
                "text_zh": "`dept_id -> staff_id` 成立，因为每个部门编号都能确定一名员工"
              },
              {
                "key": "b",
                "text_en": "`dept_id -> dept_name` is consistent with the data (every `D1` maps only to `FinTech`), whereas `dept_name -> dept_id` is NOT guaranteed because FDs are non-reversible",
                "text_zh": "`dept_id -> dept_name` 与数据一致（所有 `D1` 均只对应 `FinTech`），但因函数依赖不可逆，不能由它反推 `dept_name -> dept_id` 必然成立"
              },
              {
                "key": "c",
                "text_en": "`dept_name -> staff_id` holds because FinTech appears before Compliance",
                "text_zh": "`dept_name -> staff_id` 成立，因为 FinTech 排在 Compliance 前面"
              },
              {
                "key": "d",
                "text_en": "If `staff_id -> dept_id`, then `dept_id -> staff_id` must also hold automatically",
                "text_zh": "只要 `staff_id -> dept_id` 成立，就自动意味着 `dept_id -> staff_id` 也成立"
              }
            ],
            "correct": "b",
            "answer_en": "B. `dept_id -> dept_name` matches the rows while `dept_name -> dept_id` is not guaranteed (FDs are non-reversible)",
            "answer_zh": "B. `dept_id -> dept_name` 符合数据规律，且函数依赖不可逆，无法反推 `dept_name -> dept_id`",
            "explanation_en": "Formal FD check (Review P8 & L05 P9): if two rows share X, they must share Y (`D1` always gives `FinTech`, so `dept_id -> dept_name` holds; `D1` gives both `101` and `102`, so `dept_id -> staff_id` fails). Moreover, `X -> Y` is non-reversible.",
            "explanation_zh": "考查 Review P8 + L05 P9 数据验证法则：同 `D1` 必同 `FinTech`，而 `D1` 对应多个员工故 `dept_id -> staff_id` 不成立；同时业务规则中 $X \\to Y$ 具有不可逆性。"
          },
          {
            "id": "ms_q6",
            "number": 6,
            "marks": 3,
            "part": "part1",
            "type": "mcq",
            "prompt_en": "Consider `CLASS_SCHEDULE(course_id, section_no, semester, classroom, max_seats, textbook)` with business rules:\n`course_id -> textbook` • `classroom -> max_seats` • `{course_id, section_no, semester} -> classroom`.\nUsing the two-step FD method, what is the **Candidate Key**?",
            "prompt_zh": "已知关系 `CLASS_SCHEDULE(course_id, section_no, semester, classroom, max_seats, textbook)` 及业务规则：\n`course_id -> textbook` · `classroom -> max_seats` · `{course_id, section_no, semester} -> classroom`。\n利用“两步法”求该表的**候选键 (Candidate Key)**：",
            "options": [
              {
                "key": "a",
                "text_en": "`{course_id, classroom}`",
                "text_zh": "`{course_id, classroom}`"
              },
              {
                "key": "b",
                "text_en": "`{course_id, section_no, semester}`",
                "text_zh": "`{course_id, section_no, semester}`"
              },
              {
                "key": "c",
                "text_en": "`{course_id, section_no, semester, classroom}`",
                "text_zh": "`{course_id, section_no, semester, classroom}`（含冗余列）"
              },
              {
                "key": "d",
                "text_en": "`{classroom, max_seats, textbook}`",
                "text_zh": "`{classroom, max_seats, textbook}`"
              }
            ],
            "correct": "b",
            "answer_en": "B. `{course_id, section_no, semester}`",
            "answer_zh": "B. `{course_id, section_no, semester}`",
            "explanation_en": "Step 1: `textbook`, `max_seats`, and `classroom` appear on the right side of FDs, while `{course_id, section_no, semester}` never appear on the right side. Step 2: `{course_id, section_no, semester}` determines `classroom`, `classroom -> max_seats`, and `course_id -> textbook` — covering all 6 columns minimally. Option C includes redundant `classroom` so it is only a superkey.",
            "explanation_zh": "对应 L05 P13 原题同构两步法：先找从未出现在任何 FD 右侧的列 `{course_id, section_no, semester}`（必在键中），再检验其能推出全表 6 列且无多余属性（C 多了 `classroom` 只是超键）。"
          },
          {
            "id": "ms_q7",
            "number": 7,
            "marks": 3,
            "part": "part1",
            "type": "mcq",
            "prompt_en": "The table `EMPLOYEE_INFO(emp_id [PK], emp_name, branch_id, branch_city)` has atomic cells and a single-column primary key `emp_id`. Knowing `emp_id -> branch_id` and `branch_id -> branch_city`, what is its **highest achieved normal form**?",
            "prompt_zh": "表 `EMPLOYEE_INFO(emp_id [PK], emp_name, branch_id, branch_city)` 单元格均为原子值且为单列主键 `emp_id`。已知 `emp_id -> branch_id` 且 `branch_id -> branch_city`，该表目前**最高满足到第几范式**？",
            "options": [
              {
                "key": "a",
                "text_en": "Unnormalized (violates 1NF)",
                "text_zh": "未规范化（违反 1NF）"
              },
              {
                "key": "b",
                "text_en": "In 1NF only (violates 2NF due to partial dependency)",
                "text_zh": "仅满足 1NF（因部分依赖违反 2NF）"
              },
              {
                "key": "c",
                "text_en": "In 2NF, but violates 3NF due to the transitive dependency `emp_id -> branch_id -> branch_city`",
                "text_zh": "已满足 2NF，但因传递依赖 `emp_id -> branch_id -> branch_city` 违反 3NF"
              },
              {
                "key": "d",
                "text_en": "Already in 3NF",
                "text_zh": "已完全满足 3NF"
              }
            ],
            "correct": "c",
            "answer_en": "C. In 2NF, but violates 3NF due to the transitive dependency `emp_id -> branch_id -> branch_city`",
            "answer_zh": "C. 满足 2NF，但因传递依赖违反 3NF",
            "explanation_en": "A table with atomic values and a single-column primary key automatically satisfies 1NF and 2NF (no partial dependency possible). However, non-key `branch_city` depends on non-key `branch_id`, violating 3NF.",
            "explanation_zh": "L05 P20 经典辨析：单列主键在 1NF 下自动满足 2NF；但存在非键之间的传递依赖 `branch_id -> branch_city`，故停留在 2NF、违反 3NF。"
          },
          {
            "id": "ms_q8",
            "number": 8,
            "marks": 3,
            "part": "part1",
            "type": "mcq",
            "prompt_en": "A regional bank's core payment system processes **millions of concurrent ATM withdrawals and real-time account transfers** daily, where each request reads or updates **1 to 3 account rows**. Which workload type and ideal table design fit best?",
            "prompt_zh": "某区域银行的核心支付系统每天处理**数百万笔高并发 ATM 取款与实时账户转账**，每次请求仅读写 **1 到 3 条账户记录**。该场景最适合哪种负载类型与理想表设计？",
            "options": [
              {
                "key": "a",
                "text_en": "OLAP with heavily denormalized wide tables containing redundant customer balances",
                "text_zh": "OLAP 配重度反规范化宽表，冗余保存客户余额"
              },
              {
                "key": "b",
                "text_en": "OLTP with normalized 3NF tables + indexes to support fast reads, fast writes, and anomaly-free transactions",
                "text_zh": "OLTP 配规范化至 3NF 的表 + 索引，确保快速读写与无异常的高并发事务一致性"
              },
              {
                "key": "c",
                "text_en": "OLTP with unnormalized multi-value cells so balances stay in one row",
                "text_zh": "OLTP 配非 1NF 多值单元格以把余额塞在同一行"
              },
              {
                "key": "d",
                "text_en": "OLAP Data Swamp with no governance layer",
                "text_zh": "无治理层的 OLAP 数据沼泽"
              }
            ],
            "correct": "b",
            "answer_en": "B. OLTP with normalized 3NF tables + indexes for fast reads, fast writes, and anomaly-free transactions",
            "answer_zh": "B. OLTP + 3NF 规范化表与索引，保障高并发金融事务的快速读写与一致性",
            "explanation_en": "Exam Review Slide 10 (OLTP vs OLAP): Banking/ATM real-time transactions touching 1–5 records at high concurrency require OLTP designed in 3NF + indexes (not OLAP denormalized redundancy).",
            "explanation_zh": "Exam Review Slide 10 高频考法：金融/银行高频短事务（每次 1–5 条）属于典型 OLTP，理想设计是规范化到 3NF + 索引；OLAP 才用反规范化汇总分析。"
          },
          {
            "id": "ms_q9",
            "number": 9,
            "marks": 3,
            "part": "part1",
            "type": "mcq",
            "prompt_en": "In a Crow's Foot ER diagram: `DEPARTMENT ||--|< COURSE` (`offers`) and `INSTRUCTOR |o--o< COURSE` (`teaches`). Reading the relationships accurately, which statement is **TRUE**?",
            "prompt_zh": "在乌鸦脚 (Crow's Foot) ER 图中：`DEPARTMENT ||--|< COURSE`（`offers`）且 `INSTRUCTOR |o--o< COURSE`（`teaches`）。以下哪项双向读图结论为**真**？",
            "options": [
              {
                "key": "a",
                "text_en": "Each `COURSE` is offered by one and only one `DEPARTMENT` (`||`), and a `COURSE` may have zero or one `INSTRUCTOR` (`|o`) while an `INSTRUCTOR` may teach zero or many `COURSE`s (`o<`)",
                "text_zh": "每门 `COURSE` 仅由唯一一个 `DEPARTMENT` 开设（`||`），且每门 `COURSE` 可由 0 或 1 位 `INSTRUCTOR` 讲授（`|o`），每位 `INSTRUCTOR` 可教授 0 或多门 `COURSE`（`o<`）"
              },
              {
                "key": "b",
                "text_en": "Every `DEPARTMENT` can exist without offering any `COURSE`",
                "text_zh": "每个 `DEPARTMENT` 可以一门 `COURSE` 也不开设"
              },
              {
                "key": "c",
                "text_en": "Every `INSTRUCTOR` must teach at least one `COURSE`",
                "text_zh": "每位 `INSTRUCTOR` 至少必须教授一门 `COURSE`"
              },
              {
                "key": "d",
                "text_en": "One `COURSE` can be offered by many `DEPARTMENT`s simultaneously",
                "text_zh": "一门 `COURSE` 可同时由多个 `DEPARTMENT` 开设"
              }
            ],
            "correct": "a",
            "answer_en": "A. Course -> Department is mandatory 1 (`||`); Course -> Instructor is optional 1 (`|o`); Instructor -> Course is optional many (`o<`)",
            "answer_zh": "A. 课程侧看系是必选 1 (`||`)，看讲师是可选 0/1 (`|o`)，讲师看课程是可选 0/多 (`o<`)",
            "explanation_en": "Read from A toward B by looking at the symbol adjacent to B: COURSE -> DEPARTMENT sees `||` (1..1); DEPARTMENT -> COURSE sees `|<` (1..N, mandatory >=1); INSTRUCTOR -> COURSE sees `o<` (0..N); COURSE -> INSTRUCTOR sees `|o` (0..1).",
            "explanation_zh": "L02 Crow's Foot 读图口诀“看靠近目标框的符号”：`|<` 代表至少 1 门（B 错），`o<` 代表可为 0 门（C 错），`||` 代表唯一 1 个系（D 错），只有 A 完全正确。"
          },
          {
            "id": "ms_q10",
            "number": 10,
            "marks": 3,
            "part": "part1",
            "type": "mcq",
            "prompt_en": "An anti-money-laundering engine must detect **4-to-7-hop circular fund transfers** passing through shell accounts, devices, and IP addresses in milliseconds. Which database model fits best?",
            "prompt_zh": "反洗钱引擎需要在毫秒级内识别资金经过空壳账户、设备与 IP 地址的 **4 至 7 跳环形资金链路**。最适合选择哪种数据库？",
            "options": [
              {
                "key": "a",
                "text_en": "Vector Database (pgvector)",
                "text_zh": "向量数据库 (pgvector)"
              },
              {
                "key": "b",
                "text_en": "Property Graph Database (Neo4j with Cypher)",
                "text_zh": "属性图数据库（Neo4j + Cypher 多跳路径遍历）"
              },
              {
                "key": "c",
                "text_en": "Key-Value Cache (Redis) only",
                "text_zh": "纯键值缓存数据库 (Redis)"
              },
              {
                "key": "d",
                "text_en": "Unindexed flat CSV archive",
                "text_zh": "无索引平面 CSV 归档"
              }
            ],
            "correct": "b",
            "answer_en": "B. Property Graph Database (Neo4j with Cypher)",
            "answer_zh": "B. 属性图数据库 (Neo4j + Cypher)",
            "explanation_en": "Multi-hop path traversal and fraud/money-laundering rings are the core strength of Graph Databases (Neo4j + Cypher), whereas relational multi-hop self-joins become prohibitively slow.",
            "explanation_zh": "L09 P19 四大选型核心：未知/深层多跳关联与欺诈洗钱环路（Fraud Ring / Multi-hop）首选 Neo4j 图数据库。"
          }
        ]
      },
      {
        "partId": "part2",
        "title_en": "Part 2: Short Answer Questions (4 Questions · 16 Marks · < 6 Sentences Each)",
        "title_zh": "第二部分：简答题（4 题 × 4 分 = 16 分 · 每题必须少于 6 句话 · AI 批改）",
        "desc_en": "Answer in English using LESS THAN 6 sentences per question. Covers Three-Schema, Generalization vs Specialization, FD & 1NF–3NF, and OLTP vs OLAP scenarios.",
        "desc_zh": "请用英文作答且每题严格少于 6 句话！覆盖三层模式、泛化与特化、函数依赖与规范化、OLTP vs OLAP 场景判题四大高概率题型。",
        "marks": 16,
        "questions": [
          {
            "id": "ms_q11",
            "number": 11,
            "marks": 4,
            "part": "part2",
            "type": "open_ai",
            "maxSentences": 5,
            "prompt_en": "Explain the **Three-Schema Architecture** by clearly contrasting the **External**, **Conceptual**, and **Internal** schemas with concrete database examples. **(Less than 6 sentences)**",
            "prompt_zh": "请结合具体数据库示例，清晰对比解释**三层模式架构 (Three-Schema Architecture)** 中的**外模式 (External)**、**概念模式 (Conceptual)** 与**内模式 (Internal)**。**（严格少于 6 句话）**",
            "rubric_en": "Key points (4 marks):\n1. Overall purpose: separate user views, logical design, and physical storage.\n2. External Schema: tailored user/group views (e.g., report, order screen).\n3. Conceptual Schema: overall logical structure (ER diagrams, entities, table relationships, business rules).\n4. Internal Schema: how DBMS logically/physically locates and stores data (files, indexes, partitions).\n5. Strictly < 6 sentences.",
            "rubric_zh": "评分标准（4 分）：\n1. 总作用：分离用户视图、逻辑设计与物理存储；\n2. 外模式：特定用户视图（报表、屏幕、表单）；\n3. 概念模式：全局逻辑设计（ER 图、表与关系、业务规则）；\n4. 内模式：逻辑与物理层面定位和存储数据（文件、索引、分区）；\n5. 严格少于 6 句。",
            "answer_en": "The three-schema architecture separates user views, logical database design, and physical storage. The External Schema defines what a specific user or group sees through multiple customized views, such as a sales report or an order entry screen. The Conceptual Schema captures the overall logical structure of the database, including ER diagrams, entity relationships, and integrity rules. Finally, the Internal Schema specifies how the DBMS physically locates and stores data on disk using files, indexes, and partitions.",
            "answer_zh": "三层模式架构将用户视图、逻辑设计与物理存储相分离。外模式通过报表或订单录入界面等定制视图定义特定用户组可见的数据。概念模式描述数据库整体逻辑结构，包括 ER 图、表间关系与业务规则。内模式则规定 DBMS 如何通过文件、索引与分区在底层定位并存储数据。（共 4 句）",
            "explanation_en": "Directly maps to Review Slide 6 (L01 P25). Highlight user views (External), ER/table relationships (Conceptual), and locating/storing via files & indexes (Internal).",
            "explanation_zh": "直接对应 Review Slide 6，覆盖外模式用户视图、概念模式 ER/表设计、内模式文件与索引存储定位三大得分词，共 4 句安全合规。"
          },
          {
            "id": "ms_q12",
            "number": 12,
            "marks": 4,
            "part": "part2",
            "type": "open_ai",
            "maxSentences": 5,
            "prompt_en": "Contrast **Generalization** and **Specialization** in EER modeling, and illustrate how **shared vs. type-specific attributes** are placed using a concrete example. **(Less than 6 sentences)**",
            "prompt_zh": "请对比 EER 建模中的**泛化 (Generalization)** 与**特化 (Specialization)**，并举一个具体例子说明**共有属性与专有属性**应如何放置。**（严格少于 6 句话）**",
            "rubric_en": "Key points (4 marks):\n1. Generalization = bottom-up: merge shared attributes from existing entities up into a supertype.\n2. Specialization = top-down: push type-specific attributes applying to certain instances down into subtypes.\n3. Both produce a supertype-subtype hierarchy.\n4. Concrete attribute placement example (e.g., CAR/TRUCK -> VEHICLE or PAYMENT -> CARD/BANK_TRANSFER) and < 6 sentences.",
            "rubric_zh": "评分标准（4 分）：\n1. 泛化 = 自底向上，将多实体重复共有属性上移建超类；\n2. 特化 = 自顶向下，将仅适用部分实例的特有属性下放建子类；\n3. 两者均生成超类–子类结构；\n4. 清晰举例且少于 6 句。",
            "answer_en": "Generalization is a bottom-up process used when several existing entities repeat the same attributes, creating a common supertype and moving shared attributes upward, such as merging registration number and model from CAR and TRUCK into VEHICLE. In contrast, Specialization is a top-down process used when certain attributes apply only to specific instances, creating subtypes and pushing type-specific attributes downward, such as splitting card number from PAYMENT into CARD_PAYMENT. Although they start from opposite directions, both produce a supertype–subtype hierarchy where shared attributes sit above and unique attributes stay in the subtypes.",
            "answer_zh": "泛化是自底向上的过程，当多个实体重复相同属性时创建超类并将共有属性上移，例如把 CAR 与 TRUCK 的车牌型号上移入 VEHICLE。相反，特化是自顶向下的过程，当某些属性只适用部分实例时创建子类并将特有属性下放，例如从 PAYMENT 中向下拆分出含卡号的 CARD_PAYMENT。两者起点相反，但最终都形成共有属性在上、专有属性在下的超类–子类层次结构。（共 3 句）",
            "explanation_en": "Synthesizes Review Slide 7 and L03 P11–P14 with classic classroom examples in 3 crisp sentences.",
            "explanation_zh": "完整融合 Review Slide 7 与 L03 P12–13 经典实例，3 句话精准拿满 4 分。"
          },
          {
            "id": "ms_q13",
            "number": 13,
            "marks": 4,
            "part": "part2",
            "type": "open_ai",
            "maxSentences": 5,
            "prompt_en": "Explain how **Functional Dependencies (`X -> Y`)** guide the progression from **1NF to 2NF to 3NF**, and why **3NF** prohibits **transitive dependencies**. **(Less than 6 sentences)**",
            "prompt_zh": "请解释**函数依赖 (`X -> Y`)** 如何指导 **1NF → 2NF → 3NF** 的规范化递进过程，以及为何 **3NF** 必须消除**传递依赖**。**（严格少于 6 句话）**",
            "rubric_en": "Key points (4 marks):\n1. FD (X -> Y) means each X determines a unique Y (non-reversible).\n2. 1NF enforces atomic single-valued cells.\n3. 2NF eliminates partial dependencies on a composite candidate key.\n4. 3NF eliminates transitive dependencies (dependency between non-key attributes) to prevent update/insert/delete anomalies.\n5. Strictly < 6 sentences.",
            "rubric_zh": "评分标准（4 分）：\n1. 函数依赖 X -> Y 的唯一决定性与不可逆性；\n2. 1NF 保证单元格原子单值；\n3. 2NF 消除对复合主键的部分依赖；\n4. 3NF 消除非主属性之间的传递依赖以杜绝三大异常；\n5. 严格少于 6 句。",
            "answer_en": "A Functional Dependency (X -> Y) is a non-reversible business rule stating that each value of X uniquely determines one value of Y. Normalization uses these dependencies in three steps: 1NF ensures every cell stores a single atomic value, and 2NF removes partial dependencies so every non-key attribute depends on the whole composite key. Next, 3NF eliminates transitive dependencies—meaning no non-key attribute may depend on another non-key attribute—so every column depends solely on the key. Removing transitive dependencies prevents repeated parent data and eliminates update, insert, and delete anomalies.",
            "answer_zh": "函数依赖 (X -> Y) 是一条不可逆业务规则，表示每个 X 唯一决定一个 Y。规范化据此分三步推进：1NF 确保单格原子值；2NF 消除对复合主键的部分依赖；3NF 进一步消除传递依赖，即禁止非主属性之间存在依赖关系，从而杜绝父表信息重复及更新、插入、删除异常。（共 4 句）",
            "explanation_en": "Connects Review Slide 8 and Slide 9 (William Kent's Golden Oath) and L05 normalization rules concisely in 4 sentences.",
            "explanation_zh": "把函数依赖不可逆性与 1NF→2NF→3NF 拆表原因一线贯通，4 句话清晰紧凑。"
          },
          {
            "id": "ms_q14",
            "number": 14,
            "marks": 4,
            "part": "part2",
            "type": "open_ai",
            "maxSentences": 5,
            "prompt_en": "Compare **OLTP** and **OLAP** and decide which workload applies to each context:\n**(A)** A banking platform handling thousands of concurrent card payments per second (`1–3` rows each);\n**(B)** A headquarters analytics portal summarizing 5 years of regional sales across `50 million` order lines.\nSpecify the ideal table design for each. **(Less than 6 sentences)**",
            "prompt_zh": "请对比 **OLTP** 与 **OLAP**，并分别判断以下两个业务场景适用哪种模式及理想表设计：\n**(A)** 每秒处理数千笔银行卡实时扣款交易（每次读写 `1–3` 行记录）；\n**(B)** 总部汇总过去 5 年 `5000 万` 条订单明细的区域销售趋势分析门户。**（严格少于 6 句话）**",
            "rubric_en": "Key points (4 marks):\n1. Context (A) = OLTP: high-concurrency fast reads/writes on a few records -> use normalized 3NF tables + indexes for integrity and fast transactions.\n2. Context (B) = OLAP: heavy historical aggregations across millions of rows -> use denormalized tables (accepting controlled redundancy) to avoid slow multi-table joins.\n3. Contrast why OLAP redundancy hurts OLTP updates (or vice versa).\n4. Strictly < 6 sentences.",
            "rubric_zh": "评分标准（4 分）：\n1. 场景 A 判为 OLTP：高并发少量记录读写，采用 3NF 规范化表 + 索引保证快速事务与一致性；\n2. 场景 B 判为 OLAP：海量历史数据汇总分析，采用反规范化表（容忍可控冗余）避免慢速连接；\n3. 明确指出二者设计取舍对比；\n4. 严格少于 6 句。",
            "answer_en": "Context (A) fits OLTP (Online Transaction Processing) because it requires millions of fast, concurrent reads and writes on 1 to 3 records per transaction, making normalized 3NF tables with indexes ideal to keep writes fast and prevent anomalies. In contrast, Context (B) fits OLAP (Online Analytical Processing) because it runs heavy analytical queries summarizing millions of historical records across five years for strategic insight. For Context (B), denormalized tables—which intentionally allow controlled data redundancy—are ideal to minimize expensive multi-table joins and accelerate reporting. Thus, OLTP prioritizes anomaly-free 3NF transaction speed, whereas OLAP trades redundancy for fast large-scale analytics.",
            "answer_zh": "场景 (A) 适合 OLTP，因涉及高并发少量记录的实时交易读写，理想设计是 3NF 规范化表配合索引以保证快速事务与一致性。相反，场景 (B) 适合 OLAP，需要同时聚合数百万条跨年历史记录做决策分析。场景 (B) 宜采用允许适度数据冗余的反规范化表以减少多表连接开销。简言之，OLTP 以 3NF 保障事务写入无异常，OLAP 以反规范化换取大规模汇总性能。（共 4 句）",
            "explanation_en": "Directly models the exam context-judgment format for OLTP vs. OLAP (Exam Review Slide 10 / L05 P28). Only 4 sentences.",
            "explanation_zh": "完全针对 OLTP/OLAP 结合业务背景判断考法设计，4 句话覆盖全部踩分点。"
          }
        ]
      },
      {
        "partId": "part3",
        "title_en": "Part 3: Application Questions (3 Questions · 54 Marks)",
        "title_zh": "第三部分：综合应用大题（3 大题 × 18 分 = 54 分）",
        "desc_en": "Attempt ALL 3 questions: Q15 Normalization (1NF–3NF), Q16 SQL Query Execution (auto-graded), and Q17 Polyglot NoSQL Architecture.",
        "desc_zh": "全部必答：Q15 规范化全拆解（含两跳传递链）、Q16 SQL 查询执行手推（支持自动判分）、Q17 多模数据库架构论证。",
        "marks": 54,
        "questions": [
          {
            "id": "ms_q15",
            "number": 15,
            "marks": 18,
            "part": "part3",
            "type": "open_ai",
            "prompt_en": "Application 1 — Relational Database Normalization (18 Marks)\n\nAn international exchange office stores student course enrollments in a single sheet `EXCHANGE_SHEET(student_id, student_name, home_uni_id, home_uni_name, country, tax_rate, enrolled_courses)`, where `enrolled_courses` packs multiple `(course_code, course_name, credits, grade)` tuples inside one cell separated by semicolons.\nBusiness Rules (Functional Dependencies):\n- Each `student_id` has one `student_name` and comes from one `home_uni_id`.\n- Each `home_uni_id` has one `home_uni_name` and is located in one `country`.\n- Each `country` has one standardized visitor `tax_rate`.\n- Each `course_code` has one `course_name` and `credits`.\n- Each `(student_id, course_code)` pair receives one `grade`.\n\nTasks:\n(a) Explain why `EXCHANGE_SHEET` violates **1NF** (and identify one update/insert/delete anomaly), then write the flattened **1NF** relation identifying the **Candidate Key**. (4 marks)\n(b) List all nontrivial **Functional Dependencies (FDs)**. (4 marks)\n(c) Decompose into **2NF** relations, explicitly naming which partial dependencies are removed. (5 marks)\n(d) Decompose into final **3NF** relations (including the multi-hop transitive chain), clearly marking all **Primary Keys (PK)** and **Foreign Keys (FK)**. (5 marks)",
            "prompt_zh": "应用题 1 —— 关系数据库规范化（18 分）\n\n国际交流办公室把交换生选课与合作院校信息存放在一张大表 `EXCHANGE_SHEET(student_id, student_name, home_uni_id, home_uni_name, country, tax_rate, enrolled_courses)` 中，其中 `enrolled_courses` 单元格用分号塞入了多组 `(course_code, course_name, credits, grade)` 信息。\n业务规则（函数依赖）：\n• 每位 `student_id` 有唯一 `student_name`，来自唯一一所 `home_uni_id`；\n• 每所 `home_uni_id` 有唯一 `home_uni_name` 且位于唯一 `country`；\n• 每个 `country` 对应唯一标准 `tax_rate`；\n• 每门 `course_code` 有唯一 `course_name` 和 `credits`；\n• 每个 `(student_id, course_code)` 组合对应唯一 `grade`。\n\n作答要求：\n(a) 说明原表为何违反 **1NF**（并指出一类操作异常），写出展平后的 **1NF** 表结构并指出**候选键**（4 分）；\n(b) 列出全部非平凡**函数依赖**（4 分）；\n(c) 分解到 **2NF** 并写明消除了哪些部分依赖（5 分）；\n(d) 分解到最终 **3NF**（注意两跳传递依赖链！），清晰标明全部 **主键 (PK)** 与 **外键 (FK)**（5 分）。",
            "rubric_en": "Marking Rubric (18 Marks):\n- (a) 4 marks: Identify multivalued/non-atomic `enrolled_courses` (1NF violation), name an anomaly, flatten rows, state composite Candidate Key `(student_id, course_code)`.\n- (b) 4 marks: Correctly state all 5 FDs including `student_id -> {student_name, home_uni_id}`, `home_uni_id -> {home_uni_name, country}`, `country -> tax_rate`, `course_code -> {course_name, credits}`, `(student_id, course_code) -> grade`.\n- (c) 5 marks: Remove partial dependencies on `student_id` alone and `course_code` alone to produce `STUDENT`, `COURSE`, and `ENROLLMENT`.\n- (d) 5 marks: Identify multi-hop chain `student_id -> home_uni_id -> country -> tax_rate`, split out `COUNTRY_TAX` and `HOME_UNIVERSITY`, and mark all PKs & FKs across all 5 final 3NF tables.",
            "rubric_zh": "评分细则（18 分）：\n- (a) 4 分：指出 `enrolled_courses` 非原子违背 1NF 及至少一类异常，给出展平 1NF 关系与候选键 `(student_id, course_code)`；\n- (b) 4 分：完整写出 5 组函数依赖（含两跳链条）；\n- (c) 5 分：消除对 `student_id` 与 `course_code` 的部分依赖，拆得 `STUDENT`、`COURSE`、`ENROLLMENT`；\n- (d) 5 分：正确识别并切断 `student_id -> home_uni_id -> country -> tax_rate` 多跳传递链，产出全部 5 张 3NF 表并标清 PK/FK。",
            "answer_en": "(a) **1NF & Anomaly Check:**\n`EXCHANGE_SHEET` violates **1NF** because `enrolled_courses` packs multiple course records into a single cell (non-atomic repeating group), making queries and updates error-prone (for instance, an update anomaly occurs if a student's `home_uni_name` changes and must be updated across multiple rows, or an insert anomaly prevents adding a partner university without an enrolled student).\nFlattened **1NF** relation (one `(student_id, course_code)` per row):\n`EXCHANGE_REG(student_id [PK], course_code [PK], student_name, home_uni_id, home_uni_name, country, tax_rate, course_name, credits, grade)`\n**Candidate Key:** `(student_id, course_code)` (using the two-step FD check: neither appears on the right side of any FD, and together they determine all 10 attributes).\n\n(b) **Functional Dependencies:**\n1. `(student_id, course_code) -> grade`\n2. `student_id -> student_name, home_uni_id` (and transitively `home_uni_name, country, tax_rate`)\n3. `home_uni_id -> home_uni_name, country`\n4. `country -> tax_rate`\n5. `course_code -> course_name, credits`\n\n(c) **2NF Decomposition (Eliminating Partial Dependencies):**\n`EXCHANGE_REG` violates **2NF** because `student_name, home_uni_id, home_uni_name, country, tax_rate` depend only on `student_id`, and `course_name, credits` depend only on `course_code`, rather than the full composite key `(student_id, course_code)`:\n- `STUDENT(student_id [PK], student_name, home_uni_id, home_uni_name, country, tax_rate)`\n- `COURSE(course_code [PK], course_name, credits)`\n- `ENROLLMENT(student_id [PK, FK -> STUDENT], course_code [PK, FK -> COURSE], grade)`\n\n(d) **3NF Decomposition (Eliminating Multi-Hop Transitive Dependencies):**\nIn `STUDENT`, there is a two-hop transitive dependency chain among non-key attributes: `student_id -> home_uni_id -> {home_uni_name, country}` and `country -> tax_rate`. Removing both transitive dependencies yields **5 final 3NF tables**:\n1. `COUNTRY_TAX(country [PK], tax_rate)`\n2. `HOME_UNIVERSITY(home_uni_id [PK], home_uni_name, country [FK -> COUNTRY_TAX])`\n3. `STUDENT(student_id [PK], student_name, home_uni_id [FK -> HOME_UNIVERSITY])`\n4. `COURSE(course_code [PK], course_name, credits)`\n5. `ENROLLMENT(student_id [PK, FK -> STUDENT], course_code [PK, FK -> COURSE], grade)`",
            "answer_zh": "(a) **1NF 与异常分析**：`enrolled_courses` 将多门课打包进单格，违反 1NF 原子性（同时混合多实体引发更新/插入/删除异常）。拆平每条选课一行得到 `EXCHANGE_REG`，两步法判定唯一候选键为 `(student_id, course_code)`。\n(b) **函数依赖**：完整列出 5 组决定关系（注意 `student_id -> home_uni_id -> country -> tax_rate`）。\n(c) **2NF 拆表**：消除对 `student_id` 与 `course_code` 的部分依赖，先拆为 `STUDENT`、`COURSE`、`ENROLLMENT` 三张表。\n(d) **3NF 拆表**：切断 `home_uni_id` 与 `country` 两层“中间商”传递依赖，再拆出 `HOME_UNIVERSITY` 和 `COUNTRY_TAX`，最终得到 5 张满足 3NF 的表（PK 与 FK 全部清晰标注）。",
            "explanation_en": "Combines L05 P11–P22 step-by-step: two-step Candidate Key identification + 1NF flattening + 2NF partial dependency removal + two-hop 3NF transitive dependency chain.",
            "explanation_zh": "综合了 L05 全套重点：候选键两步法 + 1NF 单格展平 + 2NF 消部分依赖 + 3NF 两跳传递依赖链（`L05 P22` 升级版）。"
          },
          {
            "id": "ms_q16",
            "number": 16,
            "marks": 18,
            "part": "part3",
            "type": "sql_bundle",
            "prompt_en": "Application 2 — SQL Query Execution (18 Marks total: 3 sub-cases × 6 Marks)\n\nTrace each SQL query against the given relational tables in strict SQL execution order (`FROM/JOIN -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY -> LIMIT/OFFSET`) and fill in the exact output table.",
            "prompt_zh": "应用题 2 —— SQL 查询执行结果手推（共 18 分：3 小题 × 6 分）\n\n请严格按 SQL 逻辑执行顺序（`FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT/OFFSET`）推演下方 3 个查询并填入结果表，支持一键自动批改。",
            "answer_en": "See exact expected output tables and step-by-step walkthroughs in sub-cases (a), (b), and (c) below.",
            "answer_zh": "各小题标准输出表及逐步手推步骤见下方 (a)、(b)、(c) 解析。",
            "explanation_en": "Watch out for the three classic SQL exam traps: `IS NOT NULL` with `BETWEEN` boundaries + `LIMIT OFFSET` in (a), `LEFT JOIN` + `COUNT(col)` + `HAVING` in (b), and `LEFT JOIN ... WHERE right_pk IS NULL` (Anti-Join) in (c).",
            "explanation_zh": "涵盖 SQL 高频考场三大易错点：(a) `IS NOT NULL` + `BETWEEN`（含边界）+ `LIMIT OFFSET`；(b) `LEFT JOIN` + `COUNT(column)` + `HAVING`；(c) `Anti-Join`（找未匹配行）。",
            "subcases": [
              {
                "id": "ms_q16_a",
                "label": "16(a)",
                "marks": 6,
                "prompt_en": "Sub-case (a): `IS NOT NULL`, inclusive `BETWEEN`, tie-breaker `ORDER BY`, and `LIMIT / OFFSET` (6 Marks)",
                "prompt_zh": "小题 (a)：`IS NOT NULL`、`BETWEEN`（含两端）、多列 `ORDER BY` 与 `LIMIT / OFFSET`（6 分）",
                "inputTables": [
                  {
                    "tableName": "shipment",
                    "columns": [
                      "ship_id",
                      "region",
                      "carrier",
                      "fee"
                    ],
                    "rows": [
                      [
                        101,
                        "East",
                        "SF-Express",
                        180
                      ],
                      [
                        102,
                        "East",
                        null,
                        220
                      ],
                      [
                        103,
                        "East",
                        "DHL",
                        260
                      ],
                      [
                        104,
                        "West",
                        "FedEx",
                        240
                      ],
                      [
                        105,
                        "East",
                        "UPS",
                        120
                      ],
                      [
                        106,
                        "East",
                        "DHL",
                        90
                      ],
                      [
                        107,
                        "East",
                        "FedEx",
                        120
                      ]
                    ]
                  }
                ],
                "sql": "SELECT ship_id, carrier, fee\nFROM shipment\nWHERE region = 'East'\n  AND carrier IS NOT NULL\n  AND fee BETWEEN 120 AND 260\nORDER BY fee DESC, ship_id ASC\nLIMIT 2 OFFSET 1;",
                "expectedResult": {
                  "columns": [
                    "ship_id",
                    "carrier",
                    "fee"
                  ],
                  "rows": [
                    [
                      101,
                      "SF-Express",
                      180
                    ],
                    [
                      105,
                      "UPS",
                      120
                    ]
                  ],
                  "orderSensitive": true
                },
                "answer_en": "Columns: ship_id, carrier, fee\nRow 1: 101 | SF-Express | 180\nRow 2: 105 | UPS | 120",
                "answer_zh": "列名：ship_id, carrier, fee\n第 1 行：101 | SF-Express | 180\n第 2 行：105 | UPS | 120",
                "explanation_en": "1) `WHERE`: keeps `region = 'East'`, non-NULL `carrier` (drops row 102), and `fee` in [120, 260] inclusive (keeps 101=180, 103=260, 105=120, 107=120; drops 104=West and 106=90).\n2) `ORDER BY fee DESC, ship_id ASC`: orders 103 (260), 101 (180), 105 (120), 107 (120).\n3) `LIMIT 2 OFFSET 1`: skips the 1st row (103) and returns rows 2–3: `(101, SF-Express, 180)` and `(105, UPS, 120)`.",
                "explanation_zh": "1) `WHERE` 过滤后保留 `East`、承运商非空（剔除 102）且运费在 `[120, 260]` 之间（保留 101, 103, 105, 107；106 为 90 被剔除）；\n2) 按 `fee DESC, ship_id ASC` 排序：`103(260) → 101(180) → 105(120) → 107(120)`；\n3) `OFFSET 1` 跳过第 1 行 103，`LIMIT 2` 取第 2、3 行：`101 | SF-Express | 180` 与 `105 | UPS | 120`。"
              },
              {
                "id": "ms_q16_b",
                "label": "16(b)",
                "marks": 6,
                "prompt_en": "Sub-case (b): `LEFT JOIN`, `GROUP BY`, `COUNT(s.staff_id)`, and `HAVING` filtering (6 Marks)",
                "prompt_zh": "小题 (b)：`LEFT JOIN`、`GROUP BY`、`COUNT(s.staff_id)` 忽略 NULL 与 `HAVING`（6 分）",
                "inputTables": [
                  {
                    "tableName": "department",
                    "columns": [
                      "dept_id",
                      "dept_name"
                    ],
                    "rows": [
                      [
                        "D1",
                        "FinTech"
                      ],
                      [
                        "D2",
                        "Logistics"
                      ],
                      [
                        "D3",
                        "Compliance"
                      ],
                      [
                        "D4",
                        "AI Lab"
                      ]
                    ]
                  },
                  {
                    "tableName": "staff",
                    "columns": [
                      "staff_id",
                      "staff_name",
                      "dept_id",
                      "salary"
                    ],
                    "rows": [
                      [
                        1,
                        "Amy",
                        "D1",
                        4000
                      ],
                      [
                        2,
                        "Ben",
                        "D1",
                        6000
                      ],
                      [
                        3,
                        "Cara",
                        "D1",
                        5000
                      ],
                      [
                        4,
                        "Dan",
                        "D2",
                        3500
                      ],
                      [
                        5,
                        "Eva",
                        "D3",
                        7000
                      ],
                      [
                        6,
                        "Fay",
                        "D3",
                        8000
                      ]
                    ]
                  }
                ],
                "sql": "SELECT d.dept_name, COUNT(s.staff_id) AS emp_cnt\nFROM department d\nLEFT JOIN staff s ON d.dept_id = s.dept_id\nGROUP BY d.dept_id, d.dept_name\nHAVING COUNT(s.staff_id) >= 2\nORDER BY emp_cnt DESC, d.dept_name ASC;",
                "expectedResult": {
                  "columns": [
                    "dept_name",
                    "emp_cnt"
                  ],
                  "rows": [
                    [
                      "FinTech",
                      3
                    ],
                    [
                      "Compliance",
                      2
                    ]
                  ],
                  "orderSensitive": true
                },
                "answer_en": "Columns: dept_name, emp_cnt\nRow 1: FinTech | 3\nRow 2: Compliance | 2",
                "answer_zh": "列名：dept_name, emp_cnt\n第 1 行：FinTech | 3\n第 2 行：Compliance | 2",
                "explanation_en": "1) `LEFT JOIN` keeps all 4 departments (`D1` matches 3 staff, `D2` matches 1, `D3` matches 2, `D4` AI Lab matches 0 -> `s.staff_id` is `NULL`).\n2) `COUNT(s.staff_id)` ignores `NULL`, so `D4` gets `0`, `D2` gets `1`, `D3` gets `2`, `D1` gets `3`.\n3) `HAVING COUNT(s.staff_id) >= 2` retains `FinTech (3)` and `Compliance (2)`, ordered `DESC` by `emp_cnt`.",
                "explanation_zh": "1) `LEFT JOIN` 保留全部 4 个部门（`D4` AI Lab 无匹配员工，`s.staff_id` 为 `NULL`）；\n2) `COUNT(s.staff_id)` 统计非空值，`D1=3, D2=1, D3=2, D4=0`；\n3) `HAVING >= 2` 筛去 D2 与 D4，按人数降序输出 `FinTech | 3` 与 `Compliance | 2`。"
              },
              {
                "id": "ms_q16_c",
                "label": "16(c)",
                "marks": 6,
                "prompt_en": "Sub-case (c): **Anti-Join** pattern (`LEFT JOIN ... WHERE e.course_id IS NULL`) to find courses with zero enrollments (6 Marks)",
                "prompt_zh": "小题 (c)：**反连接 (Anti-Join)** `LEFT JOIN ... WHERE e.course_id IS NULL` 查找零选课课程（6 分）",
                "inputTables": [
                  {
                    "tableName": "course",
                    "columns": [
                      "course_id",
                      "title",
                      "credits"
                    ],
                    "rows": [
                      [
                        "C101",
                        "Data Mining",
                        3
                      ],
                      [
                        "C102",
                        "Cloud Ops",
                        3
                      ],
                      [
                        "C103",
                        "Graph Analytics",
                        4
                      ],
                      [
                        "C104",
                        "SQL Tuning",
                        3
                      ]
                    ]
                  },
                  {
                    "tableName": "enrollment",
                    "columns": [
                      "student_id",
                      "course_id",
                      "term"
                    ],
                    "rows": [
                      [
                        "S01",
                        "C101",
                        "Fall"
                      ],
                      [
                        "S02",
                        "C101",
                        "Fall"
                      ],
                      [
                        "S03",
                        "C103",
                        "Fall"
                      ]
                    ]
                  }
                ],
                "sql": "SELECT c.course_id, c.title\nFROM course c\nLEFT JOIN enrollment e ON c.course_id = e.course_id\nWHERE e.course_id IS NULL\nORDER BY c.course_id ASC;",
                "expectedResult": {
                  "columns": [
                    "course_id",
                    "title"
                  ],
                  "rows": [
                    [
                      "C102",
                      "Cloud Ops"
                    ],
                    [
                      "C104",
                      "SQL Tuning"
                    ]
                  ],
                  "orderSensitive": true
                },
                "answer_en": "Columns: course_id, title\nRow 1: C102 | Cloud Ops\nRow 2: C104 | SQL Tuning",
                "answer_zh": "列名：course_id, title\n第 1 行：C102 | Cloud Ops\n第 2 行：C104 | SQL Tuning",
                "explanation_en": "1) `LEFT JOIN enrollment` pairs `C101` with 2 rows and `C103` with 1 row, while `C102` and `C104` have no match (`e.course_id` is `NULL`).\n2) `WHERE e.course_id IS NULL` keeps only the unmatched courses.\n3) `ORDER BY c.course_id ASC` outputs `C102 | Cloud Ops` then `C104 | SQL Tuning`.",
                "explanation_zh": "1) `LEFT JOIN` 后，`C101` 与 `C103` 有选课记录，而 `C102` 与 `C104` 右表字段全为 `NULL`；\n2) `WHERE e.course_id IS NULL` 筛选出未被选修的课程；\n3) 按 `course_id` 升序返回 `C102` 和 `C104`。"
              }
            ]
          },
          {
            "id": "ms_q17",
            "number": 17,
            "marks": 18,
            "part": "part3",
            "type": "open_ai",
            "prompt_en": "Application 3 — NoSQL Database Selection & Architectural Justification (18 Marks)\n\nScenario: **MediLink Asia** is building a next-generation digital healthcare & telemedicine platform with three distinct core workloads:\n1. **Workload A — Patient Billing & Insurance Claims Ledger**: Thousands of concurrent hospital checkout payments and claim settlements requiring strict financial accuracy, rollbacks on failed transactions, and relational integrity.\n2. **Workload B — Wearable IoT & Heterogeneous Patient Health Profiles**: Continuously evolving JSON sensor payloads (varying metrics across smartwatch brands, doctor notes, and nested device metadata) read as complete per-record snapshots.\n3. **Workload C — Clinical Decision Support & RAG Semantic Search**: Doctors enter natural-language symptom queries to retrieve the most semantically similar historical case reports and medical guidelines.\n\nTasks:\n(a) Recommend the optimal **Polyglot Persistence** architecture assigning a specific database category/product to each of Workloads A, B, and C, aligning **Data Shape**, **How It Searches**, and **Best Workload** for each. (9 marks)\n(b) Justify why a **single database alone** (e.g., using only PostgreSQL without vector extensions, or only MongoDB) would fail to satisfy all three workloads simultaneously. (5 marks)\n(c) Identify **one core limitation or engineering trade-off** for each chosen technology (e.g., scaling limits, consistency/join trade-offs, approximate search/model lock-in). (4 marks)",
            "prompt_zh": "应用题 3 —— NoSQL 数据库选型与多模架构论证（18 分）\n\n业务场景：**MediLink Asia** 正在搭建新一代数字医疗与远程问诊平台，包含以下三大核心负载：\n1. **负载 A — 患者账单与医保理赔台账**：高并发医院结算支付与理赔清算，要求绝对账目精准、失败回滚与严格完整性约束；\n2. **负载 B — 可穿戴设备与异构健康档案**：不同厂商手表采集的结构频繁变化、嵌套 JSON 生理指标与医生备注，每次按单条完整文档快速读取；\n3. **负载 C — 临床语义辅助诊断 (RAG)**：医生输入自然语言症状描述，语义匹配最相似的历年病例摘要与诊疗指南。\n\n作答要求：\n(a) 提出 **Polyglot Persistence（多模持久化）** 架构，为负载 A、B、C 分别指派最合适数据库并对照分析**数据形态**、**检索方式**与**最优负载**（9 分）；\n(b) 论证为何**单一数据库无法同时胜任这三类负载**（5 分）；\n(c) 指出你所选每种技术的**一项核心局限或权衡代价**（4 分）。",
            "rubric_en": "Marking Rubric (18 Marks):\n- (a) 9 marks: A -> Relational SQL (PostgreSQL/OLTP 3NF, ACID, exact key/JOIN queries); B -> Document DB (MongoDB, nested JSON/BSON, schema-on-read, single-record reads); C -> Vector DB (pgvector/Milvus, high-dimensional embeddings, ANN/HNSW cosine similarity for RAG).\n- (b) 5 marks: SQL alone lacks semantic similarity search and requires rigid schema migrations for varying JSON IoT payloads; MongoDB alone lacks strict multi-table ACID financial guarantees; Vector alone lacks transactional integrity.\n- (c) 4 marks: Core limits stated accurately (SQL: rigid schema-on-write & hard horizontal scaling; MongoDB: BASE eventual consistency & slow `$lookup` cross-document joins; Vector: approximate ANN results, high RAM usage, locked to 1 embedding model).",
            "rubric_zh": "评分细则（18 分）：\n- (a) 9 分：A 选关系型 SQL (ACID/3NF)；B 选文档型 MongoDB (嵌套 JSON/Schema-on-read)；C 选向量数据库 pgvector/Milvus (Embedding + ANN/HNSW 语义检索 RAG)，并说明三项维度对齐；\n- (b) 5 分：从架构冲突反证单库局限（关系库难做语义与频繁变动的异构传感器文档；MongoDB 缺乏强金融事务锁；纯向量库非事务库）；\n- (c) 4 分：准确点明各库短板（SQL 写时僵化/难横向扩展；MongoDB `$lookup` 弱/BASE/无界数组膨胀；Vector 结果近似/高内存/绑定单一模型）。",
            "answer_en": "(a) **Recommended Polyglot Persistence Architecture:**\n- **Workload A -> Relational Database (e.g., PostgreSQL / 3NF OLTP):** Stores normalized tables and rows (`Data Shape`), searches via exact primary/foreign keys and SQL `JOIN`s (`How It Searches`), and enforces strict **ACID** transactions (`Atomicity`, rollback on claim failures) and financial integrity (`Best Workload`).\n- **Workload B -> Document Database (e.g., MongoDB):** Stores flexible nested JSON/BSON health documents using **schema-on-read** (`Data Shape`), retrieves whole patient sensor snapshots via field filters in one read without multi-table joins (`How It Searches`), and easily accommodates evolving attributes across smartwatch vendors (`Best Workload`).\n- **Workload C -> Vector Database (e.g., pgvector or Milvus):** Stores numeric embedding vectors generated from medical texts (`Data Shape`), retrieves top semantic matches via **ANN / HNSW cosine similarity** (`How It Searches`), and powers clinical **AI RAG** and natural-language symptom search (`Best Workload`).\n\n(b) **Why a Single Database Fails:**\nUsing only a relational database forces rigid **schema-on-write** migrations whenever new IoT device fields appear and cannot natively compute semantic similarity across unstructured clinical notes. Conversely, using only MongoDB sacrifices multi-table ACID locking needed for settlement ledgers (BASE relaxes immediate consistency), while a pure vector database cannot enforce transactional updates or exact financial totals.\n\n(c) **Core Limitations & Trade-offs:**\n- **Relational SQL:** Rigid schema-on-write and difficult **horizontal scaling** across distributed clusters.\n- **Document DB (MongoDB):** Weak cross-document joins (`$lookup` is slow), **BASE eventual consistency**, and risk of unbounded array bloat.\n- **Vector DB:** **Approximate results** (ANN can miss exact keyword/ID matches unless paired with hybrid search), **high RAM footprint**, **not a transaction store**, and **locked to one embedding model** (changing models requires re-indexing).",
            "answer_zh": "(a) 采用 **Polyglot Persistence（多模持久化）**：负载 A 用 **关系库 (PostgreSQL/OLTP 3NF)** 保障金融理赔的 **ACID** 与精确键/连接查询；负载 B 用 **文档库 (MongoDB)** 通过嵌套 JSON/BSON 与 **Schema-on-read** 适配多厂商异构传感器并单次读取完整档案；负载 C 用 **向量库 (`pgvector`/Milvus)** 借助 **Embedding + ANN (HNSW)** 支撑医生自然语言语义 RAG 检索。\n(b) **反证单库不足**：单靠 SQL 难以应对频繁演进的异构穿戴 JSON 与语义相似度计算；单靠 MongoDB 无法提供严格多表金融强一致锁；单靠向量库不具备事务完整性保障。\n(c) **各自短板权衡**：SQL 受限于写时模式僵化与跨机横向扩展困难；MongoDB 受限于 `$lookup` 跨文档连接慢与 BASE 最终一致；Vector 库结果呈近似性、内存消耗高、非事务库且绑定单一向量模型（换模型需重算索引）。",
            "explanation_en": "Follows the exact 4-step justification template from Module 6 / L09 P19.",
            "explanation_zh": "严格按 Module 6 四步论证模板编写：精准选型对齐 → 对比反证单库不足 → 坦诚核心技术权衡，考场可直接参照高分结构作答。"
          }
        ]
      }
    ]
  },
  {
    "id": "mock_a",
    "title_en": "Mock Exam A — Full Simulation (100 Marks · AIBA Friendly)",
    "title_zh": "全真模拟试卷 A（满分 100 分 · 零基础友好版）",
    "subtitle_en": "Covers Data Lakehouse, Three-Schema, EER, FDs, 3NF Normalization, SQL Execution, and E-Commerce NoSQL Architecture.",
    "subtitle_zh": "严格对标期末考纲与难度：覆盖数据湖仓、三层模式、EER、函数依赖、3NF 拆表大题、SQL 查表执行与电商风控选型。",
    "durationMinutes": 120,
    "totalMarks": 100,
    "parts": [
      {
        "partId": "part1",
        "title_en": "Part 1: Multiple Choice Questions (10 Questions · 30 Marks)",
        "title_zh": "第一部分：单项选择题（10 题 × 3 分 = 30 分 · 支持当场自动判分）",
        "desc_en": "Choose the best answer for each question (3 marks each).",
        "desc_zh": "每题 3 分，共 30 分。作答后可立即点击「检查本题」或「提交全部客观题」查看正误与中英解析。",
        "marks": 30,
        "questions": [
          {
            "id": "ma_q1",
            "number": 1,
            "marks": 3,
            "part": "part1",
            "type": "mcq",
            "prompt_en": "A retail analytics team wants one low-cost storage system to hold raw customer CSV tables, product photos, and JSON click logs using schema-on-read, without enforcing table schemas upfront. Which system best matches this description, and what is its main risk without data governance?",
            "prompt_zh": "某零售分析团队希望用一种低成本存储系统，采用“读时模式 (schema-on-read)”存放原始 CSV 表格、商品图片和 JSON 点击日志，且写入时不强制固定表结构。哪类系统最符合该描述？如果缺乏数据治理会面临什么主要风险？",
            "options": [
              {
                "key": "a",
                "text_en": "Data Warehouse; risk of schema-on-write",
                "text_zh": "数据仓库；面临写时模式风险"
              },
              {
                "key": "b",
                "text_en": "Data Lake; risk of turning into a data swamp",
                "text_zh": "数据湖；面临沦为“数据沼泽 (data swamp)”的风险"
              },
              {
                "key": "c",
                "text_en": "Relational OLTP Database; risk of update anomalies",
                "text_zh": "关系型 OLTP 数据库；面临更新异常风险"
              },
              {
                "key": "d",
                "text_en": "Graph Database; risk of high RAM cost",
                "text_zh": "图数据库；面临高内存成本风险"
              }
            ],
            "correct": "b",
            "answer_en": "B. Data Lake; risk of turning into a data swamp",
            "answer_zh": "B. 数据湖；缺乏数据治理会沦为“数据沼泽”",
            "explanation_en": "Exam Review Slide 4 (L01): A Data Lake holds structured, semi-structured, and unstructured raw data using schema-on-read. Without data governance, it becomes a data swamp that is hard to search or analyze.",
            "explanation_zh": "对应 Exam Review 第 4 页（L01）：数据湖采用读时模式保存各类原始数据；若缺乏数据治理就会变成难以查找和分析的“数据沼泽”。"
          },
          {
            "id": "ma_q2",
            "number": 2,
            "marks": 3,
            "part": "part1",
            "type": "mcq",
            "prompt_en": "In the Three-Schema Architecture, which level defines how the DBMS physically stores and accesses data using files, indexes, and partitions?",
            "prompt_zh": "在三层模式架构（Three-Schema Architecture）中，哪一层定义 DBMS 如何使用文件、索引和分区来物理存储和访问数据？",
            "options": [
              {
                "key": "a",
                "text_en": "External Schema",
                "text_zh": "外模式 (External Schema)"
              },
              {
                "key": "b",
                "text_en": "Conceptual Schema",
                "text_zh": "概念模式 (Conceptual Schema)"
              },
              {
                "key": "c",
                "text_en": "Internal Schema",
                "text_zh": "内模式 (Internal Schema)"
              },
              {
                "key": "d",
                "text_en": "Enterprise View",
                "text_zh": "企业视图 (Enterprise View)"
              }
            ],
            "correct": "c",
            "answer_en": "C. Internal Schema",
            "answer_zh": "C. 内模式 (Internal Schema)",
            "explanation_en": "Exam Review Slide 6 (L01): External schema = user views; Conceptual schema = overall logical structure; Internal schema = physical storage (files, indexes, partitions).",
            "explanation_zh": "对应 Exam Review 第 6 页：外模式管用户视图，概念模式管全局逻辑结构，内模式管物理文件、索引与分区。"
          },
          {
            "id": "ma_q3",
            "number": 3,
            "marks": 3,
            "part": "part1",
            "type": "mcq",
            "prompt_en": "A university allows each student to register up to three emergency contact phone numbers at the same time. In an E-R model, what type of attribute is `emergency_phone` for `STUDENT`?",
            "prompt_zh": "大学允许每位学生同时登记最多三个紧急联系电话。在 E-R 模型中，`emergency_phone` 属于 `STUDENT` 实体的哪种属性？",
            "options": [
              {
                "key": "a",
                "text_en": "Derived attribute",
                "text_zh": "派生属性 (Derived attribute)"
              },
              {
                "key": "b",
                "text_en": "Multivalued attribute",
                "text_zh": "多值属性 (Multivalued attribute)"
              },
              {
                "key": "c",
                "text_en": "Identifier attribute",
                "text_zh": "标识符属性 (Identifier attribute)"
              },
              {
                "key": "d",
                "text_en": "Weak attribute",
                "text_zh": "弱属性 (Weak attribute)"
              }
            ],
            "correct": "b",
            "answer_en": "B. Multivalued attribute",
            "answer_zh": "B. 多值属性 (Multivalued attribute)",
            "explanation_en": "L02 & Quiz 1 Q6: An attribute that can hold more than one value for a single entity instance at the same time is a multivalued attribute (mapped to a separate table in relational design).",
            "explanation_zh": "对应 L02 与 Quiz 1 第 6 题：同一个实体实例同时可拥有多个值的属性叫做多值属性（转关系表时需单独拆表）。"
          },
          {
            "id": "ma_q4",
            "number": 4,
            "marks": 3,
            "part": "part1",
            "type": "mcq",
            "prompt_en": "A logistics company already has separate `VAN` and `MOTORBIKE` entity types that both repeat `plate_no`, `brand`, and `purchase_year`. To remove duplication, the designer creates a `VEHICLE` supertype and moves those shared attributes up. Which EER process is this?",
            "prompt_zh": "某物流公司原本有独立的 `VAN` 和 `MOTORBIKE` 两个实体，且都重复包含 `plate_no`、`brand`、`purchase_year` 属性。为消除重复，设计师创建超类 `VEHICLE` 并把公共属性向上移动。这属于哪种 EER 过程？",
            "options": [
              {
                "key": "a",
                "text_en": "Specialization (top-down)",
                "text_zh": "特化（自顶向下）"
              },
              {
                "key": "b",
                "text_en": "Generalization (bottom-up)",
                "text_zh": "泛化（自底向上）"
              },
              {
                "key": "c",
                "text_en": "Normalization (bottom-up)",
                "text_zh": "规范化（自底向上）"
              },
              {
                "key": "d",
                "text_en": "Denormalization (top-down)",
                "text_zh": "反规范化（自顶向下）"
              }
            ],
            "correct": "b",
            "answer_en": "B. Generalization (bottom-up)",
            "answer_zh": "B. 泛化（自底向上）",
            "explanation_en": "Exam Review Slide 7 (L03): Moving bottom-up from existing entity types with repeated attributes to create a supertype is Generalization.",
            "explanation_zh": "对应 Exam Review 第 7 页（L03）：发现多个已有实体重复相同属性、创建超类并将共享属性上移，称为自底向上的泛化 (Generalization)。"
          },
          {
            "id": "ma_q5",
            "number": 5,
            "marks": 3,
            "part": "part1",
            "type": "mcq",
            "prompt_en": "One `BRANCH` (PK: `branch_id`) can employ many `EMPLOYEE` records, and each `EMPLOYEE` works at exactly one `BRANCH`. Where should `branch_id` be placed as a foreign key, and which rule is violated if an `EMPLOYEE` row stores a `branch_id` that does not exist in `BRANCH`?",
            "prompt_zh": "一个 `BRANCH`（主键 `branch_id`）可以雇佣多名 `EMPLOYEE`，每名员工只属于一个分店。外键 `branch_id` 应放在哪张表？若某员工行填了一个 `BRANCH` 中不存在的 `branch_id`，违反了什么规则？",
            "options": [
              {
                "key": "a",
                "text_en": "In `BRANCH`; violates Entity integrity",
                "text_zh": "放在 `BRANCH`；违反实体完整性"
              },
              {
                "key": "b",
                "text_en": "In `EMPLOYEE`; violates Referential integrity",
                "text_zh": "放在 `EMPLOYEE`；违反参照完整性"
              },
              {
                "key": "c",
                "text_en": "In a new bridge table; violates Domain integrity",
                "text_zh": "建新桥接表；违反域完整性"
              },
              {
                "key": "d",
                "text_en": "In `EMPLOYEE`; violates First Normal Form",
                "text_zh": "放在 `EMPLOYEE`；违反第一范式"
              }
            ],
            "correct": "b",
            "answer_en": "B. In `EMPLOYEE`; violates Referential integrity",
            "answer_zh": "B. 放在 `EMPLOYEE`；违反参照完整性",
            "explanation_en": "L04 & Quiz 4 Q3/Q7: In a 1:M relationship, place the FK on the MANY side (`EMPLOYEE`). A non-matching FK value violates Referential Integrity.",
            "explanation_zh": "对应 L04 与 Quiz 4 第 3、7 题：1:M 联系外键放“多”的一侧（`EMPLOYEE`）；外键值找不到对应父表主键时违反参照完整性。"
          },
          {
            "id": "ma_q6",
            "number": 6,
            "marks": 3,
            "part": "part1",
            "type": "mcq",
            "prompt_en": "Given the functional dependency `emp_id -> department`, which statement is ALWAYS true?",
            "prompt_zh": "已知函数依赖 `emp_id -> department` 成立，下列哪项陈述一定正确？",
            "options": [
              {
                "key": "a",
                "text_en": "`department -> emp_id` must also be true.",
                "text_zh": "`department -> emp_id` 也必然成立。"
              },
              {
                "key": "b",
                "text_en": "Two different employees cannot work in the same department.",
                "text_zh": "两名不同员工不能在同一个部门工作。"
              },
              {
                "key": "c",
                "text_en": "If two rows have the same `emp_id`, they must have the same `department`.",
                "text_zh": "如果两行有相同的 `emp_id`，它们必须有相同的 `department`。"
              },
              {
                "key": "d",
                "text_en": "`department` must be the primary key of the table.",
                "text_zh": "`department` 必须是表的主键。"
              }
            ],
            "correct": "c",
            "answer_en": "C. If two rows have the same `emp_id`, they must have the same `department`.",
            "answer_zh": "C. 如果两行有相同的 `emp_id`，它们必须有相同的 `department`。",
            "explanation_en": "Exam Review Slide 8 (L05): Formal rule of X -> Y is that rows with the same X must have the same Y. FDs are non-reversible, so Y -> X is not implied.",
            "explanation_zh": "对应 Exam Review 第 8 页（L05）：函数依赖的形式化定义为“相同 X 必有相同 Y”，且不可逆，因此不能反推 `department -> emp_id`。"
          },
          {
            "id": "ma_q7",
            "number": 7,
            "marks": 3,
            "part": "part1",
            "type": "mcq",
            "prompt_en": "A table stores `supplier_name` and `supplier_phone` repeatedly in every product row. When Supplier S1 changes its phone number, only 3 out of 5 product rows are updated, leaving conflicting phone numbers in the database. Which anomaly occurred?",
            "prompt_zh": "某表在每个商品行中重复存储了 `supplier_name` 和 `supplier_phone`。当供应商 S1 更换电话时，5 行中只改了 3 行，导致库里出现相互矛盾的电话号码。这发生了哪种异常？",
            "options": [
              {
                "key": "a",
                "text_en": "Insert anomaly",
                "text_zh": "插入异常"
              },
              {
                "key": "b",
                "text_en": "Delete anomaly",
                "text_zh": "删除异常"
              },
              {
                "key": "c",
                "text_en": "Update anomaly",
                "text_zh": "更新异常"
              },
              {
                "key": "d",
                "text_en": "Domain anomaly",
                "text_zh": "域异常"
              }
            ],
            "correct": "c",
            "answer_en": "C. Update anomaly",
            "answer_zh": "C. 更新异常 (Update anomaly)",
            "explanation_en": "L05 & Quiz 5 Q1: Repeating the same fact across multiple rows means edits must update every copy; partial edits create an Update Anomaly.",
            "explanation_zh": "对应 L05 与 Quiz 5 第 1 题：同一信息多行重复存储，修改时漏改部分行造成数据不一致，属于更新异常。"
          },
          {
            "id": "ma_q8",
            "number": 8,
            "marks": 3,
            "part": "part1",
            "type": "mcq",
            "prompt_en": "Which SQL `WHERE` clause correctly retrieves customer support tickets that have NOT been assigned a `resolved_date` yet?",
            "prompt_zh": "下列哪条 SQL `WHERE` 条件能正确筛选出尚未填写解决日期（`resolved_date` 缺失）的客服工单？",
            "options": [
              {
                "key": "a",
                "text_en": "WHERE resolved_date = NULL",
                "text_zh": "WHERE resolved_date = NULL"
              },
              {
                "key": "b",
                "text_en": "WHERE resolved_date = ''",
                "text_zh": "WHERE resolved_date = ''"
              },
              {
                "key": "c",
                "text_en": "WHERE resolved_date IS NULL",
                "text_zh": "WHERE resolved_date IS NULL"
              },
              {
                "key": "d",
                "text_en": "WHERE resolved_date <> NULL",
                "text_zh": "WHERE resolved_date <> NULL"
              }
            ],
            "correct": "c",
            "answer_en": "C. WHERE resolved_date IS NULL",
            "answer_zh": "C. WHERE resolved_date IS NULL",
            "explanation_en": "L06 & Quiz 6 Q5: Missing values in SQL are NULL, and comparing with `=` or `<>` returns UNKNOWN. Always use `IS NULL`.",
            "explanation_zh": "对应 L06 与 Quiz 6 第 5 题：SQL 缺失值必须使用 `IS NULL` 判断，`= NULL` 或 `<> NULL` 都会返回 UNKNOWN。"
          },
          {
            "id": "ma_q9",
            "number": 9,
            "marks": 3,
            "part": "part1",
            "type": "mcq",
            "prompt_en": "Which SQL database object is bound to a specific table and runs automatically whenever an `UPDATE` or `INSERT` event occurs (for example, to record an audit log)?",
            "prompt_zh": "哪种 SQL 数据库对象必须绑定到某张表上，并在发生 `UPDATE` 或 `INSERT` 等事件时自动执行（例如自动记录审计日志）？",
            "options": [
              {
                "key": "a",
                "text_en": "View",
                "text_zh": "视图 (View)"
              },
              {
                "key": "b",
                "text_en": "Trigger",
                "text_zh": "触发器 (Trigger)"
              },
              {
                "key": "c",
                "text_en": "B-Tree Index",
                "text_zh": "B-Tree 索引"
              },
              {
                "key": "d",
                "text_en": "CTE (`WITH` clause)",
                "text_zh": "公用表表达式 CTE"
              }
            ],
            "correct": "b",
            "answer_en": "B. Trigger",
            "answer_zh": "B. 触发器 (Trigger)",
            "explanation_en": "L07 P36–41: A Trigger is a function bound to a table that executes automatically BEFORE or AFTER INSERT, UPDATE, DELETE, or TRUNCATE.",
            "explanation_zh": "对应 L07：触发器绑定到目标表并在增删改事件前后自动执行，常用于审计日志或强制复杂完整性规则。"
          },
          {
            "id": "ma_q10",
            "number": 10,
            "marks": 3,
            "part": "part1",
            "type": "mcq",
            "prompt_en": "An online bookstore wants shoppers to search by natural-language meaning (e.g., typing 'warm stories about friendship' matches books whose descriptions say 'heartwarming tale of two lifelong companions'). Which database technology is specifically designed for this?",
            "prompt_zh": "某网上书店希望用户能按自然语言语义搜索（例如输入“关于友情的温暖故事”能匹配到简介写着“两个挚友的动人篇章”的书）。哪种数据库技术专门用于此类搜索？",
            "options": [
              {
                "key": "a",
                "text_en": "Vector Database using embeddings and ANN similarity search",
                "text_zh": "使用 Embedding 向量和 ANN 相似度检索的向量数据库"
              },
              {
                "key": "b",
                "text_en": "Relational SQL using `LIKE '%warm%'` only",
                "text_zh": "仅用 `LIKE '%warm%'` 的关系型 SQL"
              },
              {
                "key": "c",
                "text_en": "Key-Value cache using exact string keys",
                "text_zh": "使用精确字符串键的键值缓存"
              },
              {
                "key": "d",
                "text_en": "Data Warehouse using `GROUP BY`",
                "text_zh": "使用 `GROUP BY` 的数据仓库"
              }
            ],
            "correct": "a",
            "answer_en": "A. Vector Database using embeddings and ANN similarity search",
            "answer_zh": "A. 使用 Embedding 向量和 ANN 相似度检索的向量数据库",
            "explanation_en": "L09 P14–16: Exact keyword filters miss synonyms and meaning. Vector databases convert text into AI embeddings and find nearest neighbors via ANN (e.g., HNSW).",
            "explanation_zh": "对应 L09：精确关键词匹配会漏掉近义表达，向量数据库将文本转成向量并用 ANN 检索最相似结果。"
          }
        ]
      },
      {
        "partId": "part2",
        "title_en": "Part 2: Short Answer Questions (4 Questions · 16 Marks · < 6 Sentences Each)",
        "title_zh": "第二部分：简答题（4 题 × 4 分 = 16 分 · 每题必须少于 6 句话 · AI 批改）",
        "desc_en": "Answer in English using LESS THAN 6 sentences per question. Use the live sentence counter and copy to AI for grading.",
        "desc_zh": "请用英文作答，每题严格少于 6 句话！页面提供实时句数统计与「一键复制给 AI 批改」按钮，也可展开参考答案对照。",
        "marks": 16,
        "questions": [
          {
            "id": "ma_q11",
            "number": 11,
            "marks": 4,
            "part": "part2",
            "type": "open_ai",
            "maxSentences": 5,
            "prompt_en": "Briefly compare a Data Warehouse, a Data Lake, and a Data Lakehouse in terms of data types supported and schema timing. (Less than 6 sentences)",
            "prompt_zh": "从支持的数据类型与模式时机（schema timing）两个方面，简要对比数据仓库（Data Warehouse）、数据湖（Data Lake）和数据湖仓（Data Lakehouse）。（少于 6 句话）",
            "rubric_en": "Key points (4 marks):\n1. Data Warehouse: structured data only, schema-on-write.\n2. Data Lake: structured + semi-structured + unstructured raw data, schema-on-read (risk of data swamp without governance).\n3. Data Lakehouse: hybrid combining both, adds metadata & governance layer before usage on a unified BI/ML platform.\n4. Strictly < 6 sentences.",
            "rubric_zh": "踩分点（4 分）：\n1. 数据仓库：仅存结构化数据 + 写时模式 (schema-on-write)。\n2. 数据湖：存结构/半结构/非结构化原始数据 + 读时模式 (schema-on-read)（缺治理会变数据沼泽）。\n3. 数据湖仓：融合两者，在湖上加元数据与治理层（先治理后使用），统一支持 BI 与 ML。\n4. 英文严格少于 6 句。",
            "answer_en": "A Data Warehouse stores only structured data using schema-on-write, ensuring consistency for BI reporting but limiting flexibility. A Data Lake stores structured, semi-structured, and unstructured raw data using schema-on-read, though lacking governance can create a data swamp. A Data Lakehouse combines both by adding a metadata and governance layer over a data lake so quality is ensured before usage across BI and ML.",
            "answer_zh": "数据仓库采用写时模式仅存储结构化数据，保证 BI 报表一致性但灵活性有限。数据湖采用读时模式存储结构化、半结构化与非结构化原始数据，但缺乏治理会形成数据沼泽。数据湖仓结合两者，在数据湖之上增加元数据与治理层，在使用前先保证数据质量并统一支持 BI 与机器学习。（共 3 句）",
            "explanation_en": "Directly tested from Exam Review Slides 3–5 (L01 P21–23). Keep your response to 3–4 crisp sentences.",
            "explanation_zh": "直接对应 Exam Review 第 3–5 页，用 3–4 句分别点出三者的“数据类型 + 模式时机 + 治理”即可拿满分。"
          },
          {
            "id": "ma_q12",
            "number": 12,
            "marks": 4,
            "part": "part2",
            "type": "open_ai",
            "maxSentences": 5,
            "prompt_en": "Distinguish between Generalization and Specialization in EER modeling, and give a short example of either one. (Less than 6 sentences)",
            "prompt_zh": "区分 EER 建模中的泛化（Generalization）与特化（Specialization），并任选其一举一个简短例子。（少于 6 句话）",
            "rubric_en": "Key points (4 marks):\n1. Generalization = bottom-up: merge repeated attributes from existing entities up into a new supertype.\n2. Specialization = top-down: split instance-specific attributes down into subtypes.\n3. Both produce a supertype–subtype hierarchy.\n4. Clear short example (e.g., CAR/TRUCK -> VEHICLE, or PAYMENT -> CREDIT_CARD/CASH) and < 6 sentences.",
            "rubric_zh": "踩分点（4 分）：\n1. 泛化 = 自底向上：把已有实体的重复属性向上合并新建超类。\n2. 特化 = 自顶向下：把仅适用部分实例的特有属性向下拆出子类。\n3. 两者最终都形成超类-子类继承结构。\n4. 有简明例子且少于 6 句。",
            "answer_en": "Generalization is a bottom-up process that creates a supertype to hold attributes repeated across several existing entity types, such as merging shared attributes of CAR and TRUCK up into VEHICLE. Specialization is a top-down process that creates subtypes and moves attributes or relationships applying only to certain instances downward. Although they start from opposite directions, both processes result in the same supertype–subtype hierarchy.",
            "answer_zh": "泛化是自底向上的过程，通过创建超类来存放多个已有实体重复的属性，例如把 CAR 和 TRUCK 的共享属性向上合并到 VEHICLE。特化是自顶向下的过程，创建子类并将仅适用于特定实例的属性或联系向下拆分。虽然起点方向相反，两种过程最终都会产生相同的超类-子类继承层次结构。（共 3 句）",
            "explanation_en": "Directly from Exam Review Slide 7 (L03 P11–14).",
            "explanation_zh": "直接对应 Exam Review 第 7 页（L03 P11–14）。"
          },
          {
            "id": "ma_q13",
            "number": 13,
            "marks": 4,
            "part": "part2",
            "type": "open_ai",
            "maxSentences": 5,
            "prompt_en": "Contrast OLTP and OLAP workloads and state the ideal table design for each. (Less than 6 sentences)",
            "prompt_zh": "对比 OLTP 与 OLAP 两种工作负载的特点，并分别说明它们理想的表设计方案。（少于 6 句话）",
            "rubric_en": "Key points (4 marks):\n1. OLTP: daily operations, 1–5 records per transaction, millions of concurrent fast reads & writes.\n2. OLTP ideal design: normalized 3NF + indexes.\n3. OLAP: strategic analytics, fewer queries summarizing millions of records.\n4. OLAP ideal design: denormalized tables. Strictly < 6 sentences.",
            "rubric_zh": "踩分点（4 分）：\n1. OLTP：日常业务交易、每次 1–5 条记录、高并发快速读写。\n2. OLTP 理想设计：3NF 规范化 + 索引。\n3. OLAP：战略决策分析、查询少但汇总数百万条记录。\n4. OLAP 理想设计：反规范化表。严格少于 6 句。",
            "answer_en": "OLTP handles daily business operations such as checkout or ATM transactions, featuring millions of concurrent fast reads and writes on 1 to 5 records at a time. Its ideal design uses normalized 3NF tables with indexes to prevent anomalies and ensure fast lookups. In contrast, OLAP supports strategic decisions by running fewer queries that summarize millions of records, making denormalized tables ideal to avoid slow joins.",
            "answer_zh": "OLTP 处理结账或 ATM 等日常业务交易，特点是高并发快速读写每次 1 至 5 条记录。其理想设计是 3NF 规范化表配合索引，以消除异常并实现快速定位。相反，OLAP 支持战略决策分析，查询次数较少但每次汇总数百万条记录，因此适合采用反规范化表来避免慢连接。（共 3 句）",
            "explanation_en": "Directly from Exam Review Slide 10 (L05 P28).",
            "explanation_zh": "直接对应 Exam Review 第 10 页（L05 P28）。"
          },
          {
            "id": "ma_q14",
            "number": 14,
            "marks": 4,
            "part": "part2",
            "type": "open_ai",
            "maxSentences": 5,
            "prompt_en": "In MongoDB, when modeling a 1:N relationship, when should you embed sub-documents versus use references (and on which side should the reference be placed)? (Less than 6 sentences)",
            "prompt_zh": "在 MongoDB 中建模 1:N（一对多）关系时，什么时候应该使用嵌套子文档（Embedded），什么时候应该使用引用（Reference，且引用字段应放在哪一侧）？（少于 6 句话）",
            "rubric_en": "Key points (4 marks):\n1. Embed when the N side is small/bounded and frequently read together with the parent (single-query read).\n2. Reference when the N side grows without bound (unbounded) or shared parent data causes heavy duplication.\n3. Place the parent's `_id` reference inside the child document (child-side reference) to avoid an unbounded array on the parent.\n4. Strictly < 6 sentences.",
            "rubric_zh": "踩分点（4 分）：\n1. 当“多”的一侧数量有限（有上界）且常随父文档一起读取时，使用嵌套（单次查询读取）。\n2. 当“多”的一侧无界增长或共用父数据导致严重重复时，使用引用。\n3. 引用应把父 `_id` 放在子文档一侧，避免父文档数组无限膨胀。\n4. 严格少于 6 句。",
            "answer_en": "In MongoDB, you should embed a 1:N array of sub-documents when the child list is small, bounded, and frequently read together with the parent in a single query. When the 1:N relationship has unbounded growth or causes heavy duplication across records, referenced documents should be used instead. For unbounded 1:N links, store the parent's ID on the child document so the parent document does not grow endlessly.",
            "answer_zh": "在 MongoDB 中，当子列表数量有限且有上界、且常与父文档在一次查询中同时读取时，应嵌套子文档数组。当 1:N 联系存在无界增长或导致严重的数据重复时，则应改用引用文档。对于无界 1:N 关系，应把父文档的 ID 存储在子文档中，以免父文档数组无限膨胀。（共 3 句）",
            "explanation_en": "From L08 P15–17 (1:N Embedding vs. Referencing).",
            "explanation_zh": "对应第 8 章 P15–17：有界嵌套，无界引用且外键放子侧。"
          }
        ]
      },
      {
        "partId": "part3",
        "title_en": "Part 3: Application Questions (3 Questions · 54 Marks)",
        "title_zh": "第三部分：综合应用大题（3 题 × 18 分 = 54 分 · 规范化 + SQL 手推 + NoSQL 架构论证）",
        "desc_en": "Q15 and Q17 are open-ended design/justification questions (copy to AI for grading). Q16 contains 3 interactive SQL sub-cases with BOTH auto-grading and AI-copy support.",
        "desc_zh": "第 15 题（规范化）与第 17 题（NoSQL 架构选型）支持一键复制给 AI 批改；第 16 题（SQL 查询执行）分为 3 个小题，每小题 6 分，支持在线填表**当场自动判分**！",
        "marks": 54,
        "questions": [
          {
            "id": "ma_q15",
            "number": 15,
            "marks": 18,
            "part": "part3",
            "type": "open_ai",
            "prompt_en": "Application 1 — Relational Database Normalization (18 Marks)\n\nA university tracks student registrations for career workshops in one spreadsheet `WORKSHOP_SHEET`:\nColumns: `student_id, student_name, dept_id, dept_building, workshops_list` (e.g., for student `S01` (`Mei`, `D1`, `MB`), `workshops_list` stores `'W01: CV Clinic (Room 201, Score 9); W02: SQL Lab (Room 305, Score 8)'`).\n\nBusiness rules:\n- Each `student_id` has one `student_name` and belongs to one `dept_id`.\n- Each `dept_id` is located in one `dept_building`.\n- Each `workshop_id` has one `workshop_title` and one `room_no`.\n- A student can attend many workshops, and each `(student_id, workshop_id)` attendance receives one `feedback_score`.\n\nTasks (Answer in English):\n(a) Explain why `WORKSHOP_SHEET` violates 1NF, and write the 1NF relation schema with its composite primary key. (4 marks)\n(b) List all non-trivial functional dependencies (FDs) in the 1NF table. (4 marks)\n(c) Decompose the 1NF relation into 2NF, explicitly identifying which partial dependencies were removed. (5 marks)\n(d) Decompose further into 3NF, explicitly identifying the transitive dependency removed, and state the final 3NF schemas with PKs (underlined or `[PK]`) and FKs (`-> Parent`). (5 marks)",
            "prompt_zh": "应用大题 1 —— 关系数据库规范化（18 分）\n\n某大学用一张汇总表 `WORKSHOP_SHEET` 记录学生参加职业工作坊的情况：列包括 `student_id, student_name, dept_id, dept_building, workshops_list`（例如学生 `S01` 的 `workshops_list` 单元格里塞着多门工作坊名称、教室和评分）。\n\n业务规则：\n- 每个 `student_id` 对应唯一 `student_name` 和唯一 `dept_id`。\n- 每个 `dept_id` 位于唯一 `dept_building`。\n- 每个 `workshop_id` 对应唯一 `workshop_title` 和 `room_no`。\n- 每位学生可参加多个工作坊，每个 `(student_id, workshop_id)` 组合有一条 `feedback_score`。\n\n答题要求（需用英文作答）：\n(a) 说明为何原表违反 1NF，并写出达到 1NF 的关系模式及其复合主键。（4 分）\n(b) 列出 1NF 表中的所有非平凡函数依赖（FDs）。（4 分）\n(c) 拆解到 2NF，明确指出消除了哪些部分依赖。（5 分）\n(d) 继续拆解到 3NF，明确指出消除了哪条传递依赖，并写出最终 3NF 所有表结构（标明 PK 与 FK）。（5 分）",
            "rubric_en": "Marking Rubric (18 Marks):\n(a) 4 marks: States `workshops_list` packs multiple values/repeating groups into one cell (non-atomic). 1NF schema: `WORKSHOP_REG(student_id [PK], workshop_id [PK], student_name, dept_id, dept_building, workshop_title, room_no, feedback_score)`.\n(b) 4 marks: `(student_id, workshop_id) -> feedback_score`; `student_id -> student_name, dept_id, dept_building`; `dept_id -> dept_building`; `workshop_id -> workshop_title, room_no`.\n(c) 5 marks: Removes partial dependencies on `student_id` and `workshop_id` into:\n- `STUDENT(student_id [PK], student_name, dept_id, dept_building)`\n- `WORKSHOP(workshop_id [PK], workshop_title, room_no)`\n- `REGISTRATION(student_id [PK, FK -> STUDENT], workshop_id [PK, FK -> WORKSHOP], feedback_score)`\n(d) 5 marks: Removes transitive dependency `student_id -> dept_id -> dept_building` from `STUDENT`:\n- `DEPARTMENT(dept_id [PK], dept_building)`\n- `STUDENT(student_id [PK], student_name, dept_id [FK -> DEPARTMENT])`\n- `WORKSHOP(workshop_id [PK], workshop_title, room_no)`\n- `REGISTRATION(student_id [PK, FK -> STUDENT], workshop_id [PK, FK -> WORKSHOP], feedback_score)`",
            "rubric_zh": "评分标准（18 分）：\n(a) 4 分：指出单格塞入多值（非原子）违反 1NF；写出包含 `(student_id, workshop_id)` 复合主键的 1NF 表。\n(b) 4 分：准确写出 4 组函数依赖。\n(c) 5 分：正确消除基于 `student_id` 和 `workshop_id` 的部分依赖，拆出 `STUDENT`、`WORKSHOP`、`REGISTRATION`。\n(d) 5 分：正确识别并消除传递依赖 `student_id -> dept_id -> dept_building`，输出最终 4 张 3NF 表及完整 PK/FK 标注。",
            "answer_en": "(a) `WORKSHOP_SHEET` violates 1NF because `workshops_list` packs multiple workshop records into a single cell (non-atomic repeating group). Flattening to one student-workshop pair per row gives 1NF:\n`WORKSHOP_REG(student_id [PK], workshop_id [PK], student_name, dept_id, dept_building, workshop_title, room_no, feedback_score)`.\n\n(b) Functional Dependencies:\n- `(student_id, workshop_id) -> feedback_score`\n- `student_id -> student_name, dept_id, dept_building`\n- `dept_id -> dept_building`\n- `workshop_id -> workshop_title, room_no`\n\n(c) 2NF Decomposition (removing partial dependencies where `student_name, dept_id, dept_building` depend only on `student_id`, and `workshop_title, room_no` depend only on `workshop_id`):\n- `STUDENT(student_id [PK], student_name, dept_id, dept_building)`\n- `WORKSHOP(workshop_id [PK], workshop_title, room_no)`\n- `REGISTRATION(student_id [PK, FK -> STUDENT], workshop_id [PK, FK -> WORKSHOP], feedback_score)`\n\n(d) 3NF Decomposition (removing the transitive dependency `student_id -> dept_id -> dept_building` where non-key `dept_building` depends on non-key `dept_id`):\n1. `DEPARTMENT(dept_id [PK], dept_building)`\n2. `STUDENT(student_id [PK], student_name, dept_id [FK -> DEPARTMENT])`\n3. `WORKSHOP(workshop_id [PK], workshop_title, room_no)`\n4. `REGISTRATION(student_id [PK, FK -> STUDENT], workshop_id [PK, FK -> WORKSHOP], feedback_score)`",
            "answer_zh": "(a) `WORKSHOP_SHEET` 将多个工作坊塞进同一个单元格（非原子），违反 1NF；拆平后每行对应一条 `(student_id, workshop_id)` 报名记录。\n(b) 列出 4 组函数依赖（含复合键决定 `feedback_score`、`student_id` 决定学生及系信息、`dept_id` 决定大楼、`workshop_id` 决定标题与教室）。\n(c) 消除对 `student_id` 和 `workshop_id` 的部分依赖，拆成 `STUDENT`、`WORKSHOP`、`REGISTRATION` 三张表。\n(d) 消除 `STUDENT` 中的传递依赖 `student_id -> dept_id -> dept_building`，拆出 `DEPARTMENT` 表，最终得到 4 张 3NF 表。",
            "explanation_en": "Follows the exact 1NF -> 2NF -> 3NF pipeline from Exam Review Slide 9 and L05.",
            "explanation_zh": "严格按 Exam Review 第 9 页的 1NF → 2NF → 3NF 流水线推进，每一步只需盯紧“单格原子 → 消除部分依赖 → 消除传递依赖”。"
          },
          {
            "id": "ma_q16",
            "number": 16,
            "marks": 18,
            "part": "part3",
            "type": "sql_bundle",
            "prompt_en": "Application 2 — SQL Query Execution (18 Marks total: 3 sub-cases × 6 Marks)\n\nFor each sub-case below, trace the SQL query against the given input table and fill in the exact output table (column names and row values). Respect row order when `ORDER BY` is present.",
            "prompt_zh": "应用大题 2 —— SQL 查询执行结果手推（共 18 分：3 个小题 × 6 分）\n\n请根据每个小题给出的输入表与 SQL 语句，手推查询结果并填入下方交互式结果表（列名与各行数值）。如果包含 `ORDER BY`，请严格按排序顺序填写；填写后可点击「检查本小题」立即判分！",
            "answer_en": "See individual sub-cases (a), (b), and (c) below.",
            "answer_zh": "标准输出表及逐步执行解析见下方 (a)、(b)、(c) 各小题。",
            "explanation_en": "Trace each query in SQL logical order: FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY -> LIMIT/OFFSET.",
            "explanation_zh": "牢记逻辑执行顺序：FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT/OFFSET。",
            "subcases": [
              {
                "id": "ma_q16_a",
                "label": "16(a)",
                "marks": 6,
                "prompt_en": "Sub-case (a): Filtering with AND, BETWEEN, ORDER BY, and LIMIT (6 Marks)",
                "prompt_zh": "小题 (a)：使用 AND、BETWEEN（含边界）、ORDER BY 与 LIMIT 过滤排序（6 分）",
                "inputTables": [
                  {
                    "tableName": "book",
                    "columns": [
                      "book_id",
                      "title",
                      "category",
                      "price"
                    ],
                    "rows": [
                      [
                        1,
                        "Data Basics",
                        "Business",
                        95
                      ],
                      [
                        2,
                        "Python Intro",
                        "Coding",
                        120
                      ],
                      [
                        3,
                        "SQL Mastery",
                        "Business",
                        150
                      ],
                      [
                        4,
                        "Finance 101",
                        "Business",
                        70
                      ],
                      [
                        5,
                        "AI Strategy",
                        "Business",
                        130
                      ],
                      [
                        6,
                        "Cloud Guide",
                        "Tech",
                        110
                      ]
                    ]
                  }
                ],
                "sql": "SELECT title, price\nFROM book\nWHERE category = 'Business'\n  AND price BETWEEN 80 AND 150\nORDER BY price DESC\nLIMIT 2;",
                "expectedResult": {
                  "columns": [
                    "title",
                    "price"
                  ],
                  "rows": [
                    [
                      "SQL Mastery",
                      150
                    ],
                    [
                      "AI Strategy",
                      130
                    ]
                  ],
                  "orderSensitive": true
                },
                "answer_en": "Columns: title, price\nRow 1: SQL Mastery | 150\nRow 2: AI Strategy | 130",
                "answer_zh": "列名：title, price\n第 1 行：SQL Mastery | 150\n第 2 行：AI Strategy | 130",
                "explanation_en": "1) `WHERE` keeps Business books priced between 80 and 150 inclusive: Data Basics (95), SQL Mastery (150), AI Strategy (130). (Finance 101 is 70 < 80; Python Intro & Cloud Guide are not Business.)\n2) `ORDER BY price DESC` puts 150 first, then 130, then 95.\n3) `LIMIT 2` keeps the top 2 rows.",
                "explanation_zh": "1) `WHERE` 留下 `category = 'Business'` 且价格在 `[80, 150]` 闭区间内的 3 本书：Data Basics (95)、SQL Mastery (150)、AI Strategy (130)（注意 `BETWEEN` 包含 150，Finance 101=70 被淘汰）。\n2) 按 `price DESC` 降序：150 → 130 → 95。\n3) `LIMIT 2` 取前两行。"
              },
              {
                "id": "ma_q16_b",
                "label": "16(b)",
                "marks": 6,
                "prompt_en": "Sub-case (b): IS NULL, ORDER BY ASC, and LIMIT with OFFSET (6 Marks)",
                "prompt_zh": "小题 (b)：IS NULL 空值判断、升序排列与 LIMIT + OFFSET 分页（6 分）",
                "inputTables": [
                  {
                    "tableName": "delivery",
                    "columns": [
                      "order_id",
                      "customer",
                      "fee",
                      "delivered_date"
                    ],
                    "rows": [
                      [
                        101,
                        "Amy",
                        25,
                        null
                      ],
                      [
                        102,
                        "Ben",
                        40,
                        "2026-11-01"
                      ],
                      [
                        103,
                        "Chloe",
                        30,
                        null
                      ],
                      [
                        104,
                        "Dan",
                        15,
                        null
                      ],
                      [
                        105,
                        "Eva",
                        50,
                        "2026-11-02"
                      ]
                    ]
                  }
                ],
                "sql": "SELECT order_id, customer, fee\nFROM delivery\nWHERE delivered_date IS NULL\nORDER BY order_id ASC\nLIMIT 2 OFFSET 1;",
                "expectedResult": {
                  "columns": [
                    "order_id",
                    "customer",
                    "fee"
                  ],
                  "rows": [
                    [
                      103,
                      "Chloe",
                      30
                    ],
                    [
                      104,
                      "Dan",
                      15
                    ]
                  ],
                  "orderSensitive": true
                },
                "answer_en": "Columns: order_id, customer, fee\nRow 1: 103 | Chloe | 30\nRow 2: 104 | Dan | 15",
                "answer_zh": "列名：order_id, customer, fee\n第 1 行：103 | Chloe | 30\n第 2 行：104 | Dan | 15",
                "explanation_en": "1) `WHERE delivered_date IS NULL` keeps orders 101, 103, 104.\n2) `ORDER BY order_id ASC` orders them: 101, 103, 104.\n3) `LIMIT 2 OFFSET 1` skips the first row (101) and returns the next 2 rows (103 and 104).",
                "explanation_zh": "1) `IS NULL` 保留未送达的 101、103、104。\n2) 按 `order_id ASC` 升序为 101, 103, 104。\n3) `OFFSET 1` 跳过第 1 行（101），`LIMIT 2` 取接下来的 2 行（103 与 104）。"
              },
              {
                "id": "ma_q16_c",
                "label": "16(c)",
                "marks": 6,
                "prompt_en": "Sub-case (c): GROUP BY, COUNT, SUM, HAVING, and ORDER BY (6 Marks)",
                "prompt_zh": "小题 (c)：GROUP BY 分组聚合、HAVING 分组过滤与排序（6 分）",
                "inputTables": [
                  {
                    "tableName": "sales",
                    "columns": [
                      "sale_id",
                      "branch",
                      "amount"
                    ],
                    "rows": [
                      [
                        1,
                        "Central",
                        300
                      ],
                      [
                        2,
                        "Central",
                        250
                      ],
                      [
                        3,
                        "TuenMun",
                        200
                      ],
                      [
                        4,
                        "TuenMun",
                        150
                      ],
                      [
                        5,
                        "Shatin",
                        400
                      ],
                      [
                        6,
                        "Shatin",
                        200
                      ]
                    ]
                  }
                ],
                "sql": "SELECT branch, COUNT(*) AS order_cnt, SUM(amount) AS total_sales\nFROM sales\nGROUP BY branch\nHAVING SUM(amount) >= 500\nORDER BY total_sales DESC;",
                "expectedResult": {
                  "columns": [
                    "branch",
                    "order_cnt",
                    "total_sales"
                  ],
                  "rows": [
                    [
                      "Shatin",
                      2,
                      600
                    ],
                    [
                      "Central",
                      2,
                      550
                    ]
                  ],
                  "orderSensitive": true
                },
                "answer_en": "Columns: branch, order_cnt, total_sales\nRow 1: Shatin | 2 | 600\nRow 2: Central | 2 | 550",
                "answer_zh": "列名：branch, order_cnt, total_sales\n第 1 行：Shatin | 2 | 600\n第 2 行：Central | 2 | 550",
                "explanation_en": "1) `GROUP BY branch` forms 3 groups: Central (count=2, sum=550), TuenMun (count=2, sum=350), Shatin (count=2, sum=600).\n2) `HAVING SUM(amount) >= 500` drops TuenMun (350).\n3) `ORDER BY total_sales DESC` puts Shatin (600) before Central (550).",
                "explanation_zh": "1) 按分店分组：Central（2 笔，总额 550）、TuenMun（2 笔，总额 350）、Shatin（2 笔，总额 600）。\n2) `HAVING SUM(amount) >= 500` 过滤掉 TuenMun。\n3) 按 `total_sales DESC` 降序排列，Shatin 在前、Central 在后。"
              }
            ]
          },
          {
            "id": "ma_q17",
            "number": 17,
            "marks": 18,
            "part": "part3",
            "type": "open_ai",
            "prompt_en": "Application 3 — NoSQL Database Selection & Architectural Justification (18 Marks)\n\nScenario: **LingnanMart** is building a new online shopping platform with three core modules:\n1. **Module A (Order & Payment Ledger):** Processes customer orders, payments, and inventory stock deductions where zero overselling or missing balances are allowed, plus monthly `SUM`/`GROUP BY` revenue reports.\n2. **Module B (Product Catalog):** Stores tens of thousands of products across clothing, electronics, and snacks; each category has completely different attributes, and product pages need to load one whole item record (including its few bounded specification tags) in a single fast read.\n3. **Module C (Fraud Ring Detection):** Before approving high-value vouchers, the system must check in milliseconds whether an applicant connects to a known fraudster within 1 to 4 hops via shared phones, devices, or referral links.\n\nTasks (Answer in English):\n(a) Recommend the best database model/engine for EACH module (A, B, and C), explaining how each engine matches that module's data shape and query pattern. (9 marks)\n(b) Explain why a single Relational SQL database alone struggles with Modules B and C. (5 marks)\n(c) Discuss one practical architectural trade-off or modeling rule for Module B (e.g., Embedded vs. Referenced or BASE consistency) and one limitation of the engine chosen for Module C. (4 marks)",
            "prompt_zh": "应用大题 3 —— NoSQL 数据库选型与架构论证（18 分）\n\n业务场景：**LingnanMart** 正在搭建一个全新电商平台，包含三大核心模块：\n1. **模块 A（订单与支付账本）**：处理下单、支付和库存扣减，绝对不允许超卖或账目出错，且需要按月做 `SUM`/`GROUP BY` 营收报表。\n2. **模块 B（商品目录）**：存放服装、电子产品、零食等数万件商品；不同品类属性差异极大，且商品详情页需要在一次快速读取中加载整件商品（含少量有界规格标签）。\n3. **模块 C（欺诈团伙识别）**：审批高额优惠券前，系统必须在毫秒级检查申请人是否通过共享手机号、设备或邀请链接在 1 到 4 跳内连接到已知欺诈账号。\n\n答题要求（需用英文作答）：\n(a) 分别为模块 A、B、C 推荐最合适的数据库类型/引擎，并结合数据形态与查询方式说明理由。（9 分）\n(b) 说明为什么仅靠单一关系型 SQL 数据库难以胜任模块 B 和模块 C。（5 分）\n(c) 讨论模块 B 的一项实际架构权衡或建模规则（如嵌套 vs. 引用、或 BASE 一致性），以及模块 C 所选数据库的一项局限性。（4 分）",
            "rubric_en": "Marking Rubric (18 Marks):\n(a) 9 marks (3 each): Module A -> Relational SQL (PostgreSQL) for strict ACID, immediate consistency, normalized tables, and exact GROUP BY reports. Module B -> Document DB (MongoDB) for schema-on-read flexible JSON/BSON documents and single-query reads. Module C -> Graph DB (Neo4j) for nodes/directed edges and millisecond multi-hop path traversal via Cypher.\n(b) 5 marks: SQL struggles on Module B due to rigid schema-on-write across diverse categories (many NULL columns or complex EAV); SQL struggles on Module C because each hop requires another slow multi-table JOIN.\n(c) 4 marks (2+2): Module B trade-off: Embed bounded specs/tags for 1-read speed, use child-side references for unbounded lists (e.g., thousands of reviews/orders), and manage BASE eventual consistency vs. ACID. Module C limit: Graph DBs have fewer query standards (Cypher vs RDF) and are slower than SQL for bulk SUM/GROUP BY table summaries.",
            "rubric_zh": "评分标准（18 分）：\n(a) 9 分：模块 A 选关系型 SQL（ACID + 强一致 + 报表）；模块 B 选 MongoDB 文档库（读时模式 + JSON 灵活属性 + 单次读整条）；模块 C 选 Neo4j 图数据库（节点/边 + 多跳路径毫秒查询）。\n(b) 5 分：单靠 SQL 在模块 B 面对不同品类属性会频繁改表或出现大量 NULL；在模块 C 面对 1–4 跳查询需要多次昂贵的跨表 JOIN。\n(c) 4 分：模块 B 提及有界嵌套 vs 无界子侧引用或 BASE 权衡；模块 C 提及图数据库标准较少或不适合作全表汇总统计。",
            "answer_en": "(a) We recommend a polyglot persistence architecture:\n- **Module A (Orders & Payments): Relational SQL (PostgreSQL).** Data consists of structured, normalized tables requiring strict **ACID transactions**, **immediate consistency** to prevent overselling, and exact `SUM`/`GROUP BY` revenue reporting.\n- **Module B (Product Catalog): Document DB (MongoDB).** Products have diverse, evolving attributes across categories; MongoDB uses **schema-on-read** to store each product as a self-contained **JSON/BSON document** so the product page retrieves the entire record in one fast read.\n- **Module C (Fraud Detection): Graph DB (Neo4j).** Fraud checks trace **1-to-4-hop paths** across users, phones, and devices; Neo4j stores entities as **nodes** and links as **directed edges**, traversing paths in milliseconds with **Cypher** pattern matching.\n\n(b) A single SQL database struggles with Module B because **schema-on-write** forces rigid columns across heterogeneous products (causing many empty NULLs or awkward schema changes). It struggles with Module C because checking 1–4 hops requires multiple expensive **SQL JOINs** across large tables, degrading performance as hop depth increases.\n\n(c) For Module B, small bounded specification tags should be **embedded** inside the product document for fast single reads, whereas **unbounded** lists (such as thousands of orders or reviews) should use **child-side references** to prevent bloated documents, while accepting MongoDB's **BASE** model (eventual consistency) rather than strict cross-node ACID. For Module C, Neo4j has fewer universal query standards than SQL and is slower at `SUM`/`GROUP BY` summary reports, so bulk financial totals should remain in SQL.",
            "answer_zh": "(a) 采用多模持久化架构：模块 A 选 PostgreSQL（ACID + 强一致防超卖 + 精确汇总报表）；模块 B 选 MongoDB（读时模式支持灵活商品属性，单次读整份 JSON 文档）；模块 C 选 Neo4j（节点与有向边直接存储关系，Cypher 毫秒遍历 1–4 跳欺诈链）。\n(b) 单靠 SQL 在模块 B 受限于写时模式刚性表结构，在模块 C 则因为多跳查询需要多层高代价 SQL JOIN。\n(c) 模块 B 应嵌套少量有界规格、将无界关联（如订单/海量评论）改为子侧引用，并接受 BASE 最终一致性；模块 C 的图库缺乏像 SQL 那样统一的标准且不擅长全表汇总，因此报表仍交由 SQL 处理。",
            "explanation_en": "Built directly from L08 (Embed vs Reference, BASE) and L09 P3, P12, P13, P19.",
            "explanation_zh": "紧扣第 8 章（嵌套 vs 引用、BASE）和第 9 章 P3/P12/P13/P19 核心对比矩阵。"
          }
        ]
      }
    ]
  },
  {
    "id": "mock_b",
    "title_en": "Mock Exam B — Full Simulation (100 Marks · AIBA Friendly)",
    "title_zh": "全真模拟试卷 B（满分 100 分 · 零基础友好版）",
    "subtitle_en": "Covers Scaling, Weak Entities, EER Constraints, Candidate Keys, 2NF/3NF, Indexing, SQL JOINs, and Digital Banking NoSQL Architecture.",
    "subtitle_zh": "与 A 卷考点互补：重点覆盖扩展方式、弱实体、EER 约束、候选码、索引取舍、2NF/3NF 医疗计费拆表、多表 SQL JOIN 与数字银行 AI 架构选型。",
    "durationMinutes": 120,
    "totalMarks": 100,
    "parts": [
      {
        "partId": "part1",
        "title_en": "Part 1: Multiple Choice Questions (10 Questions · 30 Marks)",
        "title_zh": "第一部分：单项选择题（10 题 × 3 分 = 30 分 · 支持当场自动判分）",
        "desc_en": "Choose the best answer for each question (3 marks each).",
        "desc_zh": "每题 3 分，共 30 分。作答后可立即点击「检查本题」或「提交全部客观题」查看正误与中英解析。",
        "marks": 30,
        "questions": [
          {
            "id": "mb_q1",
            "number": 1,
            "marks": 3,
            "part": "part1",
            "type": "mcq",
            "prompt_en": "Adding more server machines (nodes) to distribute data and workload across a cluster, rather than upgrading the CPU and RAM of a single server, is known as:",
            "prompt_zh": "通过增加更多服务器节点来分摊数据与工作负载（而不是升级单台服务器的 CPU 和内存），这种扩展方式称为：",
            "options": [
              {
                "key": "a",
                "text_en": "Vertical scaling (scale-up)",
                "text_zh": "纵向扩展 (Vertical scaling / scale-up)"
              },
              {
                "key": "b",
                "text_en": "Horizontal scaling (scale-out)",
                "text_zh": "横向扩展 (Horizontal scaling / scale-out)"
              },
              {
                "key": "c",
                "text_en": "Denormalization",
                "text_zh": "反规范化"
              },
              {
                "key": "d",
                "text_en": "Schema-on-write",
                "text_zh": "写时模式"
              }
            ],
            "correct": "b",
            "answer_en": "B. Horizontal scaling (scale-out)",
            "answer_zh": "B. 横向扩展 (Horizontal scaling / scale-out)",
            "explanation_en": "L01 P17: Horizontal scaling adds more nodes to distribute data and workload (a key strength of NoSQL); vertical scaling upgrades one machine.",
            "explanation_zh": "对应 L01 P17：加机器节点叫横向扩展（Scale-out），升级单机配置叫纵向扩展（Scale-up）。"
          },
          {
            "id": "mb_q2",
            "number": 2,
            "marks": 3,
            "part": "part1",
            "type": "mcq",
            "prompt_en": "In a university building database, `BUILDING` has unique `building_id`, while `ROOM` only has `room_no` (because both Building A and Building B have Room 101). When mapping `ROOM` to a relational table, what should its primary key be?",
            "prompt_zh": "在校园楼宇数据库中，`BUILDING` 有唯一的 `building_id`，而 `ROOM` 只有 `room_no`（因为 A 栋和 B 栋都有 101 室）。将弱实体 `ROOM` 映射为关系表时，其主键应当是什么？",
            "options": [
              {
                "key": "a",
                "text_en": "`room_no` alone",
                "text_zh": "仅 `room_no`"
              },
              {
                "key": "b",
                "text_en": "`building_id` alone",
                "text_zh": "仅 `building_id`"
              },
              {
                "key": "c",
                "text_en": "Composite key `(building_id, room_no)`",
                "text_zh": "复合主键 `(building_id, room_no)`"
              },
              {
                "key": "d",
                "text_en": "No primary key is needed for a weak entity",
                "text_zh": "弱实体不需要主键"
              }
            ],
            "correct": "c",
            "answer_en": "C. Composite key `(building_id, room_no)`",
            "answer_zh": "C. 复合主键 `(building_id, room_no)`",
            "explanation_en": "L02 P28 & L04 Rule 5: A weak entity borrows its owner's PK and combines it with its own partial key: `(Owner PK [PK, FK], Partial Key [PK])`.",
            "explanation_zh": "对应 L02 与 L04 规则 5：弱实体借用属主实体的主键与自身部分键共同组成复合主键。"
          },
          {
            "id": "mb_q3",
            "number": 3,
            "marks": 3,
            "part": "part1",
            "type": "mcq",
            "prompt_en": "In an EER diagram, `ACCOUNT` connects with a **double line** to a circle labeled **`d`**, branching into `CHECKING` and `SAVINGS`. What does this notation mean?",
            "prompt_zh": "在 EER 图中，`ACCOUNT` 用**双线**连向标有 **`d`** 的圆圈，下面分出 `CHECKING` 和 `SAVINGS` 两个子类。这表示什么约束？",
            "options": [
              {
                "key": "a",
                "text_en": "An account may be neither, and could be both at the same time.",
                "text_zh": "账户可以两者都不是，也可以同时是两者。"
              },
              {
                "key": "b",
                "text_en": "An account must be either CHECKING or SAVINGS, and cannot be both at the same time.",
                "text_zh": "账户必须是 CHECKING 或 SAVINGS 之一，且不能同时是两者。"
              },
              {
                "key": "c",
                "text_en": "An account must be either CHECKING or SAVINGS, and could be both.",
                "text_zh": "账户必须是两者之一，且允许同时兼属两者。"
              },
              {
                "key": "d",
                "text_en": "An account is optional and may belong to at most one subtype.",
                "text_zh": "账户可不属任何子类，至多属一个子类。"
              }
            ],
            "correct": "b",
            "answer_en": "B. An account must be either CHECKING or SAVINGS, and cannot be both at the same time.",
            "answer_zh": "B. 账户必须是两者之一（完全特化），且不能同时属于两者（不相交）。",
            "explanation_en": "L03 P17–19 & Quiz 2-1 Q2: Double line = Total specialization (must belong to at least one subtype); `d` = Disjoint (at most one subtype).",
            "explanation_zh": "对应 L03 与 Quiz 2-1 第 2 题：双线代表 Total（必属其一），`d` 代表 Disjoint（互斥不能兼得）。"
          },
          {
            "id": "mb_q4",
            "number": 4,
            "marks": 3,
            "part": "part1",
            "type": "mcq",
            "prompt_en": "Which statement about keys and integrity rules in the relational model is **TRUE**?",
            "prompt_zh": "关于关系模型中的键与完整性规则，下列哪项说法是**正确**的？",
            "options": [
              {
                "key": "a",
                "text_en": "A candidate key may include extra unnecessary columns as long as rows stay unique.",
                "text_zh": "只要行唯一，候选码可以包含多余的不必要列。"
              },
              {
                "key": "b",
                "text_en": "Entity integrity allows a primary key to contain `NULL` if it is unique.",
                "text_zh": "实体完整性允许主键在唯一的前提下包含 `NULL`。"
              },
              {
                "key": "c",
                "text_en": "A candidate key is a minimal set of attributes that uniquely identifies each tuple, and no PK column may be `NULL`.",
                "text_zh": "候选码是唯一标识元组的最小属性集合，且任何主键列都绝不能为 `NULL`。"
              },
              {
                "key": "d",
                "text_en": "Every foreign key must also be the primary key of its own table.",
                "text_zh": "每个外键都必须同时是本表的主键。"
              }
            ],
            "correct": "c",
            "answer_en": "C. A candidate key is a minimal set of attributes that uniquely identifies each tuple, and no PK column may be `NULL`.",
            "answer_zh": "C. 候选码是唯一标识元组的最小属性集合，且任何主键列都绝不能为 `NULL`。",
            "explanation_en": "L04 P11/P16 & Quiz 4 Q2/Q8/Q9: Candidate keys must be minimal (unlike superkeys); Entity Integrity forbids NULL in any PK column; FKs do not have to be PKs.",
            "explanation_zh": "对应 L04 与 Quiz 4：候选码强调“最小性”；实体完整性禁止主键出现 NULL；外键不一定是本表主键。"
          },
          {
            "id": "mb_q5",
            "number": 5,
            "marks": 3,
            "part": "part1",
            "type": "mcq",
            "prompt_en": "A gym member can book the same personal trainer on multiple different dates. A `SESSION` table stores `(member_id, trainer_id, session_date, duration_mins)`. Which primary key is most appropriate?",
            "prompt_zh": "某健身房会员可以在不同日期多次预约同一位私教。`SESSION` 表包含 `(member_id, trainer_id, session_date, duration_mins)`。最合适的主键是什么？",
            "options": [
              {
                "key": "a",
                "text_en": "`member_id`",
                "text_zh": "`member_id`"
              },
              {
                "key": "b",
                "text_en": "`(member_id, trainer_id)`",
                "text_zh": "`(member_id, trainer_id)`"
              },
              {
                "key": "c",
                "text_en": "`(member_id, trainer_id, session_date)`",
                "text_zh": "`(member_id, trainer_id, session_date)`"
              },
              {
                "key": "d",
                "text_en": "`duration_mins`",
                "text_zh": "`duration_mins`"
              }
            ],
            "correct": "c",
            "answer_en": "C. `(member_id, trainer_id, session_date)`",
            "answer_zh": "C. `(member_id, trainer_id, session_date)`",
            "explanation_en": "Quiz 4 Q6 pattern: Because the same member and trainer can meet on multiple dates, `(member_id, trainer_id)` alone would cause duplicate PK collisions; adding `session_date` makes each booking unique.",
            "explanation_zh": "对应 Quiz 4 第 6 题原题思路：同一对会员和私教可在不同日期多次上课，因此必须把 `session_date` 加入复合主键。"
          },
          {
            "id": "mb_q6",
            "number": 6,
            "marks": 3,
            "part": "part1",
            "type": "mcq",
            "prompt_en": "Consider `ORDER_ITEM(order_id, product_id, product_name, qty)` with primary key `(order_id, product_id)` and `product_id -> product_name`. Which normal form is violated?",
            "prompt_zh": "考虑关系 `ORDER_ITEM(order_id, product_id, product_name, qty)`，主键为 `(order_id, product_id)`，且存在 `product_id -> product_name`。该表违反了哪个范式？",
            "options": [
              {
                "key": "a",
                "text_en": "1NF",
                "text_zh": "第一范式 (1NF)"
              },
              {
                "key": "b",
                "text_en": "2NF",
                "text_zh": "第二范式 (2NF)"
              },
              {
                "key": "c",
                "text_en": "3NF only (already in 2NF)",
                "text_zh": "仅违反 3NF（已满足 2NF）"
              },
              {
                "key": "d",
                "text_en": "No normal form is violated",
                "text_zh": "未违反任何范式"
              }
            ],
            "correct": "b",
            "answer_en": "B. 2NF",
            "answer_zh": "B. 第二范式 (2NF)",
            "explanation_en": "L05 P17–19 & Quiz 5 Q9: `product_name` is a non-key attribute depending on only part (`product_id`) of the composite key `(order_id, product_id)`, which is a partial dependency violating 2NF.",
            "explanation_zh": "对应 L05 与 Quiz 5 第 9 题：非主属性 `product_name` 只依赖复合主键的一部分 `product_id`，属于部分依赖，违反 2NF。"
          },
          {
            "id": "mb_q7",
            "number": 7,
            "marks": 3,
            "part": "part1",
            "type": "mcq",
            "prompt_en": "A table of 10 million `USER` rows has columns `(user_id, email, gender, status)`. On which column should you **SKIP** adding a B-Tree index, and why?",
            "prompt_zh": "一张千万级 `USER` 表有 `(user_id, email, gender, status)` 四列。在哪一列上最应该**避免**创建 B-Tree 索引，为什么？",
            "options": [
              {
                "key": "a",
                "text_en": "`email`, because unique values slow down B-Tree lookups",
                "text_zh": "`email`，因为唯一值会拖慢索引查找"
              },
              {
                "key": "b",
                "text_en": "`gender`, because it has many repeated values and extra indexes slow down inserts/updates",
                "text_zh": "`gender`，因为大量重复值建索引收益极低，且会拖慢插入与更新"
              },
              {
                "key": "c",
                "text_en": "`user_id`, because primary keys cannot be indexed",
                "text_zh": "`user_id`，因为主键不能建索引"
              },
              {
                "key": "d",
                "text_en": "`email`, because indexes only work on numeric columns",
                "text_zh": "`email`，因为索引只支持数值列"
              }
            ],
            "correct": "b",
            "answer_en": "B. `gender`, because it has many repeated values and extra indexes slow down inserts/updates",
            "answer_zh": "B. `gender`，因为重复值太多导致索引过滤效果差，且额外索引会拖慢写入操作",
            "explanation_en": "L05 P26: Index unique/rare frequently queried columns like `email`; skip low-cardinality repeated columns like `gender` or `status` because scanning is just as fast and indexes add write overhead.",
            "explanation_zh": "对应 L05 P26：高区分度且常查的 `email` 适合建索引；低基数重复值列 `gender` 建索引意义不大反而拖慢增改。"
          },
          {
            "id": "mb_q8",
            "number": 8,
            "marks": 3,
            "part": "part1",
            "type": "mcq",
            "prompt_en": "Why does `SELECT price * 1.1 AS new_price FROM product WHERE new_price > 100;` fail in SQL, whereas `ORDER BY new_price DESC` succeeds?",
            "prompt_zh": "为什么在 SQL 中写 `SELECT price * 1.1 AS new_price FROM product WHERE new_price > 100;` 会报错，而把 `new_price` 放到 `ORDER BY new_price DESC` 却能成功？",
            "options": [
              {
                "key": "a",
                "text_en": "`WHERE` runs before `SELECT`, so `new_price` does not exist yet during `WHERE`; `ORDER BY` runs after `SELECT`.",
                "text_zh": "`WHERE` 在 `SELECT` 之前执行，此时别名尚未生成；而 `ORDER BY` 在 `SELECT` 之后执行。"
              },
              {
                "key": "b",
                "text_en": "`WHERE` does not support numeric comparisons.",
                "text_zh": "`WHERE` 不支持数值比较。"
              },
              {
                "key": "c",
                "text_en": "`ORDER BY` runs first in every SQL query.",
                "text_zh": "`ORDER BY` 在所有 SQL 中最先执行。"
              },
              {
                "key": "d",
                "text_en": "Column aliases can only be used with `GROUP BY`.",
                "text_zh": "列别名只能和 `GROUP BY` 一起使用。"
              }
            ],
            "correct": "a",
            "answer_en": "A. `WHERE` runs before `SELECT`, so `new_price` does not exist yet during `WHERE`; `ORDER BY` runs after `SELECT`.",
            "answer_zh": "A. `WHERE` 在 `SELECT` 之前执行，此时 `new_price` 别名还不存在；`ORDER BY` 在 `SELECT` 之后执行，因此可用别名。",
            "explanation_en": "L06 P19 & P24: Logical order is FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> DISTINCT -> ORDER BY -> LIMIT.",
            "explanation_zh": "对应 L06 P19 与 P24：SQL 逻辑执行顺序决定了 `SELECT` 定义的别名仅对后面的 `ORDER BY` 可见，对前面的 `WHERE`/`HAVING` 不可见。"
          },
          {
            "id": "mb_q9",
            "number": 9,
            "marks": 3,
            "part": "part1",
            "type": "mcq",
            "prompt_en": "In MongoDB, a SQL `Table` corresponds to a ______, a SQL `Row` corresponds to a ______, and distributed NoSQL systems commonly trade strict ACID for availability under the ______ model.",
            "prompt_zh": "在 MongoDB 中，关系库的 `Table` 对应 ______，`Row` 对应 ______，而分布式 NoSQL 通常以牺牲严格 ACID 换取高可用性，遵循 ______ 模型。",
            "options": [
              {
                "key": "a",
                "text_en": "Document; Collection; ACID",
                "text_zh": "Document; Collection; ACID"
              },
              {
                "key": "b",
                "text_en": "Collection; Document; BASE",
                "text_zh": "Collection; Document; BASE"
              },
              {
                "key": "c",
                "text_en": "Index; Field; OLAP",
                "text_zh": "Index; Field; OLAP"
              },
              {
                "key": "d",
                "text_en": "Edge; Node; 3NF",
                "text_zh": "Edge; Node; 3NF"
              }
            ],
            "correct": "b",
            "answer_en": "B. Collection; Document; BASE",
            "answer_zh": "B. Collection（集合）; Document（文档）; BASE",
            "explanation_en": "L08 P5 & P10: Table -> Collection; Row -> Document (JSON/BSON); Distributed NoSQL follows BASE (Basically Available, Soft state, Eventually consistent).",
            "explanation_zh": "对应第 8 章 P5 与 P10：Table 对应 Collection，Row 对应 Document，一致性模型为 BASE。"
          },
          {
            "id": "mb_q10",
            "number": 10,
            "marks": 3,
            "part": "part1",
            "type": "mcq",
            "prompt_en": "Which statement describes an important **LIMITATION** of Vector Databases?",
            "prompt_zh": "下列哪项描述了向量数据库（Vector Database）的一项重要**局限性**？",
            "options": [
              {
                "key": "a",
                "text_en": "They cannot process text or image embeddings.",
                "text_zh": "它们无法处理文本或图片向量。"
              },
              {
                "key": "b",
                "text_en": "Approximate search can miss exact IDs (like `Order #8821`), and changing the AI embedding model requires re-embedding all data.",
                "text_zh": "近似检索可能会漏掉精确 ID（如 `Order #8821`），且更换 AI Embedding 模型必须全量重算向量。"
              },
              {
                "key": "c",
                "text_en": "They guarantee strict multi-table ACID accounting transactions.",
                "text_zh": "它们能保证严格的多表 ACID 账务事务。"
              },
              {
                "key": "d",
                "text_en": "They require zero memory (RAM) to index vectors.",
                "text_zh": "它们建立向量索引不需要消耗内存。"
              }
            ],
            "correct": "b",
            "answer_en": "B. Approximate search can miss exact IDs (like `Order #8821`), and changing the AI embedding model requires re-embedding all data.",
            "answer_zh": "B. 近似检索可能会漏掉精确 ID（如 `Order #8821`），且更换 Embedding 模型需全量重算向量。",
            "explanation_en": "L09 P18: Vector DBs return approximate results (can miss exact IDs), consume high RAM, are locked to one embedding model, and do not replace SQL for transactions or GROUP BY totals.",
            "explanation_zh": "对应 L09 P18：向量库的四大短板——近似结果易漏精确 ID、高内存开销、绑定单一模型、不适合事务/汇总。"
          }
        ]
      },
      {
        "partId": "part2",
        "title_en": "Part 2: Short Answer Questions (4 Questions · 16 Marks · < 6 Sentences Each)",
        "title_zh": "第二部分：简答题（4 题 × 4 分 = 16 分 · 每题必须少于 6 句话 · AI 批改）",
        "desc_en": "Answer in English using LESS THAN 6 sentences per question. Use the live sentence counter and copy to AI for grading.",
        "desc_zh": "请用英文作答，每题严格少于 6 句话！页面提供实时句数统计与「一键复制给 AI 批改」按钮。",
        "marks": 16,
        "questions": [
          {
            "id": "mb_q11",
            "number": 11,
            "marks": 4,
            "part": "part2",
            "type": "open_ai",
            "maxSentences": 5,
            "prompt_en": "Explain the Three-Schema Architecture by briefly describing its three levels and overall purpose. (Less than 6 sentences)",
            "prompt_zh": "请简要描述三层模式架构（Three-Schema Architecture）的三个层级及其整体目的。（少于 6 句话）",
            "rubric_en": "Key points (4 marks):\n1. Purpose: separates user views, logical database design, and physical storage.\n2. External Schema: what specific users/groups see (multiple views).\n3. Conceptual Schema: overall logical structure (data, relationships, rules).\n4. Internal Schema: physical storage and access (files, indexes, partitions). Strictly < 6 sentences.",
            "rubric_zh": "踩分点（4 分）：\n1. 目的：分离用户视图、逻辑设计与物理存储。\n2. 外模式：特定用户可见视图（可多个）。\n3. 概念模式：整体逻辑结构（数据、联系、规则）。\n4. 内模式：物理存储与访问方式（文件、索引、分区）。严格少于 6 句。",
            "answer_en": "The three-schema architecture separates user views, logical database design, and physical storage. The External Schema defines what specific user groups can see through multiple tailored views, while the Conceptual Schema provides one unified logical structure of data, relationships, and rules. Finally, the Internal Schema defines how the DBMS physically stores and accesses data using files, indexes, and partitions.",
            "answer_zh": "三层模式架构分离了用户视图、逻辑数据库设计与物理存储。外模式通过多个定制视图定义特定用户组能看到的内容，而概念模式提供包含数据、关系与规则的统一逻辑结构。最后，内模式定义 DBMS 如何利用文件、索引与分区在物理层面存储和访问数据。（共 3 句）",
            "explanation_en": "Directly from Exam Review Slide 6.",
            "explanation_zh": "直接对应 Exam Review 第 6 页。"
          },
          {
            "id": "mb_q12",
            "number": 12,
            "marks": 4,
            "part": "part2",
            "type": "open_ai",
            "maxSentences": 5,
            "prompt_en": "Define Functional Dependency (X -> Y) and explain why it is non-reversible using a concrete example. (Less than 6 sentences)",
            "prompt_zh": "定义函数依赖 (X -> Y)，并结合一个具体例子说明为什么它是不可逆的（non-reversible）。（少于 6 句话）",
            "rubric_en": "Key points (4 marks):\n1. Definition: knowing X determines exactly one value of Y (rows with same X must have same Y).\n2. Non-reversible: X -> Y does NOT mean Y -> X.\n3. Concrete example (e.g., `student_id -> student_name` holds, but `student_name -> student_id` fails when two students share a name). Strictly < 6 sentences.",
            "rubric_zh": "踩分点（4 分）：\n1. 定义：已知 X 决定唯一 Y（相同 X 必有相同 Y）。\n2. 不可逆：X -> Y 不意味着 Y -> X。\n3. 举例（如学号决定姓名，但重名导致姓名不能决定学号）。严格少于 6 句。",
            "answer_en": "A Functional Dependency (X -> Y) means that each value of attribute X determines exactly one value of Y, so any two rows with the same X must have the same Y. However, an FD is non-reversible, meaning X -> Y does not imply Y -> X. For example, `student_id -> student_name` is valid because each ID belongs to one student, whereas `student_name -> student_id` fails because multiple students can share the same name.",
            "answer_zh": "函数依赖 (X -> Y) 表示属性 X 的每个取值唯一决定 Y 的唯一取值，即具有相同 X 的两行必须具有相同的 Y。但函数依赖是不可逆的，即 X -> Y 不推出 Y -> X。例如 `student_id -> student_name` 成立，因为每个学号只对应一名学生；但因为可能存在重名学生，`student_name -> student_id` 不成立。（共 3 句）",
            "explanation_en": "Directly from Exam Review Slide 8.",
            "explanation_zh": "直接对应 Exam Review 第 8 页。"
          },
          {
            "id": "mb_q13",
            "number": 13,
            "marks": 4,
            "part": "part2",
            "type": "open_ai",
            "maxSentences": 5,
            "prompt_en": "Explain the difference between `WHERE` and `HAVING` in SQL by referring to the logical execution order of a query. (Less than 6 sentences)",
            "prompt_zh": "结合 SQL 查询的逻辑执行顺序，解释 `WHERE` 和 `HAVING` 的区别。（少于 6 句话）",
            "rubric_en": "Key points (4 marks):\n1. Logical order: FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY -> LIMIT.\n2. `WHERE` runs before `GROUP BY` and filters individual raw rows (cannot use aggregates).\n3. `HAVING` runs after `GROUP BY` and filters aggregated groups (can use `SUM`/`COUNT`, etc.). Strictly < 6 sentences.",
            "rubric_zh": "踩分点（4 分）：\n1. 写出核心逻辑执行顺序（WHERE 在 GROUP BY 前，HAVING 在 GROUP BY 后）。\n2. WHERE 过滤单行原始数据，不能使用聚合函数。\n3. HAVING 过滤分组后的聚合结果。严格少于 6 句。",
            "answer_en": "In SQL's logical execution order (`FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY`), `WHERE` executes before `GROUP BY` whereas `HAVING` executes after `GROUP BY`. Therefore, `WHERE` filters individual rows before grouping and cannot contain aggregate functions like `SUM` or `COUNT`. In contrast, `HAVING` filters whole groups created by `GROUP BY` based on aggregated values.",
            "answer_zh": "在 SQL 逻辑执行顺序（`FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY`）中，`WHERE` 在 `GROUP BY` 之前执行，而 `HAVING` 在 `GROUP BY` 之后执行。因此，`WHERE` 在分组前过滤单个原始行，不能使用 `SUM` 或 `COUNT` 等聚合函数。相反，`HAVING` 基于聚合结果过滤分组后的整组数据。（共 3 句）",
            "explanation_en": "From L06 P23–24.",
            "explanation_zh": "对应第 6 章 P23–24。"
          },
          {
            "id": "mb_q14",
            "number": 14,
            "marks": 4,
            "part": "part2",
            "type": "open_ai",
            "maxSentences": 5,
            "prompt_en": "Why do distributed NoSQL databases relax strict ACID in favor of BASE, and what does BASE stand for? (Less than 6 sentences)",
            "prompt_zh": "为什么分布式 NoSQL 数据库会放宽严格的 ACID 而采用 BASE 模型？请写出 BASE 三个字母的含义。（少于 6 句话）",
            "rubric_en": "Key points (4 marks):\n1. Reason: Strict ACID cross-node locking hurts horizontal scaling and availability across distributed clusters.\n2. BASE = Basically Available, Soft state, Eventually consistent.\n3. Meaning: system responds at all times and replicas sync over time, trading immediate consistency for scalability/availability. Strictly < 6 sentences.",
            "rubric_zh": "踩分点（4 分）：\n1. 原因：跨节点严格 ACID 同步锁限制横向扩展与高可用性。\n2. 写出 BASE 全称：Basically Available（基本可用）、Soft State（软状态）、Eventually Consistent（最终一致）。\n3. 说明以即时强一致换取扩展性与高可用。严格少于 6 句。",
            "answer_en": "Distributed NoSQL databases relax strict ACID because synchronous cross-node locking slows down horizontal scaling and reduces availability across clusters. Instead, they follow BASE, which stands for Basically Available, Soft state, and Eventually consistent. This allows the system to always respond to requests while background replication synchronizes all replicas over time.",
            "answer_zh": "分布式 NoSQL 放宽严格 ACID 是因为跨节点同步锁会阻碍集群横向扩展并降低可用性。相反，它们采用 BASE 模型，即基本可用 (Basically Available)、软状态 (Soft state) 和最终一致 (Eventually consistent)。这使得系统能始终响应请求，同时在后台异步复制后让所有副本最终达成一致。（共 3 句）",
            "explanation_en": "From L01 P17 & L08 P4–5.",
            "explanation_zh": "对应第 1 章 P17 与第 8 章 P4–5。"
          }
        ]
      },
      {
        "partId": "part3",
        "title_en": "Part 3: Application Questions (3 Questions · 54 Marks)",
        "title_zh": "第三部分：综合应用大题（3 题 × 18 分 = 54 分 · 规范化 + SQL 手推 + NoSQL 架构论证）",
        "desc_en": "Q15 and Q17 are open-ended design/justification questions (copy to AI for grading). Q16 contains 3 interactive SQL sub-cases with BOTH auto-grading and AI-copy support.",
        "desc_zh": "第 15 题与第 17 题支持一键复制给 AI 批改；第 16 题包含 3 个 SQL 查表小题（含两表 `INNER JOIN` 与 `LEFT JOIN`），支持在线填表**当场自动判分**！",
        "marks": 54,
        "questions": [
          {
            "id": "mb_q15",
            "number": 15,
            "marks": 18,
            "part": "part3",
            "type": "open_ai",
            "prompt_en": "Application 1 — Relational Database Normalization (18 Marks)\n\nA dental clinic tracks billed treatments in a 1NF relation:\n`CLINIC_BILL(appt_id [PK], service_id [PK], appt_date, patient_id, patient_name, plan_id, plan_discount, service_name, std_fee, charged_fee)`\n\nBusiness rules:\n- Each `appt_id` has one `appt_date` and belongs to one `patient_id`.\n- Each `patient_id` has one `patient_name` and belongs to one insurance `plan_id`.\n- Each `plan_id` determines one `plan_discount`.\n- Each `service_id` has one `service_name` and one `std_fee`.\n- During an appointment, each `(appt_id, service_id)` item has one actual `charged_fee`.\n\nTasks (Answer in English):\n(a) State why `CLINIC_BILL` is already in 1NF, and give one concrete example of an Update Anomaly and a Delete Anomaly in this table. (4 marks)\n(b) List all functional dependencies (FDs) based on the rules above. (4 marks)\n(c) Decompose `CLINIC_BILL` to 2NF, naming the partial dependencies removed. (5 marks)\n(d) Decompose further to 3NF, naming all transitive dependencies removed, and write the final 3NF relational schemas with PKs and FKs. (5 marks)",
            "prompt_zh": "应用大题 1 —— 关系数据库规范化（18 分）\n\n某牙科诊所使用一张已满足 1NF 的计费表：\n`CLINIC_BILL(appt_id [PK], service_id [PK], appt_date, patient_id, patient_name, plan_id, plan_discount, service_name, std_fee, charged_fee)`\n\n业务规则：\n- 每次就诊 `appt_id` 有唯一 `appt_date` 并属于唯一 `patient_id`。\n- 每位患者 `patient_id` 有唯一 `patient_name` 并属于唯一保险方案 `plan_id`。\n- 每个 `plan_id` 决定唯一折扣率 `plan_discount`。\n- 每项服务 `service_id` 有唯一 `service_name` 和标准价格 `std_fee`。\n- 每次就诊的每项服务 `(appt_id, service_id)` 有唯一实收费用 `charged_fee`。\n\n答题要求（需用英文作答）：\n(a) 说明为何 `CLINIC_BILL` 已满足 1NF，并分别举出一个在该表下会发生“更新异常”和“删除异常”的具体例子。（4 分）\n(b) 根据业务规则列出全部函数依赖。（4 分）\n(c) 拆解到 2NF，说明消除了哪些部分依赖。（5 分）\n(d) 继续拆解到 3NF，说明消除了哪些传递依赖，并写出最终 3NF 所有表结构（标明 PK 与 FK）。（5 分）",
            "rubric_en": "Marking Rubric (18 Marks):\n(a) 4 marks: In 1NF because each cell holds one atomic value (one service per row). Update anomaly: changing `plan_discount` or `std_fee` requires updating many rows (inconsistency if missed). Delete anomaly: deleting the only appointment for a patient/service erases that patient, insurance plan, or service info.\n(b) 4 marks: `(appt_id, service_id) -> charged_fee`; `appt_id -> appt_date, patient_id, patient_name, plan_id, plan_discount`; `patient_id -> patient_name, plan_id, plan_discount`; `plan_id -> plan_discount`; `service_id -> service_name, std_fee`.\n(c) 5 marks: Remove partial dependencies on `appt_id` and `service_id`:\n- `APPOINTMENT(appt_id [PK], appt_date, patient_id, patient_name, plan_id, plan_discount)`\n- `SERVICE(service_id [PK], service_name, std_fee)`\n- `BILL_ITEM(appt_id [PK, FK -> APPOINTMENT], service_id [PK, FK -> SERVICE], charged_fee)`\n(d) 5 marks: Remove transitive chain `appt_id -> patient_id -> {patient_name, plan_id}` and `patient_id -> plan_id -> plan_discount`:\n1. `INSURANCE_PLAN(plan_id [PK], plan_discount)`\n2. `PATIENT(patient_id [PK], patient_name, plan_id [FK -> INSURANCE_PLAN])`\n3. `APPOINTMENT(appt_id [PK], appt_date, patient_id [FK -> PATIENT])`\n4. `SERVICE(service_id [PK], service_name, std_fee)`\n5. `BILL_ITEM(appt_id [PK, FK -> APPOINTMENT], service_id [PK, FK -> SERVICE], charged_fee)`",
            "rubric_zh": "评分标准（18 分）：\n(a) 4 分：指出单格单值满足 1NF；分别给出更新异常与删除异常的具体情景。\n(b) 4 分：列出完整的 5 组函数依赖。\n(c) 5 分：正确拆出 `APPOINTMENT`、`SERVICE`、`BILL_ITEM` 消除部分依赖。\n(d) 5 分：正确识别 `appt_id -> patient_id -> plan_id -> plan_discount` 两级传递链并拆净，输出 5 张 3NF 表。",
            "answer_en": "(a) `CLINIC_BILL` is already in 1NF because every cell holds a single atomic value with no repeating groups. Update Anomaly: if a service's `std_fee` changes, updating only some rows leaves conflicting standard fees. Delete Anomaly: deleting the last billing row of a rare service or new patient removes that service or patient details completely.\n\n(b) Functional Dependencies:\n- `(appt_id, service_id) -> charged_fee`\n- `appt_id -> appt_date, patient_id, patient_name, plan_id, plan_discount`\n- `patient_id -> patient_name, plan_id, plan_discount`\n- `plan_id -> plan_discount`\n- `service_id -> service_name, std_fee`\n\n(c) 2NF Decomposition (removing partial dependencies on `appt_id` alone and `service_id` alone):\n- `APPOINTMENT(appt_id [PK], appt_date, patient_id, patient_name, plan_id, plan_discount)`\n- `SERVICE(service_id [PK], service_name, std_fee)`\n- `BILL_ITEM(appt_id [PK, FK -> APPOINTMENT], service_id [PK, FK -> SERVICE], charged_fee)`\n\n(d) 3NF Decomposition (removing transitive dependencies `appt_id -> patient_id -> {patient_name, plan_id}` and `patient_id -> plan_id -> plan_discount`):\n1. `INSURANCE_PLAN(plan_id [PK], plan_discount)`\n2. `PATIENT(patient_id [PK], patient_name, plan_id [FK -> INSURANCE_PLAN])`\n3. `APPOINTMENT(appt_id [PK], appt_date, patient_id [FK -> PATIENT])`\n4. `SERVICE(service_id [PK], service_name, std_fee)`\n5. `BILL_ITEM(appt_id [PK, FK -> APPOINTMENT], service_id [PK, FK -> SERVICE], charged_fee)`",
            "answer_zh": "(a) 每格均单值，已满足 1NF；若调价只改部分行会产生更新异常，删去唯一就诊明细会连带抹除患者或服务资料（删除异常）。\n(b) 列出 5 组函数依赖。\n(c) 消除对 `appt_id` 与 `service_id` 的部分依赖，拆成 3 张表。\n(d) 逐级消除 `appt_id -> patient_id -> plan_id -> plan_discount` 传递依赖链，得到最终 5 张 3NF 表。",
            "explanation_en": "Notice the multi-step transitive chain `appt_id -> patient_id -> plan_id -> plan_discount` (just like L05 P22 invoice -> client -> country -> tax_rate)!",
            "explanation_zh": "注意本题包含类似 L05 P22 的两跳传递链 `appt_id -> patient_id -> plan_id -> plan_discount`，一定要拆到底！"
          },
          {
            "id": "mb_q16",
            "number": 16,
            "marks": 18,
            "part": "part3",
            "type": "sql_bundle",
            "prompt_en": "Application 2 — SQL Query Execution (18 Marks total: 3 sub-cases × 6 Marks)\n\nTrace each SQL query against the supplied input table(s) and fill in the exact output table (column names and row values).",
            "prompt_zh": "应用大题 2 —— SQL 查询执行结果手推（共 18 分：3 个小题 × 6 分）\n\n请根据每个小题提供的输入表（含单表与两表 JOIN）和 SQL 语句，手推结果并填入下方表格，完成后点击「检查本小题」立即判分！",
            "answer_en": "See individual sub-cases (a), (b), and (c) below.",
            "answer_zh": "各小题结果与解析见下方 (a)、(b)、(c)。",
            "explanation_en": "Pay close attention to DISTINCT, LIKE wildcards, INNER JOIN vs. LEFT JOIN NULL padding, and ORDER BY.",
            "explanation_zh": "注意 `DISTINCT` 去重、`LIKE` 通配符、`INNER JOIN` 与 `LEFT JOIN` 空值补齐以及排序方向。",
            "subcases": [
              {
                "id": "mb_q16_a",
                "label": "16(a)",
                "marks": 6,
                "prompt_en": "Sub-case (a): DISTINCT, LIKE, OR, and ORDER BY ASC (6 Marks)",
                "prompt_zh": "小题 (a)：DISTINCT 去重、LIKE 模糊匹配、OR 条件与升序排列（6 分）",
                "inputTables": [
                  {
                    "tableName": "member",
                    "columns": [
                      "member_id",
                      "name",
                      "city",
                      "tier"
                    ],
                    "rows": [
                      [
                        1,
                        "Sam",
                        "Hong Kong",
                        "Silver"
                      ],
                      [
                        2,
                        "Bob",
                        "Shenzhen",
                        "Gold"
                      ],
                      [
                        3,
                        "Sara",
                        "Hong Kong",
                        "Bronze"
                      ],
                      [
                        4,
                        "Lily",
                        "Guangzhou",
                        "Silver"
                      ],
                      [
                        5,
                        "Alex",
                        "Beijing",
                        "Gold"
                      ]
                    ]
                  }
                ],
                "sql": "SELECT DISTINCT city\nFROM member\nWHERE name LIKE 'S%' OR tier = 'Gold'\nORDER BY city ASC;",
                "expectedResult": {
                  "columns": [
                    "city"
                  ],
                  "rows": [
                    [
                      "Beijing"
                    ],
                    [
                      "Hong Kong"
                    ],
                    [
                      "Shenzhen"
                    ]
                  ],
                  "orderSensitive": true
                },
                "answer_en": "Column: city\nRow 1: Beijing\nRow 2: Hong Kong\nRow 3: Shenzhen",
                "answer_zh": "列名：city\n第 1 行：Beijing\n第 2 行：Hong Kong\n第 3 行：Shenzhen",
                "explanation_en": "1) `name LIKE 'S%' OR tier = 'Gold'` matches Sam (Hong Kong), Bob (Shenzhen), Sara (Hong Kong), Alex (Beijing). (Lily is skipped.)\n2) `DISTINCT city` removes duplicate Hong Kong.\n3) `ORDER BY city ASC` sorts alphabetically: Beijing, Hong Kong, Shenzhen.",
                "explanation_zh": "1) 满足名字 S 开头或 Gold 等级的行有 Sam (HK)、Bob (SZ)、Sara (HK)、Alex (BJ)。\n2) `DISTINCT city` 去掉重复的 Hong Kong。\n3) 按字母升序排为 Beijing、Hong Kong、Shenzhen。"
              },
              {
                "id": "mb_q16_b",
                "label": "16(b)",
                "marks": 6,
                "prompt_en": "Sub-case (b): Two-Table INNER JOIN, WHERE, and ORDER BY DESC (6 Marks)",
                "prompt_zh": "小题 (b)：两表 INNER JOIN 内连接、WHERE 过滤与降序排列（6 分）",
                "inputTables": [
                  {
                    "tableName": "dept",
                    "columns": [
                      "dept_id",
                      "dept_name"
                    ],
                    "rows": [
                      [
                        10,
                        "IT"
                      ],
                      [
                        20,
                        "Marketing"
                      ],
                      [
                        30,
                        "HR"
                      ]
                    ]
                  },
                  {
                    "tableName": "staff",
                    "columns": [
                      "staff_id",
                      "staff_name",
                      "dept_id",
                      "salary"
                    ],
                    "rows": [
                      [
                        1,
                        "Ken",
                        10,
                        30000
                      ],
                      [
                        2,
                        "Mia",
                        20,
                        22000
                      ],
                      [
                        3,
                        "Leo",
                        10,
                        26000
                      ],
                      [
                        4,
                        "Zoe",
                        30,
                        25000
                      ]
                    ]
                  }
                ],
                "sql": "SELECT s.staff_name, d.dept_name, s.salary\nFROM staff AS s\nINNER JOIN dept AS d ON s.dept_id = d.dept_id\nWHERE s.salary >= 25000\nORDER BY s.salary DESC;",
                "expectedResult": {
                  "columns": [
                    "staff_name",
                    "dept_name",
                    "salary"
                  ],
                  "rows": [
                    [
                      "Ken",
                      "IT",
                      30000
                    ],
                    [
                      "Leo",
                      "IT",
                      26000
                    ],
                    [
                      "Zoe",
                      "HR",
                      25000
                    ]
                  ],
                  "orderSensitive": true
                },
                "answer_en": "Columns: staff_name, dept_name, salary\nRow 1: Ken | IT | 30000\nRow 2: Leo | IT | 26000\nRow 3: Zoe | HR | 25000",
                "answer_zh": "列名：staff_name, dept_name, salary\n第 1 行：Ken | IT | 30000\n第 2 行：Leo | IT | 26000\n第 3 行：Zoe | HR | 25000",
                "explanation_en": "1) `INNER JOIN` matches each staff member to their department name via `dept_id`.\n2) `WHERE s.salary >= 25000` drops Mia (22000) and keeps Ken (30000), Leo (26000), Zoe (25000).\n3) `ORDER BY s.salary DESC` sorts 30000 -> 26000 -> 25000.",
                "explanation_zh": "1) `INNER JOIN` 通过 `dept_id` 拼接员工与部门名称。\n2) `WHERE s.salary >= 25000` 过滤掉 Mia (22000)。\n3) 按薪水降序排列为 Ken (30000)、Leo (26000)、Zoe (25000)。"
              },
              {
                "id": "mb_q16_c",
                "label": "16(c)",
                "marks": 6,
                "prompt_en": "Sub-case (c): LEFT JOIN Anti-Join Pattern (Finding Unmatched Records) (6 Marks)",
                "prompt_zh": "小题 (c)：LEFT JOIN 反连接模式（找出没有选课记录的课程）（6 分）",
                "inputTables": [
                  {
                    "tableName": "course",
                    "columns": [
                      "course_id",
                      "title"
                    ],
                    "rows": [
                      [
                        "C101",
                        "Databases"
                      ],
                      [
                        "C102",
                        "Python"
                      ],
                      [
                        "C103",
                        "Marketing"
                      ],
                      [
                        "C104",
                        "Ethics"
                      ]
                    ]
                  },
                  {
                    "tableName": "enrollment",
                    "columns": [
                      "student_id",
                      "course_id"
                    ],
                    "rows": [
                      [
                        1,
                        "C101"
                      ],
                      [
                        2,
                        "C101"
                      ],
                      [
                        1,
                        "C103"
                      ]
                    ]
                  }
                ],
                "sql": "SELECT c.course_id, c.title\nFROM course AS c\nLEFT JOIN enrollment AS e ON c.course_id = e.course_id\nWHERE e.student_id IS NULL\nORDER BY c.course_id ASC;",
                "expectedResult": {
                  "columns": [
                    "course_id",
                    "title"
                  ],
                  "rows": [
                    [
                      "C102",
                      "Python"
                    ],
                    [
                      "C104",
                      "Ethics"
                    ]
                  ],
                  "orderSensitive": true
                },
                "answer_en": "Columns: course_id, title\nRow 1: C102 | Python\nRow 2: C104 | Ethics",
                "answer_zh": "列名：course_id, title\n第 1 行：C102 | Python\n第 2 行：C104 | Ethics",
                "explanation_en": "1) `LEFT JOIN` keeps all 4 courses; C102 and C104 have no matching rows in `enrollment`, so `e.student_id` is `NULL`.\n2) `WHERE e.student_id IS NULL` keeps only unmatched courses (Anti-Join pattern from L06 P29).\n3) `ORDER BY c.course_id ASC` outputs C102 then C104.",
                "explanation_zh": "1) `LEFT JOIN` 保留全部 4 门课，其中 C102 与 C104 在选课表无匹配，右侧 `e.student_id` 为 `NULL`。\n2) `WHERE e.student_id IS NULL`（L06 P29 反连接模式）只留下未匹配课程。\n3) 升序输出 C102、C104。"
              }
            ]
          },
          {
            "id": "mb_q17",
            "number": 17,
            "marks": 18,
            "part": "part3",
            "type": "open_ai",
            "prompt_en": "Application 3 — NoSQL Database Selection & Architectural Justification (18 Marks)\n\nScenario: **HarbourBank** is launching a digital banking and AI customer-support platform with three modules:\n1. **Module 1 (Savings & Transfers):** Manages customer bank accounts and instant money transfers requiring strict atomic consistency and accurate audit totals.\n2. **Module 2 (Multi-Country KYC Onboarding Profiles):** Stores customer onboarding forms across 15 countries where each country requires different custom verification fields and nested document checks, loaded together as one profile.\n3. **Module 3 (AI Customer Support Assistant):** Allows customers to ask natural-language questions (e.g., 'How do I waive the overseas ATM fee?') and retrieves the most relevant policy passages restricted to the customer's account tier (stored in SQL).\n\nTasks (Answer in English):\n(a) Recommend the best database solution for EACH module (1, 2, and 3) and justify your choices using data shape and query patterns. (9 marks)\n(b) For Module 3, explain how **Vector Retrieval** works in 3 steps, and why **pgvector (Hybrid Search)** is especially suitable when combined with SQL filters like `tier = 'Gold'`. (5 marks)\n(c) Discuss two limitations of the Vector Database used in Module 3 and one trade-off of using MongoDB in Module 2. (4 marks)",
            "prompt_zh": "应用大题 3 —— NoSQL 数据库选型与架构论证（18 分）\n\n业务场景：**HarbourBank** 正在推出数字银行与 AI 客服平台，包含三个模块：\n1. **模块 1（储蓄账户与转账）**：管理客户银行账户与实时资金转账，要求严格的原子一致性与精确审计总额。\n2. **模块 2（多国 KYC 开户档案）**：存储 15 个国家客户的开户资料，每个国家要求完全不同的自定义字段与嵌套材料校验，每次需整份档案一起加载。\n3. **模块 3（AI 智能客服助手）**：客户用自然语言提问（如“如何免除境外 ATM 手续费？”），系统需检索最相关的政策段落，同时必须结合客户在 SQL 表中的账户等级进行过滤。\n\n答题要求（需用英文作答）：\n(a) 为三个模块分别推荐最合适的数据库方案，并结合数据形态与查询方式说明理由。（9 分）\n(b) 针对模块 3，分 3 步说明**向量检索 (Vector Retrieval)** 的工作原理，并解释为何结合 `tier = 'Gold'` 等 SQL 过滤条件时 **`pgvector` 混合检索 (Hybrid Search)** 尤为合适。（5 分）\n(c) 指出模块 3 向量库的两个局限性，以及模块 2 使用 MongoDB 的一项权衡。（4 分）",
            "rubric_en": "Marking Rubric (18 Marks):\n(a) 9 marks (3 each): Module 1 -> Relational SQL (PostgreSQL) for ACID atomicity/consistency and exact totals. Module 2 -> Document DB (MongoDB) for schema-on-read flexible country attributes & self-contained JSON profiles. Module 3 -> Vector DB (`pgvector` inside PostgreSQL) for semantic similarity + exact SQL filtering.\n(b) 5 marks: 3 steps (embed policy chunks & user query with same AI model -> measure closeness via cosine/distance -> return Top-K via ANN/HNSW index). `pgvector` keeps vector columns inside PostgreSQL so exact SQL filters (`tier = 'Gold'`), JOINs, and ACID run together in one database.\n(c) 4 marks: Vector limits (any two: approximate results can miss exact IDs, high RAM cost, locked to 1 embedding model requiring re-embedding if changed, not a transaction store). MongoDB trade-off (BASE eventual consistency vs strict ACID, or unbounded growth/sync cost if duplicating shared fields).",
            "rubric_zh": "评分标准（18 分）：\n(a) 9 分：模块 1 选 SQL (PostgreSQL)；模块 2 选 MongoDB 文档库；模块 3 选 `pgvector` / 向量检索。\n(b) 5 分：写出向量检索 3 步（同模型向量化 → 余弦/距离度量 → ANN/HNSW 返回 Top-K），并说明 `pgvector` 能在同一个库内把精确 SQL 过滤和向量检索结合（Hybrid Search）。\n(c) 4 分：向量库两点局限（近似漏掉精确 ID / 高内存 / 绑定单一模型 / 非事务库）+ MongoDB 一项权衡（BASE 最终一致或冗余同步代价）。",
            "answer_en": "(a) We recommend a polyglot persistence architecture anchored on PostgreSQL and MongoDB:\n- **Module 1 (Savings & Transfers): Relational SQL (PostgreSQL).** Banking transfers require strict **ACID transactions** (all-or-nothing atomicity and immediate consistency) over structured tables and exact `SUM`/`GROUP BY` audit totals.\n- **Module 2 (KYC Onboarding Profiles): Document DB (MongoDB).** Country-specific verification fields vary widely across 15 regions; MongoDB's **schema-on-read** and nested **JSON/BSON documents** store each full KYC profile in one self-contained record for fast single reads.\n- **Module 3 (AI Support Assistant): Vector Search via `pgvector` (PostgreSQL).** Customer questions rely on semantic meaning rather than exact keywords, while policy access depends on exact SQL customer tier attributes.\n\n(b) Vector retrieval runs in three steps: (1) convert stored policy chunks and the user's question into numeric **embeddings** using the same AI model; (2) measure closeness in vector space using **cosine** angle or distance; and (3) return the Top-K nearest neighbors in milliseconds using an **ANN index (e.g., HNSW)**. Using **`pgvector`** inside PostgreSQL is ideal because it combines vector similarity with exact SQL `WHERE tier = 'Gold'` filters, `JOIN`s, and ACID transactions in a single database (**hybrid search**).\n\n(c) Two limitations of Vector Databases are that **approximate** ANN results can miss exact IDs (such as policy/order numbers), and vectors carry **high RAM costs** while being **locked to one AI embedding model** (changing models requires re-embedding all data). For Module 2, MongoDB's **BASE** model trades immediate cross-node consistency for horizontal availability, and any duplicated fields across documents must be carefully synchronized on updates.",
            "answer_zh": "(a) 模块 1 选 PostgreSQL（ACID 原子转账与精确审计）；模块 2 选 MongoDB（读时模式适配 15 国不同 KYC 字段，单次读取完整嵌套文档）；模块 3 选 `pgvector`（语义检索与 SQL 等级过滤协同）。\n(b) 向量检索三步：① 同模型 Embedding 向量化；② 计算余弦或距离；③ 通过 ANN (HNSW) 毫秒返回 Top-K。`pgvector` 允许在同一 PostgreSQL 库内把精确 SQL 过滤与向量搜索结合（混合检索）。\n(c) 向量库局限：近似匹配易漏精确 ID、高内存开销、绑定单一模型（换模型需全量重算）；MongoDB 权衡：BASE 最终一致取代即时强一致，冗余字段修改需同步维护。",
            "explanation_en": "Built directly from L08 and L09 P15–19 (Embeddings, ANN, pgvector vs Dedicated Vector DBs, and Limits).",
            "explanation_zh": "紧扣第 8 章与第 9 章 P15–19（向量检索三步、`pgvector` 混合检索及局限性）。"
          }
        ]
      }
    ]
  }
];
