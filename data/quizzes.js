/* 60 道面向纯上机 OJ 考试的交互式微技能训练题（WA/PE排雷、核心填空、跟踪输出、模板快测） */
window.C_REVIEW_QUIZZES = [
  /* ===================== 1. WA/PE 排雷找错 (20 题: Q01-Q20) ===================== */
  {
    id: "Q01",
    type: "debug",
    moduleId: "M01",
    problemId: "P006",
    title: "圆柱体表面积读入乱码",
    prompt: "下面代码提交后总是输出奇怪的 0.000 或极大数，找出真正导致 WA 的原因：",
    code: `#include <stdio.h>
int main(void) {
    double r, h;
    scanf("%f %f", &r, &h);
    printf("Area=%.3f\\n", 2 * 3.1415926 * r * (r + h));
    return 0;
}`,
    options: [
      "printf 里 double 必须用 %.3lf 而不是 %.3f",
      "scanf 读入 double 变量误用了 %f，应改为 %lf",
      "3.1415926 精度不够，必须改用 float",
      "公式少了括号导致运算优先级出错"
    ],
    answer: 1,
    explanation: "在 scanf 中，%f 只向内存写入 4 字节 float，而 r、h 是 8 字节 double，必须写成 scanf(\"%lf %lf\", &r, &h)。"
  },
  {
    id: "Q02",
    type: "debug",
    moduleId: "M02",
    problemId: "P034",
    title: "三个整数求平均值丢小数",
    prompt: "输入 2 3 5 时期望输出 3.333，下面代码却输出 3.000，错在哪里？",
    code: `int a, b, c;
scanf("%d %d %d", &a, &b, &c);
double avg = (a + b + c) / 3;
printf("%.3f\\n", avg);`,
    options: [
      "a + b + c 可能超过 int 范围",
      "(a + b + c) / 3 两侧都是 int，先做了整数除法截断为 3 再赋给 double",
      "printf 应该用 %.3lf 才能保留三位小数",
      "scanf 的 %d 之间不能有空格"
    ],
    answer: 1,
    explanation: "整数相除结果仍是整数，改为 (a + b + c) / 3.0 或 (double)(a + b + c) / 3 即可得到真实小数。"
  },
  {
    id: "Q03",
    type: "debug",
    moduleId: "M01",
    problemId: "P007",
    title: "梯形面积逗号输入读不到",
    prompt: "样例输入为 `2,4,5`，下面代码读完后 b 和 h 都是随机垃圾值，原因是？",
    code: `double a, b, h;
scanf("%lf %lf %lf", &a, &b, &h);
printf("%.2f\\n", (a + b) * h / 2.0);`,
    options: [
      "公式写错了，应该是 (a + b) * h / 2",
      "scanf 格式串未匹配逗号，应写成 scanf(\"%lf,%lf,%lf\", &a, &b, &h)",
      "double 不能用逗号分隔输入",
      "变量未初始化为 0"
    ],
    answer: 1,
    explanation: "scanf 遇到逗号不会自动跳过，必须在格式串中原样写上逗号分隔符。"
  },
  {
    id: "Q04",
    type: "debug",
    moduleId: "M03",
    problemId: "P031",
    title: "条件输出 2（高频 3 次重考题）逻辑错误",
    prompt: "输入 `7 -1` 期望输出 `NO`，下面代码却输出了 `YES`，问题出在哪？",
    code: `int a, b;
scanf("%d %d", &a, &b);
if (0 <= a + b <= 3) printf("YES\\n");
else if (a + b >= 4) printf("NO\\n");
else printf("negative\\n");`,
    options: [
      "else if 的判断条件写反了",
      "C 语言不支持连写不等式 0 <= a + b <= 3，它会先算 (0<=6) 得 1，再判 1<=3 恒真",
      "应该把 a + b 加括号写成 0 <= (a + b) <= 3",
      "printf 里的 YES 不能加 \\n"
    ],
    answer: 1,
    explanation: "关系运算符从左到右结合，(0 <= a + b) 只会得到 0 或 1，恒 <= 3。必须写成 a + b >= 0 && a + b <= 3。"
  },
  {
    id: "Q05",
    type: "debug",
    moduleId: "M03",
    problemId: "P044",
    title: "一元二次方程（AC 率 22.1%）a < 0 时的隐蔽 WA",
    prompt: "已知题目要求两不等实根“先输出较大根，再输出较小根”，当输入 `-1 3 -2`（根为 1 和 2）时下面代码为何 WA？",
    code: `float d = b * b - 4 * a * c;
if (d > 0) {
    float x1 = (-b + sqrt(d)) / (2 * a);
    float x2 = (-b - sqrt(d)) / (2 * a);
    printf("%f\\n%f\\n", x1, x2);
}`,
    options: [
      "sqrt(d) 不能对 float 调用",
      "当 a < 0 时，分母 2*a 为负，导致 x1 反而比 x2 小，未比较大小就输出",
      "printf 必须写成 %.6f 不能用 %f",
      "b * b 应该写成 pow(b, 2)"
    ],
    answer: 1,
    explanation: "当 a < 0 时分子加正数再除以负数会变小！算出 x1、x2 后显式判断 if (x1 < x2) 交换两者即可万无一失。"
  },
  {
    id: "Q06",
    type: "debug",
    moduleId: "M03",
    problemId: "P045",
    title: "判断是否直角三角形（2 次重考题）的顺序坑",
    prompt: "下面代码对输入 `3 4 5` 输出 `yes`，但对 `5 3 4` 输出 `no`，原因是？",
    code: `int a, b, c;
scanf("%d %d %d", &a, &b, &c);
if (a * a + b * b == c * c) printf("yes\\n");
else printf("no\\n");`,
    options: [
      "没有把三个数转换成 double",
      "没有考虑斜边可能是 a 或 b，直接默认 c 是最大边",
      "a * a 会溢出 int",
      "应该输出 YES 而不是 yes"
    ],
    answer: 1,
    explanation: "输入的三边顺序任意，需检查三种斜边组合（或先排序确保 c 最大）且保证三边均为正数。"
  },
  {
    id: "Q07",
    type: "debug",
    moduleId: "M05",
    problemId: "P062",
    title: "多组测试数据累加器未清零",
    prompt: "多组输入求每组 n 个数之和，样例第一组正确、第二组结果莫名变大，原因是什么？",
    code: `int n, x, sum = 0;
while (scanf("%d", &n) == 1 && n != 0) {
    for (int i = 0; i < n; i++) {
        scanf("%d", &x);
        sum += x;
    }
    printf("%d\\n", sum);
}`,
    options: [
      "while 条件应该写 != EOF 不能写 == 1",
      "sum = 0 定义在 while 外面，每组开始时没有重置 sum = 0",
      "for 循环里不能写 int i = 0",
      "x 未初始化为 0"
    ],
    answer: 1,
    explanation: "多组测试数据最经典 WA 原因：累加器 sum、计数器 cnt、标志数组必须在 while 循环内部每轮重新归零。"
  },
  {
    id: "Q08",
    type: "debug",
    moduleId: "M05",
    problemId: "P064",
    title: "多组输出“组间空行”多打尾空行",
    prompt: "题面要求“每 2 组测试数据之间有 1 个空行”，下面代码为什么被 OJ 判 PE（格式错误）？",
    code: `int a, b, c;
while (scanf("%d %d %d", &a, &b, &c) == 3) {
    printf("%d\\n\\n", a + b + c);
}`,
    options: [
      "scanf 不能连读 3 个整数",
      "最后一组数据后面也多输出了一个空行，应该只在非首组前面打空行",
      "应该输出两个空行",
      "a + b + c 需要加括号"
    ],
    answer: 1,
    explanation: "“每两组之间有空行”共有 k-1 个空行，用 int t = 0; ... if (t++ > 0) printf(\"\\n\"); 精准控制只在组间换行。"
  },
  {
    id: "Q09",
    type: "debug",
    moduleId: "M04",
    problemId: "P120",
    title: "作业1-A《平方和与立方和》输入 3 1 输出 0 0",
    prompt: "样例第一行输入 `3 1` 期望输出 `4 28`，下面代码输出 `0 0`，错在何处？",
    code: `int m, n;
while (scanf("%d %d", &m, &n) == 2) {
    int x = 0, y = 0;
    for (int i = m; i <= n; i++) {
        if (i % 2 == 0) x += i * i;
        else y += i * i * i;
    }
    printf("%d %d\\n", x, y);
}`,
    options: [
      "奇偶数判断 i % 2 == 0 写反了",
      "题目未保证 m <= n，输入 3 1 时需先交换 m 和 n 使 m <= n",
      "x 和 y 必须用 double 类型",
      "应该把 i <= n 改成 i < n"
    ],
    answer: 1,
    explanation: "样例故意给了 `3 1` 提醒区间端点可能倒序，进入循环前加一句 if (m > n) { int t = m; m = n; n = t; }。"
  },
  {
    id: "Q10",
    type: "debug",
    moduleId: "M04",
    problemId: "P121",
    title: "作业1-B《求数列的和》隐藏点精度 WA",
    prompt: "这道题 AC 率仅 37.5%，题面明确特别提示了精度陷阱。下面哪项修改能消除该题的精度 WA？",
    code: `double n, s; int m;
while (scanf("%lf %d", &n, &m) == 2) {
    s = 0;
    for (int i = 0; i < m; i++) {
        s += n;
        n = sqrt(n);
    }
    printf("%.2f\\n", s);
}`,
    options: [
      "把 printf 的 %.2f 改成 %.3f",
      "严格按题面提示改用 float 存储项与和，且累加时直接 s = s + sqrt(n) 风格保持单精度",
      "把 m 改成 long long 类型",
      "把 for 循环从 i = 1 开始到 i <= m"
    ],
    answer: 1,
    explanation: "P121 题面明确强调“只能用 float 型，不能用 double”，审题时一定要留意 OJ 题面的特别提示。"
  },
  {
    id: "Q11",
    type: "debug",
    moduleId: "M06",
    problemId: "P132",
    title: "判断素数函数（小测-E，AC 率 27.0%）双坑排雷",
    prompt: "下面代码提交小测-E 总是 WA，请找出最关键的两个错误：",
    code: `int isPrime(int x) {
    for (int i = 2; i * i <= x; i++)
        if (x % i == 0) return 0;
    return 1;
}
// 主函数打印：
for (int i = n; i <= m; i++)
    if (isPrime(i)) printf("%d ", i);
printf("\\n");`,
    options: [
      "isPrime 漏判 x < 2（把 1 误判为素数），且打印循环最后一个素数后多了空格",
      "i * i <= x 应该改成 i < x / 2",
      "素数函数必须返回 double",
      "m 不能包含在循环里，应该是 i < m"
    ],
    answer: 0,
    explanation: "第一，isPrime 必须先判 if (x < 2) return 0;；第二，题面明确要求“最后一个数后面没有空格”，需用 first 标志控制空格。"
  },
  {
    id: "Q12",
    type: "debug",
    moduleId: "M06",
    problemId: "P100",
    title: "多个数的最小公倍数（AC 率 31.5%）中途溢出",
    prompt: "在 P100 中连续求多个数的 LCM，为什么下面这行在大数据点会算出负数甚至触发除零崩溃？",
    code: `int ans = 1;
for (int i = 0; i < n; i++) {
    int x; scanf("%d", &x);
    ans = ans * x / gcd(ans, x);
}`,
    options: [
      "ans 应该初始化为 0 而不是 1",
      "先做 ans * x 导致 32 位 int 溢出，应改用 long long 并写成 ans = ans / gcd(ans, x) * x",
      "gcd 函数不能接受 1 作为参数",
      "应该先把所有 x 排序再求 LCM"
    ],
    answer: 1,
    explanation: "最小公倍数公式中先除后乘（a / gcd(a, b) * b）且用 long long 可彻底避免中间乘积溢出。"
  },
  {
    id: "Q13",
    type: "debug",
    moduleId: "M07",
    problemId: "P139",
    title: "课堂测试-F《排序后的奇数项》（AC 率 32.1%）审题陷阱",
    prompt: "输入 20 个正整数排序后输出“奇数项”，为什么这段代码过得了样例 `20 19 ... 1` 却在评测时 WA？",
    code: `// 已知 a[0..19] 已按升序排好
int first = 1;
for (int i = 0; i < 20; i++) {
    if (a[i] % 2 == 1) {
        if (!first) putchar(' ');
        first = 0;
        printf("%d", a[i]);
    }
}
putchar('\\n');`,
    options: [
      "数组应该开 21 格从下标 1 开始",
      "题目要的是“奇数项（第 1,3,5,...,19 项，即下标 i=0,2,4...）”，不是“数值为奇数的元素”",
      "排序应该从大到小而不是从小到大",
      "putchar(' ') 不能和 printf 混用"
    ],
    answer: 1,
    explanation: "样例正好是 1..20，让“位置为奇数”和“值为奇数”碰巧重合！遇到“第 k 项/奇数项”务必按位置下标 i += 2 取值。"
  },
  {
    id: "Q14",
    type: "debug",
    moduleId: "M07",
    problemId: "P124",
    title: "求数组中最大值遇到全负数失效",
    prompt: "若输入 5 个负数 `-9 -3 -15 -2 -8`，下面代码输出 `0` 而非 `-2`，原因是？",
    code: `int maxv = 0;
for (int i = 0; i < n; i++) {
    scanf("%d", &x);
    if (x > maxv) maxv = x;
}`,
    options: [
      "if 条件写成了 > 而不是 >=",
      "maxv 初始化为 0，高于所有负数，应先读入第一个数作为 maxv 初始值",
      "scanf 不能读负数",
      "循环应该从 1 开始"
    ],
    answer: 1,
    explanation: "求最大值/最小值永远用第一个输入数据初始化，绝不硬编码 0。"
  },
  {
    id: "Q15",
    type: "debug",
    moduleId: "M08",
    problemId: "P083",
    title: "矩阵鞍点在同行存在多个最大值时漏判",
    prompt: "若矩阵某行为 `5 2 5`，且第 2 列的 `5` 是该列最小值（第 0 列的 `5` 不是），下面逻辑为何误报 NO？",
    code: `int col = 0;
for (int j = 1; j < n; j++)
    if (a[i][j] > a[i][col]) col = j;
// 只检查 (i, col) 是否为该列最小值`,
    options: [
      "只记录了该行第一个最大值的列号 col，漏掉了同行并列最大的其他列",
      "行和列下标写反了",
      "鞍点应该找行最小、列最大",
      "数组下标应该从 1 开始"
    ],
    answer: 0,
    explanation: "先求该行最大值 rowMax，再遍历所有满足 a[i][j] == rowMax 的列 j 逐一检查是否为列最小。"
  },
  {
    id: "Q16",
    type: "debug",
    moduleId: "M09",
    problemId: "P090",
    title: "统计单词个数（连续多空格 + 行首空格）",
    prompt: "输入 `   This   is  a  c   program.  `，下面代码统计出比实际多得多的数，原因是什么？",
    code: `int cnt = 1;
for (int i = 0; s[i] != '\\0'; i++) {
    if (s[i] == ' ') cnt++;
}`,
    options: [
      "没有用 strlen 计算长度",
      "直接数空格数+1，无法处理行首/行尾空格和单词间连续多个空格，应用 inWord 状态机",
      "字符常量 ' ' 应该写成 \" \"",
      "cnt 应该初始化为 0"
    ],
    answer: 1,
    explanation: "只有从“空格/行首”切入“非空格字符”的那一刻才是一个新单词的开始，用 inWord 标志位即可完美处理任意多空格。"
  },
  {
    id: "Q17",
    type: "debug",
    moduleId: "M09",
    problemId: "P084",
    title: "scanf(\"%d\") 后紧跟 fgets 少读第一行",
    prompt: "先读入测试组数 n，再循环用 fgets 读 n 行英文统计元音，结果第一组永远全 0，最后一行没读到，为什么？",
    code: `int n;
char s[120];
scanf("%d", &n);
while (n--) {
    fgets(s, sizeof(s), stdin);
    // 统计 s 中 a,e,i,o,u
}`,
    options: [
      "fgets 不能放在 while(n--) 循环里",
      "scanf(\"%d\", &n) 把行尾的 '\\n' 留在输入缓冲里，第一次 fgets 直接读走了那个空换行",
      "sizeof(s) 应该写成 strlen(s)",
      "s 数组开得太小"
    ],
    answer: 1,
    explanation: "在 scanf(\"%d\", &n) 后加 while (getchar() != '\\n');（或 getchar() 吃掉换行）再调用 fgets。"
  },
  {
    id: "Q18",
    type: "debug",
    moduleId: "M09",
    problemId: "P141",
    title: "课堂测试-H《行车路程》（AC 率 18.2%）输入错位",
    prompt: "每行输入可能是 `00:15:01`（查询）或 `00:00:01 100`（变速），下面读法为什么彻底乱套？",
    code: `while (scanf("%d:%d:%d %d", &h, &m, &s, &v) != EOF) { ... }`,
    options: [
      "冒号不能写在 scanf 格式串里",
      "scanf 的空格会跨行吞掉下一行的数字，把查询行和下一行拼在了一起！必须先 fgets 读整行再 sscanf 判断返回值是 3 还是 4",
      "速度 v 必须用 float 读入",
      "时间应转换成秒而不是小时"
    ],
    answer: 1,
    explanation: "这是全题库通过率最低（18.2%）的杀手题！scanf 中的空白符会跨行跳过换行符，行内列数不固定时必须用 fgets + sscanf。"
  },
  {
    id: "Q19",
    type: "debug",
    moduleId: "M10",
    problemId: "P113",
    title: "指针交换函数调用后变量没交换",
    prompt: "调用 `swap(&a, &b)` 后发现主函数里 `a` 和 `b` 的值完全没变化，错在哪里？",
    code: `void swap(int *p1, int *p2) {
    int *t = p1;
    p1 = p2;
    p2 = t;
}`,
    options: [
      "函数返回值不能是 void",
      "只交换了局部指针形参 p1、p2 本身，没有通过 *p1、*p2 交换它们指向的内存值",
      "调用时应该传 swap(a, b) 而不是 &a, &b",
      "临时变量 t 不能是指针"
    ],
    answer: 1,
    explanation: "正确写法是 int t = *p1; *p1 = *p2; *p2 = t;，通过解引用 * 修改外部变量的值。"
  },
  {
    id: "Q20",
    type: "debug",
    moduleId: "M10",
    problemId: "P118",
    title: "猴子爬山 / 兔子繁殖纯递归超时 TLE",
    prompt: "猴子每次爬 1 级或 3 级台阶，输入 n = 50 时下面递归函数在 OJ 上直接 TLE，原因是？",
    code: `long long f(int n) {
    if (n <= 2) return 1;
    if (n == 3) return 2;
    return f(n - 1) + f(n - 3);
}`,
    options: [
      "缺少 n == 0 的边界导致死循环",
      "大量子问题被指数级重复计算，改用数组递推 f[i] = f[i-1] + f[i-3] 只需 O(n)",
      "long long 运算太慢，改成 int 就不会超时",
      "递归函数不能有两个 return"
    ],
    answer: 1,
    explanation: "纯递归时间复杂度呈指数爆炸，用循环数组自底向上递推（或记忆化数组）即可瞬间得出 f[50]。"
  },

  /* ===================== 2. 核心代码填空 (16 题: Q21-Q36) ===================== */
  {
    id: "Q21",
    type: "fill",
    moduleId: "M05",
    problemId: "P059",
    title: "多组 EOF 输入循环头",
    prompt: "补全“读取多组两个整数 a, b 直到文件尾（EOF）”的 while 条件表达式：",
    code: `int a, b;
while (  ______  ) {
    printf("%d\\n", a + b);
}`,
    placeholder: "例如 scanf(...) != EOF",
    answers: [
      "scanf(\"%d%d\",&a,&b)!=EOF",
      "scanf(\"%d %d\",&a,&b)!=EOF",
      "scanf(\"%d%d\",&a,&b)==2",
      "scanf(\"%d %d\",&a,&b)==2",
      "~scanf(\"%d%d\",&a,&b)",
      "~scanf(\"%d %d\",&a,&b)"
    ],
    displayAnswer: "scanf(\"%d %d\", &a, &b) != EOF  (或 == 2)",
    explanation: "EOF 多组输入最稳写法为 scanf(\"%d %d\", &a, &b) == 2 或 != EOF。"
  },
  {
    id: "Q22",
    type: "fill",
    moduleId: "M05",
    problemId: "P061",
    title: "输入 0 0 结束的多组循环",
    prompt: "补全当 a 和 b 同时为 0 时终止循环的判断条件（接在 && 之后）：",
    code: `while (scanf("%d %d", &a, &b) == 2 && (  ______  )) {
    printf("%d\\n", a + b);
}`,
    placeholder: "填入继续循环的条件",
    answers: [
      "a!=0||b!=0",
      "a||b",
      "!(a==0&&b==0)",
      "a+b!=0"
    ],
    displayAnswer: "a != 0 || b != 0  (或 a || b)",
    explanation: "“两者同时为 0 结束”的反面是“至少有一个非 0 继续”，即 a != 0 || b != 0（注意不要用 a+b!=0，万一输入 5 -5 会误停！）。"
  },
  {
    id: "Q23",
    type: "fill",
    moduleId: "M02",
    problemId: "P016",
    title: "拆出三位数的十位数字",
    prompt: "给定正三位数 n（如 375），写出取出它“十位数字”的 C 表达式：",
    code: `int tens = ______ ;`,
    placeholder: "用 n、/ 和 % 组成表达式",
    answers: ["n/10%10", "(n/10)%10", "n%100/10", "(n%100)/10"],
    displayAnswer: "n / 10 % 10  (或 n % 100 / 10)",
    explanation: "先 n / 10 去掉个位（375 -> 37），再 % 10 取末位（37 -> 7）。"
  },
  {
    id: "Q24",
    type: "fill",
    moduleId: "M02",
    problemId: "P029",
    title: "通用整数逆序核心递推式",
    prompt: "在逐位拆解正整数 n 构造逆序数 rev 时，补全循环体中的更新语句：",
    code: `int rev = 0;
while (n > 0) {
    rev = ______ ;
    n /= 10;
}`,
    placeholder: "填入 rev 的新值表达式",
    answers: ["rev*10+n%10", "10*rev+n%10"],
    displayAnswer: "rev * 10 + n % 10",
    explanation: "每次把已构造的 rev 左移一位（×10），再加上当前 n 的个位 n % 10。"
  },
  {
    id: "Q25",
    type: "fill",
    moduleId: "M03",
    problemId: "P043",
    title: "百分制转五级记分制的 switch 表达式",
    prompt: "已知整数 score 已校验在 0～100 之间，用 switch 映射 90+→A, 80+→B, 70+→C, 60+→D，括号内应填什么？",
    code: `switch ( ______ ) {
    case 10: case 9: putchar('A'); break;
    case 8: putchar('B'); break;
    case 7: putchar('C'); break;
    case 6: putchar('D'); break;
    default: putchar('E');
}`,
    placeholder: "填入 switch 表达式",
    answers: ["score/10"],
    displayAnswer: "score / 10",
    explanation: "利用整数除法 score / 10 将十位数字直接映射到 0～10 的离散 case，代码极其简洁。"
  },
  {
    id: "Q26",
    type: "fill",
    moduleId: "M04",
    problemId: "P104",
    title: "交错分数数列第 i 项累加",
    prompt: "求 1 - 2/3 + 3/5 - 4/7 + ... 的前 n 项和（已设 double sum = 0; int sign = 1;），补全循环体内累加语句的右侧：",
    code: `for (int i = 1; i <= n; i++) {
    sum += ______ ;
    sign = -sign;
}`,
    placeholder: "注意浮点除法不要整除！",
    answers: [
      "sign*(double)i/(2*i-1)",
      "(double)sign*i/(2*i-1)",
      "sign*1.0*i/(2*i-1)",
      "1.0*sign*i/(2*i-1)",
      "sign*i/(2.0*i-1)",
      "sign*i/(2*i-1.0)"
    ],
    displayAnswer: "1.0 * sign * i / (2 * i - 1)",
    explanation: "第 i 项分子是 i、分母是 2*i-1，乘上 1.0 或 (double) 强制转为浮点除法再乘符号 sign。"
  },
  {
    id: "Q27",
    type: "fill",
    moduleId: "M04",
    problemId: "P122",
    title: "猴子吃桃逆推公式",
    prompt: "每天吃掉剩下的一半再多吃 1 个，第 n 天吃前只剩 1 个。从第 n 天倒推回第 1 天，补全循环体：",
    code: `int peach = 1;
for (int day = n - 1; day >= 1; day--) {
    peach = ______ ;
}`,
    placeholder: "填入前一天的桃子数表达式",
    answers: ["(peach+1)*2", "2*(peach+1)", "peach*2+2", "2*peach+2"],
    displayAnswer: "(peach + 1) * 2",
    explanation: "若前一天有 x 个，吃完剩 x/2 - 1 = peach，反解得 x = (peach + 1) * 2。"
  },
  {
    id: "Q28",
    type: "fill",
    moduleId: "M06",
    problemId: "P050",
    title: "欧几里得算法求最大公约数",
    prompt: "补全辗转相除法 while 循环的最后一句：",
    code: `int gcd(int a, int b) {
    while (b != 0) {
        int r = a % b;
        a = b;
        ______ ;
    }
    return a;
}`,
    placeholder: "更新 b 的赋值语句",
    answers: ["b=r"],
    displayAnswer: "b = r",
    explanation: "依据 gcd(a, b) = gcd(b, a % b)，每轮令 (a, b) 变为 (b, r)，直到 b == 0 时 a 即为最大公约数。"
  },
  {
    id: "Q29",
    type: "fill",
    moduleId: "M06",
    problemId: "P132",
    title: "高效素数判定循环条件",
    prompt: "在已排除 n < 2 后，用纯整数乘法（避免 sqrt 浮点误差）补全素数判定 for 循环条件：",
    code: `for (int i = 2; ______ ; i++) {
    if (n % i == 0) return 0;
}`,
    placeholder: "只填中间的循环条件",
    answers: ["i*i<=n", "i<=n/i"],
    displayAnswer: "i * i <= n",
    explanation: "若合数 n 有因子，必有一个 <= √n；用 i * i <= n 既快又无浮点误差（防更大数溢出可用 i <= n / i）。"
  },
  {
    id: "Q30",
    type: "fill",
    moduleId: "M05",
    problemId: "P139",
    title: "行末无多余空格打印",
    prompt: "按顺序输出数组 ans[0..cnt-1]，要求相邻两数间 1 个空格、行末无空格，补全 if 条件：",
    code: `for (int i = 0; i < cnt; i++) {
    if ( ______ ) putchar(' ');
    printf("%d", ans[i]);
}
putchar('\\n');`,
    placeholder: "何时在数字前输出空格",
    answers: ["i>0", "i!=0", "i"],
    displayAnswer: "i > 0",
    explanation: "除首项（i == 0）外，其余每项都在打印数字之前先打一个空格，天然保证行末零空格。"
  },
  {
    id: "Q31",
    type: "fill",
    moduleId: "M07",
    problemId: "P093",
    title: "十进制转二进制倒序输出循环",
    prompt: "余数已依次存入 bits[0..len-1]（低位在前），补全倒序输出的 for 循环起始下标：",
    code: `for (int i = ______ ; i >= 0; i--) {
    printf("%d", bits[i]);
}`,
    placeholder: "填入 i 的初值",
    answers: ["len-1"],
    displayAnswer: "len - 1",
    explanation: "最后一个有效元素位于 bits[len - 1]，从 len - 1 递减到 0 即可按高位到低位输出二进制。"
  },
  {
    id: "Q32",
    type: "fill",
    moduleId: "M08",
    problemId: "P074",
    title: "判断是否上三角矩阵的下标条件",
    prompt: "上三角矩阵要求主对角线以下的元素全部为 0。遍历 n×n 矩阵 a[i][j] 时，补全 if 条件：",
    code: `for (int i = 0; i < n; i++)
    for (int j = 0; j < n; j++)
        if ( ______ && a[i][j] != 0) ok = 0;`,
    placeholder: "主对角线下方的 i, j 关系",
    answers: ["i>j", "j<i"],
    displayAnswer: "i > j",
    explanation: "主对角线上 i == j，上方是 i < j，下方则是行号大于列号即 i > j。"
  },
  {
    id: "Q33",
    type: "fill",
    moduleId: "M08",
    problemId: "P081",
    title: "弓型矩阵（2 次重考题）奇偶行填数方向",
    prompt: "n×m 弓型矩阵第 0 行从左到右，第 1 行从右到左……若第 i 行为奇数行，第 j 列应填入哪一列位置（从右往左映射）？",
    code: `int num = 1;
for (int i = 0; i < n; i++) {
    for (int j = 0; j < m; j++) {
        int col = (i % 2 == 0) ? j : ( ______ );
        a[i][col] = num++;
    }
}`,
    placeholder: "用 m 和 j 表达镜像列下标",
    answers: ["m-1-j"],
    displayAnswer: "m - 1 - j",
    explanation: "当 j 从 0 走到 m-1 时，m - 1 - j 恰好从 m-1 倒着走到 0。"
  },
  {
    id: "Q34",
    type: "fill",
    moduleId: "M09",
    problemId: "P091",
    title: "凯撒加密大写字母循环后移 3 位",
    prompt: "将大写字母 ch 在 'A'~'Z' 之间循环向后移动 3 位（如 'X'->'A', 'Z'->'C'），补全表达式：",
    code: `if (ch >= 'A' && ch <= 'Z') {
    ch = ______ ;
}`,
    placeholder: "利用 % 26 实现循环移位",
    answers: ["'A'+(ch-'A'+3)%26", "(ch-'A'+3)%26+'A'"],
    displayAnswer: "'A' + (ch - 'A' + 3) % 26",
    explanation: "先减 'A' 映射到 0..25，加偏移后对 26 取余，再加回 'A'（若向左移 k 位则加 (26 - k % 26) 再 % 26 防负数）。"
  },
  {
    id: "Q35",
    type: "fill",
    moduleId: "M09",
    problemId: "P085",
    title: "双指针判断回文字符串",
    prompt: "判断长度为 len 的字符串 s 是否回文，补全对称位置不相等的判断条件：",
    code: `int isPal = 1;
for (int i = 0; i < len / 2; i++) {
    if (s[i] != s[ ______ ]) {
        isPal = 0;
        break;
    }
}`,
    placeholder: "s[i] 对应的对称下标",
    answers: ["len-1-i"],
    displayAnswer: "len - 1 - i",
    explanation: "下标 0 与 len-1 配对，下标 i 与 len - 1 - i 配对，只需检查前半段即可。"
  },
  {
    id: "Q36",
    type: "fill",
    moduleId: "M10",
    problemId: "P113",
    title: "指针交换函数调用实参",
    prompt: "已有 `void swap(int *p1, int *p2)`，在主函数中交换变量 x 和 y 的值，写出调用语句：",
    code: `int x = 9, y = 2;
if (x > y) ______ ;`,
    placeholder: "填入函数调用语句（不含分号）",
    answers: ["swap(&x,&y)", "swap(&y,&x)"],
    displayAnswer: "swap(&x, &y)",
    explanation: "形参是 int* 指针，调用时必须使用取地址运算符 & 传入变量地址。"
  },

  /* ===================== 3. 程序跟踪写输出 (12 题: Q37-Q48) ===================== */
  {
    id: "Q37",
    type: "trace",
    moduleId: "M02",
    problemId: "P010",
    title: "整除与浮点混算结果",
    prompt: "写出下面代码的精确输出：",
    code: `#include <stdio.h>
int main(void) {
    printf("%d %.1f\\n", 9 / 4, 9.0 / 4);
    return 0;
}`,
    placeholder: "精确输入屏幕输出结果",
    answers: ["2 2.2", "2 2.3"],
    displayAnswer: "2 2.2 (IEEE754 2.25 偶舍入为 2.2，部分平台 2.3)",
    explanation: "9 / 4 是整除得 2；9.0 / 4 是精确二进制小数 2.25，在 GCC/glibc 下 printf %.1f 遵循银行家舍入（round-to-even）输出 2.2。"
  },
  {
    id: "Q38",
    type: "trace",
    moduleId: "M02",
    problemId: "P027",
    title: "四位数拆位求和跟踪",
    prompt: "写出下面代码的输出结果：",
    code: `#include <stdio.h>
int main(void) {
    int n = 4079, s = 0;
    while (n > 0) {
        s += n % 10;
        n /= 10;
    }
    printf("%d\\n", s);
    return 0;
}`,
    placeholder: "填入输出整数",
    answers: ["20"],
    displayAnswer: "20",
    explanation: "各位数字依次取出 9 + 7 + 0 + 4 = 20。"
  },
  {
    id: "Q39",
    type: "trace",
    moduleId: "M03",
    problemId: "P042",
    title: "switch 缺 break 穿透跟踪",
    prompt: "写出下面代码的精确输出（注意没有 break 的穿透效果）：",
    code: `#include <stdio.h>
int main(void) {
    int x = 2, y = 0;
    switch (x) {
        case 1: y += 1;
        case 2: y += 2;
        case 3: y += 4; break;
        default: y += 8;
    }
    printf("%d\\n", y);
    return 0;
}`,
    placeholder: "填入输出的整数",
    answers: ["6"],
    displayAnswer: "6",
    explanation: "命中 case 2 后 y += 2 得 2，因无 break 继续穿透执行 case 3 得 y += 4 = 6，遇到 break 退出。"
  },
  {
    id: "Q40",
    type: "trace",
    moduleId: "M04",
    problemId: "P051",
    title: "3n+1 问题（2 次重考题）步数手算",
    prompt: "对于初始值 n = 3，写出下面 3n+1 循环输出的步数 cnt：",
    code: `#include <stdio.h>
int main(void) {
    int n = 3, cnt = 0;
    while (n != 1) {
        if (n % 2 == 1) n = 3 * n + 1;
        else n /= 2;
        cnt++;
    }
    printf("%d\\n", cnt);
    return 0;
}`,
    placeholder: "填入输出的整数",
    answers: ["7"],
    displayAnswer: "7",
    explanation: "变化序列为 3 → 10 → 5 → 16 → 8 → 4 → 2 → 1，共经历 7 步。"
  },
  {
    id: "Q41",
    type: "trace",
    moduleId: "M04",
    problemId: "P049",
    title: "斐波那契循环变量更新",
    prompt: "写出下面代码输出的整数：",
    code: `#include <stdio.h>
int main(void) {
    int a = 1, b = 1;
    for (int i = 3; i <= 7; i++) {
        int c = a + b;
        a = b;
        b = c;
    }
    printf("%d\\n", b);
    return 0;
}`,
    placeholder: "填入第 7 项斐波那契数",
    answers: ["13"],
    displayAnswer: "13",
    explanation: "数列为 1, 1, 2, 3, 5, 8, 13，第 7 项为 13。"
  },
  {
    id: "Q42",
    type: "trace",
    moduleId: "M06",
    problemId: "P050",
    title: "辗转相除过程追踪",
    prompt: "写出下面代码输出的整数（gcd(48, 18)）：",
    code: `#include <stdio.h>
int main(void) {
    int a = 48, b = 18;
    while (b != 0) {
        int r = a % b;
        a = b;
        b = r;
    }
    printf("%d\\n", a);
    return 0;
}`,
    placeholder: "填入最大公约数",
    answers: ["6"],
    displayAnswer: "6",
    explanation: "(48,18) → (18,12) → (12,6) → (6,0)，返回 6。"
  },
  {
    id: "Q43",
    type: "trace",
    moduleId: "M07",
    problemId: "P066",
    title: "最大值下标严格大于 vs 大于等于",
    prompt: "数组有并列最大值 9，写出下面代码输出的 maxIdx（注意是 > 还是 >=）：",
    code: `#include <stdio.h>
int main(void) {
    int a[5] = {4, 9, 2, 9, 5};
    int idx = 0;
    for (int i = 1; i < 5; i++) {
        if (a[i] > a[idx]) idx = i;
    }
    printf("%d\\n", idx);
    return 0;
}`,
    placeholder: "填入输出的下标",
    answers: ["1"],
    displayAnswer: "1",
    explanation: "严格 > 保留第一个最大值下标 1；若题目要求最后一个最大值下标，需改为 >=。"
  },
  {
    id: "Q44",
    type: "trace",
    moduleId: "M07",
    problemId: "P093",
    title: "十进制 13 转二进制输出",
    prompt: "写出下面程序把 13 转成二进制后的输出结果：",
    code: `#include <stdio.h>
int main(void) {
    int n = 13, b[10], k = 0;
    while (n > 0) { b[k++] = n % 2; n /= 2; }
    for (int i = k - 1; i >= 0; i--) printf("%d", b[i]);
    return 0;
}`,
    placeholder: "填入二进制字符串",
    answers: ["1101"],
    displayAnswer: "1101",
    explanation: "13 = 8 + 4 + 1，余数依次为 1, 0, 1, 1，逆序输出为 1101。"
  },
  {
    id: "Q45",
    type: "trace",
    moduleId: "M08",
    problemId: "P075",
    title: "3 阶方阵主副对角线元素和",
    prompt: "求 3×3 矩阵两条对角线元素之和（中心元素只加一次），写出下面输出：",
    code: `#include <stdio.h>
int main(void) {
    int a[3][3] = {{1,2,3},{4,5,6},{7,8,9}}, s = 0;
    for (int i = 0; i < 3; i++)
        for (int j = 0; j < 3; j++)
            if (i == j || i + j == 2) s += a[i][j];
    printf("%d\\n", s);
    return 0;
}`,
    placeholder: "填入总和",
    answers: ["25"],
    displayAnswer: "25",
    explanation: "命中 (0,0)=1、(0,2)=3、(1,1)=5、(2,0)=7、(2,2)=9，相加为 25（用 || 不会把中心 5 算两次）。"
  },
  {
    id: "Q46",
    type: "trace",
    moduleId: "M09",
    problemId: "P108",
    title: "ASCII 字符大小写转换输出",
    prompt: "写出下面代码的输出结果：",
    code: `#include <stdio.h>
int main(void) {
    char s[] = "Ab3z";
    for (int i = 0; s[i]; i++) {
        if (s[i] >= 'a' && s[i] <= 'z') s[i] -= 32;
        else if (s[i] >= 'A' && s[i] <= 'Z') s[i] += 32;
    }
    printf("%s\\n", s);
    return 0;
}`,
    placeholder: "区分大小写",
    answers: ["aB3Z"],
    displayAnswer: "aB3Z",
    explanation: "A->a, b->B, 3 不变, z->Z，输出 aB3Z。"
  },
  {
    id: "Q47",
    type: "trace",
    moduleId: "M10",
    problemId: "P111",
    title: "指针解引用修改变量跟踪",
    prompt: "写出下面代码的输出（两个整数用单个空格隔开）：",
    code: `#include <stdio.h>
void f(int *p, int q) {
    *p += 10;
    q += 10;
}
int main(void) {
    int a = 3, b = 5;
    f(&a, b);
    printf("%d %d\\n", a, b);
    return 0;
}`,
    placeholder: "例如: 13 5",
    answers: ["13 5"],
    displayAnswer: "13 5",
    explanation: "a 传了地址 &a，*p += 10 直接改变了主函数的 a（变为 13）；b 是值传递，形参 q 的改动不影响 b（仍为 5）。"
  },
  {
    id: "Q48",
    type: "trace",
    moduleId: "M10",
    problemId: "P117",
    title: "汉诺塔最少移动步数递推",
    prompt: "写出下面递归函数对 n = 4 的输出结果：",
    code: `#include <stdio.h>
int hanoi(int n) {
    if (n == 1) return 1;
    return 2 * hanoi(n - 1) + 1;
}
int main(void) {
    printf("%d\\n", hanoi(4));
    return 0;
}`,
    placeholder: "填入输出整数",
    answers: ["15"],
    displayAnswer: "15",
    explanation: "h(1)=1, h(2)=3, h(3)=7, h(4)=15（通项为 2^n - 1）。"
  },

  /* ===================== 4. OJ 模板与语法快测 (12 题: Q49-Q60) ===================== */
  {
    id: "Q49",
    type: "concept",
    moduleId: "M01",
    problemId: "P017",
    title: "printf 打印百分号 % 的正确写法",
    prompt: "想在屏幕上输出 `50%`，下列哪条 printf 语句是正确的？",
    options: [
      "printf(\"50%\\n\");",
      "printf(\"50\\%\\n\");",
      "printf(\"50%%\\n\");",
      "printf(\"50/%%\\n\");"
    ],
    answer: 2,
    explanation: "在 printf 格式串中，% 是占位符引导符，要打印字面量 % 必须连续写两个 %% 。"
  },
  {
    id: "Q50",
    type: "concept",
    moduleId: "M02",
    problemId: "P014",
    title: "取余运算符 % 的操作数限制",
    prompt: "在 C 语言中，关于取余运算符 `%` 的说法哪项正确？",
    options: [
      "可以对 double 浮点数直接使用 % 求余",
      "% 的左右两个操作数都必须是整数类型",
      "5 % 2.0 在 C11 中合法且等于 1.0",
      "对负数使用 % 一定得到正余数"
    ],
    answer: 1,
    explanation: "C 语言中 % 只能用于整型（浮点求余需用 <math.h> 的 fmod）；且 C99/C11 规定负数取余符号与被除数一致（如 -5 % 3 == -2）。"
  },
  {
    id: "Q51",
    type: "concept",
    moduleId: "M03",
    problemId: "P032",
    title: "浮点相等比较的正确姿势",
    prompt: "判断一个 double 变量 d 是否等于 0（如一元二次方程判别式），上机最稳妥的写法是？",
    options: [
      "if (d == 0)",
      "if (fabs(d) < 1e-6)",
      "if (abs(d) < 1e-6)",
      "if (d = 0.0)"
    ],
    answer: 1,
    explanation: "浮点数有舍入误差，应使用 <math.h> 的 fabs(d) < 1e-6；注意 abs() 只接受 int，会对小数截断！"
  },
  {
    id: "Q52",
    type: "concept",
    moduleId: "M04",
    problemId: "P057",
    title: "32 位 int 与 64 位 long long 的安全上界",
    prompt: "计算阶乘 n! 时，从哪一个 n 开始会超过 32 位有符号 int 的最大值（约 2.14×10⁹），必须改用 long long？",
    options: [
      "n = 10（10! ≈ 3.6×10⁶）",
      "n = 12（12! ≈ 4.79×10⁸）",
      "n = 13（13! ≈ 6.22×10⁹）",
      "n = 21（21! 超过 long long）"
    ],
    answer: 2,
    explanation: "12! = 479,001,600 还在 int 范围内，13! = 6,227,020,800 已溢出 int；而 20! 在 long long 范围内。"
  },
  {
    id: "Q53",
    type: "concept",
    moduleId: "M05",
    problemId: "P060",
    title: "scanf 的返回值含义",
    prompt: "执行 `int k = scanf(\"%d %d\", &a, &b);`，当用户输入 `10 20` 并正常读入两个整数时，k 的值是？",
    options: [
      "0",
      "1",
      "2",
      "EOF (-1)"
    ],
    answer: 2,
    explanation: "scanf 返回成功匹配并赋值的输入项个数；遇文件结束或读失败返回 EOF（-1）。因此 while(scanf(\"%d%d\",&a,&b)==2) 最安全。"
  },
  {
    id: "Q54",
    type: "concept",
    moduleId: "M06",
    problemId: "P106",
    title: "printf(\"%-2d\") 的对齐方向",
    prompt: "在九九乘法表 P106 和哥德巴赫猜想 P072 中频繁出现 `%-2d`，其中负号 `-` 表示什么？",
    options: [
      "只输出负数",
      "强制在数字前打印负号",
      "在 2 列宽度内左对齐（不足 2 位在右侧补空格）",
      "在 2 列宽度内右对齐（不足 2 位在左侧补空格）"
    ],
    answer: 2,
    explanation: "%2d 是右对齐（左边补空格，用于弓型/回型矩阵）；%-2d 是左对齐（右边补空格，用于乘法表和哥德巴赫猜想）。"
  },
  {
    id: "Q55",
    type: "concept",
    moduleId: "M07",
    problemId: "P065",
    title: "数组定义与合法下标范围",
    prompt: "定义 `int a[100];` 后，访问哪个元素一定会产生数组越界未定义行为（可能 RE/WA）？",
    options: [
      "a[0]",
      "a[99]",
      "a[100]",
      "a[1]"
    ],
    answer: 2,
    explanation: "长度为 100 的数组合法下标只有 0 ～ 99，a[100] 已越界！上机习惯多开 10～20 格（如 a[110]）防止 1-based 下标越界。"
  },
  {
    id: "Q56",
    type: "concept",
    moduleId: "M08",
    problemId: "P079",
    title: "二维数组行优先存储与转置",
    prompt: "将 n 行 m 列矩阵 a[n][m] 转置输出，结果矩阵应该有几行几列，且新矩阵第 i 行第 j 列对应原矩阵哪个元素？",
    options: [
      "n 行 m 列，对应 a[j][i]",
      "m 行 n 列，对应 a[j][i]",
      "m 行 n 列，对应 a[i][j]",
      "m 行 n 列，对应 a[n-1-i][j]"
    ],
    answer: 1,
    explanation: "转置后行列互换为 m 行 n 列，外层枚举新行 i=0..m-1，内层枚举新列 j=0..n-1，输出 a[j][i]。"
  },
  {
    id: "Q57",
    type: "concept",
    moduleId: "M09",
    problemId: "P094",
    title: "sizeof 与 strlen 的核心区别",
    prompt: "定义 `char s[20] = \"hello\";`，则 `sizeof(s)` 和 `strlen(s)` 的值分别是？",
    options: [
      "5 和 5",
      "6 和 5",
      "20 和 5",
      "20 和 6"
    ],
    answer: 2,
    explanation: "sizeof(s) 返回整个数组占用的总字节数 20；strlen(s) 统计 '\\0' 之前的有效字符个数，为 5。"
  },
  {
    id: "Q58",
    type: "concept",
    moduleId: "M09",
    problemId: "P109",
    title: "不区分大小写统计 26 个字母频次",
    prompt: "如何用最短代码将英文字母 ch（无论大小写）统一映射到 0～25 的桶数组下标？",
    options: [
      "ch - 'A'",
      "tolower((unsigned char)ch) - 'a'",
      "ch % 26",
      "ch - '0'"
    ],
    answer: 1,
    explanation: "先判断 isalpha 或范围，再统一转小写（tolower 或 ch | 32 或判断大小写分别减 'A'/'a'）映射到 0..25。"
  },
  {
    id: "Q59",
    type: "concept",
    moduleId: "M10",
    problemId: "P110",
    title: "一维数组作为函数形参的退化规则",
    prompt: "在函数 `int search(int list[], int n, int x)` 内部，以下哪种说法正确？",
    options: [
      "可以用 sizeof(list) / sizeof(list[0]) 求出数组元素个数",
      "list 退化为 int* 指针，必须依靠参数 n 才知道数组长度，且函数内修改 list[i] 会同步影响实参数组",
      "数组作为实参传入时会完整复制一份副本，函数内修改不会影响原数组",
      "调用时必须写成 search(a[], n, x)"
    ],
    answer: 1,
    explanation: "C 语言数组传参会退化为指向首元素的指针，所以既必须额外传长度 n，又可以直接在函数内原地修改/排序实参数组。"
  },
  {
    id: "Q60",
    type: "concept",
    moduleId: "M10",
    problemId: "P114",
    title: "用自定义 swap 对 5 个浮点数排序时的指针类型",
    prompt: "P114 要求调用自定义交换函数对 5 个 double/float 浮点数从小到大排序，swap 的形参类型应声明为？",
    options: [
      "void swap(int *p1, int *p2)",
      "void swap(double *p1, double *p2)（或与主函数一致的 float*）",
      "void swap(double p1, double p2)",
      "double swap(double *p1, double *p2)"
    ],
    answer: 1,
    explanation: "指针类型必须与所指向变量的类型严格匹配！主函数用 double 数组就配 double*，用 float 数组就配 float*。"
  }
];
