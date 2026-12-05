/* C 语言期中上机（OJ 模式）知识点图谱、必背模板与 24 张避坑对照卡 */
window.C_REVIEW_KNOWLEDGE = {
  modules: [
    {
      id: "M01",
      code: "01",
      title: "基础 I/O 与格式控制",
      subtitle: "scanf / printf 占位符、小数精度、对齐与转义字符",
      weight: "高频基础",
      labs: "实验 1～2",
      summary: "上机第一关：读对格式、算对精度、打对空格与换行。ZSTUOJ 对大小写、标点、小数位数和末尾换行极其严格。",
      keyPoints: [
        { term: "占位符严格匹配", detail: "int 用 %d，long long 用 %lld，float 用 %f，double 输入必须用 %lf（输出 %f 或 %lf 均可），char 用 %c，字符串用 %s。" },
        { term: "逗号/冒号分隔输入", detail: "若样例是 2,4,5 或 2011-1-1 或 00:15:01，scanf 必须原样写分隔符：scanf(\"%d,%d,%d\") 或 scanf(\"%d:%d:%d\")。" },
        { term: "小数位与域宽对齐", detail: "%.2f / %.3f 控制四舍五入小数位；%2d 右对齐占 2 位，%-2d 左对齐占 2 位（矩阵、乘法表、哥德巴赫高频考）。" },
        { term: "转义字符与特殊输出", detail: "输出双引号用 \\\"，反斜杠用 \\\\，百分号用 %%；每行结果末尾一般都需加 \\n。" }
      ],
      templates: [
        {
          title: "标准输入输出与格式化模板",
          note: "注意 double 用 %lf 读入，输出用 %.2f；逗号或日期分隔直接写进格式串。",
          code: `#include <stdio.h>
#include <math.h>

int main(void) {
    double r, h;
    const double PI = 3.1415926; // 或 4.0 * atan(1.0)
    if (scanf("%lf %lf", &r, &h) == 2) {
        double area = 2 * PI * r * r + 2 * PI * r * h;
        printf("Area=%.3f\\n", area);
    }
    return 0;
}`
        }
      ],
      pitfallIds: ["PF01", "PF02", "PF03"],
      featuredProblems: ["P001", "P006", "P007", "P011", "P017", "P018", "P034"]
    },
    {
      id: "M02",
      code: "02",
      title: "运算符、整除与数位拆解",
      subtitle: "整数除法、取余拆位、数字反转与时间换算",
      weight: "极高",
      labs: "实验 2～4",
      summary: "几乎每次基础测试都会考“整除变浮点”或“用 / 和 % 拆出各位数字”，一定要练到条件反射。",
      keyPoints: [
        { term: "整数除法截断", detail: "C 语言中 8 / 5 == 1！想得到浮点商，至少把一侧写成浮点：8.0 / 5 或 (double)sum / 3。" },
        { term: "取余 % 规则", detail: "% 只能用于整数，不能对 float/double 取余；对正整数 n，n % 10 是个位，n / 10 去掉个位。" },
        { term: "三/四位数拆位", detail: "百位 n/100，十位 n/10%10，个位 n%10；通用任意位数用 while (n > 0) 循环取余。" },
        { term: "时间与日期统一换算", detail: "求时间差把 hh:mm 全部折算成分钟 h*60 + m 再相减，避免借位出错。" }
      ],
      templates: [
        {
          title: "任意正整数拆位求和 / 反转模板",
          note: "同时适用于数字和、判断回文数、统计含数字 5、整数逆序等题。",
          code: `#include <stdio.h>

int main(void) {
    int n;
    while (scanf("%d", &n) != EOF) {
        int orig = n, rev = 0, digitSum = 0;
        if (n < 0) n = -n;
        while (n > 0) {
            int d = n % 10;
            rev = rev * 10 + d;
            digitSum += d;
            n /= 10;
        }
        printf("orig=%d rev=%d sum=%d\\n", orig, rev, digitSum);
    }
    return 0;
}`
        }
      ],
      pitfallIds: ["PF02", "PF04", "PF05"],
      featuredProblems: ["P010", "P012", "P015", "P016", "P027", "P029", "P030", "P036"]
    },
    {
      id: "M03",
      code: "03",
      title: "分支结构、switch 与分类讨论",
      subtitle: "if-else if 链、三目、switch 穿透与一元二次方程",
      weight: "极高",
      labs: "实验 3～5",
      summary: "分支题失分重灾区在“连写不等式 0<=x<=3”、“漏写 break”、“分段边界漏等号”以及方程退化讨论（a==0）。",
      keyPoints: [
        { term: "禁止数学连写不等式", detail: "0 <= a+b <= 3 在 C 里会先算 (0<=a+b) 得到 0 或 1，恒 <=3！必须写成 a+b >= 0 && a+b <= 3。" },
        { term: "switch 必配 break", detail: "每个 case 末尾别忘 break（刻意合并多个 case 如工作日 1..5 除外），并习惯写 default。" },
        { term: "百分制转五级制技巧", detail: "先判非法分数 <0 || >100，再用 switch (score / 10) 处理 10/9->A, 8->B, 7->C, 6->D, default->E。" },
        { term: "浮点零值与 -0.00", detail: "判浮点为 0 用 fabs(x) < 1e-6；输出前若 fabs(root) < 1e-6 可置 0.0 避免打印出 -0.000000。" }
      ],
      templates: [
        {
          title: "一元二次方程完整分类讨论（P044 杀手题）",
          note: "AC 率仅 22.1%，务必记住 a==0 (b==0 / b!=0) 与 delta (>0 / ==0 / <0) 共 5 条分支。",
          code: `#include <stdio.h>
#include <math.h>

int main(void) {
    float a, b, c;
    scanf("%f %f %f", &a, &b, &c);
    if (fabs(a) < 1e-6) {
        if (fabs(b) < 1e-6) {
            printf("No\\n");
        } else {
            float x = -c / b;
            if (fabs(x) < 1e-6) x = 0.0f;
            printf("%f\\n", x);
        }
    } else {
        float d = b * b - 4 * a * c;
        if (d < -1e-6) {
            printf("No\\n");
        } else if (fabs(d) <= 1e-6) {
            float x = -b / (2 * a);
            if (fabs(x) < 1e-6) x = 0.0f;
            printf("%f\\n", x);
        } else {
            float x1 = (-b + sqrt(d)) / (2 * a);
            float x2 = (-b - sqrt(d)) / (2 * a);
            if (x1 < x2) { float t = x1; x1 = x2; x2 = t; }
            printf("%f\\n%f\\n", x1, x2);
        }
    }
    return 0;
}`
        }
      ],
      pitfallIds: ["PF06", "PF07", "PF08", "PF09"],
      featuredProblems: ["P031", "P032", "P033", "P040", "P042", "P043", "P044", "P045"]
    },
    {
      id: "M04",
      code: "04",
      title: "循环累加、符号交替与递推逆推",
      subtitle: "for / while、阶乘防溢出、斐波那契、猴子吃桃与模拟",
      weight: "极高",
      labs: "实验 5～7、作业 1",
      summary: "循环题的核心是三件事：循环变量初始化位置（多组输入必须放在循环内重置！）、累加器类型防溢出、以及找准相邻两项递推关系。",
      keyPoints: [
        { term: "交错级数符号翻转", detail: "用 int sign = 1; 每轮累加后 sign = -sign; 比 pow(-1, i) 更快且无浮点误差。" },
        { term: "递推节省阶乘/斐波那契", detail: "求 1!+2!+...+n! 时只需维护 fact *= i; sum += fact;，单层 O(n) 循环且不易写错；n>=13 时必须用 long long。" },
        { term: "逆推思维（猴子吃桃）", detail: "第 n 天剩 1 个，往前推一天为 x = (x + 1) * 2，共推 n-1 次。" },
        { term: "float vs double 题目特指", detail: "多数浮点题优先用 double；但像 P121《求数列的和》明确规定用 float 且 s = s + sqrt(n)，必须严格照做！" }
      ],
      templates: [
        {
          title: "交错分数数列 & 阶乘和双模板",
          note: "注意 1.0 * i 强转浮点，阶乘和累计使用 long long 防止溢出。",
          code: `// 模板 A: 交错分数和 1 - 2/3 + 3/5 - 4/7 + ...
double sum = 0.0;
int sign = 1;
for (int i = 1; i <= n; i++) {
    sum += sign * (double)i / (2 * i - 1);
    sign = -sign;
}

// 模板 B: 阶乘和 1! + 2! + ... + n!
long long fact = 1, total = 0;
for (int i = 1; i <= n; i++) {
    fact *= i;
    total += fact;
}`
        }
      ],
      pitfallIds: ["PF10", "PF11", "PF12", "PF13"],
      featuredProblems: ["P049", "P051", "P056", "P058", "P071", "P101", "P102", "P104", "P120", "P121", "P122"]
    },
    {
      id: "M05",
      code: "05",
      title: "OJ 多组输入与输出格式控制",
      subtitle: "EOF / T 组 / 0 结束三大输入骨架 + 组间空行 + 行末去空格",
      weight: "上机必背",
      labs: "实验 6、作业 1、小测",
      summary: "纯上机考试中 70% 以上的题目是多组测试数据！背熟这 4 套 I/O 骨架，基本杜绝 TLE、死循环和 PE（格式错误）。",
      keyPoints: [
        { term: "类型 1：文件尾 EOF 结束", detail: "题目只说“多组测试数据”且没给组数 -> while (scanf(\"%d%d\", &a, &b) != EOF) 或 == 2。" },
        { term: "类型 2：先给组数 T", detail: "题目说“第一行是正整数 T/N 表示组数” -> scanf(\"%d\", &T); while (T--) { ... }。" },
        { term: "类型 3：特殊哨兵结束", detail: "如“输入 0 0 结束” -> while (scanf(\"%d%d\", &a, &b) == 2 && (a || b))。" },
        { term: "行末无空格 & 组间空行", detail: "行内元素用 if (i > 0) putchar(' '); printf(\"%d\", a[i]);；组间空行用 if (caseIdx++ > 0) putchar('\\n');。" }
      ],
      templates: [
        {
          title: "OJ 四大多组输入与格式防 PE 黄金模板",
          note: "每次多组循环体开头，所有 sum/cnt/max/标志数组 必须重新初始化！",
          code: `// 1) EOF 结束（最常见）
int a, b, firstCase = 1;
while (scanf("%d %d", &a, &b) == 2) {
    if (!firstCase) printf("\\n"); // 若要求“每两组间有一个空行”
    firstCase = 0;
    printf("%d\\n", a + b);
}

// 2) T 组测试数据
int T;
scanf("%d", &T);
while (T--) {
    int n, sum = 0, x; // 累加器必须在循环内清零！
    scanf("%d", &n);
    for (int i = 0; i < n; i++) { scanf("%d", &x); sum += x; }
    printf("%d\\n", sum);
}

// 3) 0 0 结束
while (scanf("%d %d", &a, &b) == 2 && (a != 0 || b != 0)) {
    printf("%d\\n", a + b);
}

// 4) 行内输出“最后一个数后无空格”
for (int i = 0; i < cnt; i++) {
    if (i > 0) putchar(' ');
    printf("%d", ans[i]);
}
putchar('\\n');`
        }
      ],
      pitfallIds: ["PF10", "PF14", "PF15", "PF16"],
      featuredProblems: ["P059", "P060", "P061", "P062", "P063", "P064", "P106", "P132"]
    },
    {
      id: "M06",
      code: "06",
      title: "数论算法与嵌套循环图形打印",
      subtitle: "素数判定、欧几里得 GCD/LCM、完数、百鸡与金字塔/菱形",
      weight: "极高",
      labs: "实验 5、7、9、10、作业 1",
      summary: "数论（素数/GCD/LCM）与打印图形（金字塔/菱形/九九乘法表）是历年上机必考大户，套路高度固定。",
      keyPoints: [
        { term: "素数判定必判 n < 2", detail: "1 和 0 和负数都不是素数！循环只需枚举 i = 2; i * i <= n; i++（避免 sqrt 浮点误差）。" },
        { term: "GCD 与防溢出 LCM", detail: "欧几里得辗转相除 O(log n)；求最小公倍数必须先除后乘：a / gcd(a, b) * b（否则 P100 多组 LCM 极易爆 int）。" },
        { term: "图形打印规律拆解法", detail: "把每一行拆成三段：前导空格数 + 递增段 + 递减段，先在草稿纸列出 i=1,2,3 时的数量公式再写 for 循环。" },
        { term: "百鸡/换零钱枚举优化", detail: "已知总数和总钱数时，枚举两个变量，第三个直接减法算出（并检查非负和整除），从 O(n³) 降为 O(n²)。" }
      ],
      templates: [
        {
          title: "素数判定 + 辗转相除 GCD / 防溢出 LCM 模板",
          note: "直接可封装成子函数，适配 P050、P072、P088、P100、P103、P132、P137。",
          code: `int isPrime(int n) {
    if (n < 2) return 0;
    for (int i = 2; i * i <= n; i++) {
        if (n % i == 0) return 0;
    }
    return 1;
}

long long gcd(long long a, long long b) {
    while (b != 0) {
        long long r = a % b;
        a = b;
        b = r;
    }
    return a;
}

long long lcm(long long a, long long b) {
    return a / gcd(a, b) * b; // 先除后乘，防止 a*b 溢出
}`
        }
      ],
      pitfallIds: ["PF17", "PF18", "PF19"],
      featuredProblems: ["P050", "P068", "P070", "P072", "P088", "P100", "P103", "P105", "P106", "P107", "P123", "P132", "P137", "P138"]
    },
    {
      id: "M07",
      code: "07",
      title: "一维数组、排序与频次统计",
      subtitle: "最值/下标、冒泡与选择排序、桶计数/众数、进制转换",
      weight: "极高",
      labs: "实验 6～8、小测、课堂测试",
      summary: "重点掌握数组下标从 0 开始、排序模板、求众数/频次统计，以及审清“奇数项（位置）”与“奇数（值）”的区别。",
      keyPoints: [
        { term: "最值初始化用 a[0]", detail: "不要把 max 初始化为 0（遇到全负数直接 WA！），始终先读入第一个数初始化 maxVal = minVal = a[0]，下标 idx = 0。" },
        { term: "冒泡 / 选择排序手写模板", detail: "n <= 1000 时双层冒泡/选择排序足够快且不易出错；降序只需把 > 改成 <。" },
        { term: "除 2 取余逆序转二进制", detail: "将余数存入数组 bin[len++] = n % 2; n /= 2;，别忘了特判 n == 0 直接输出 0，最后倒序打印。" },
        { term: "审题陷阱：奇数项 vs 奇数", detail: "P139《排序后的奇数项》指的是第 1,3,5,...,19 项（下标 0,2,4,...,18），不是元素值 %2==1！" }
      ],
      templates: [
        {
          title: "冒泡排序 + 线性查找 + 进制转换模板",
          note: "排序时外层 i 从 0 到 n-2，内层 j 从 0 到 n-2-i。",
          code: `// 1) 升序冒泡排序
void bubbleSort(int a[], int n) {
    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - 1 - i; j++) {
            if (a[j] > a[j + 1]) {
                int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t;
            }
        }
    }
}

// 2) 非负整数转二进制
void printBinary(int n) {
    if (n == 0) { printf("0\\n"); return; }
    int bits[64], len = 0;
    while (n > 0) { bits[len++] = n % 2; n /= 2; }
    for (int i = len - 1; i >= 0; i--) printf("%d", bits[i]);
    printf("\\n");
}`
        }
      ],
      pitfallIds: ["PF20", "PF21"],
      featuredProblems: ["P065", "P066", "P067", "P076", "P087", "P093", "P099", "P110", "P131", "P139"]
    },
    {
      id: "M08",
      code: "08",
      title: "二维数组与矩阵模拟",
      subtitle: "转置、上三角、对角线、鞍点、弓型与回型（蛇形）矩阵",
      weight: "极高",
      labs: "实验 7～8、实验 10、小测",
      summary: "矩阵模拟题（输出矩阵、弓型矩阵、回型矩阵、鞍点）多次在实验和小测中反复出现，是期中拉开差距的关键题型。",
      keyPoints: [
        { term: "上三角与对角线坐标特征", detail: "主对角线 i == j；副对角线 i + j == n - 1（注意奇数阶中心元素不重复加）；上三角要求所有 i > j 的元素全为 0。" },
        { term: "弓型矩阵规律", detail: "偶数行（i%2==0）从左到右填列 j=0..m-1；奇数行（i%2==1）从右到左填列 j=m-1..0。" },
        { term: "回型矩阵（四边界缩圈法）", detail: "维护 top=0, bottom=n-1, left=0, right=m-1，按“上行→右列→下行→左列”顺序填数并收缩边界，比方向数组更不易越界！" },
        { term: "矩阵鞍点判定", detail: "枚举每一行找出该行最大值（注意可能同一行多个并列最大），再验证它是否为所在列最小值。" }
      ],
      templates: [
        {
          title: "回型矩阵（四边界缩圈法 · 适配任意 n×m）",
          note: "P082 核心模板，注意打印时每个元素占 2 位靠右且元素间一个空格。",
          code: `int a[25][25];
int top = 0, bottom = n - 1, left = 0, right = m - 1, cur = 1;
while (top <= bottom && left <= right) {
    for (int j = left; j <= right; j++) a[top][j] = cur++;
    top++;
    for (int i = top; i <= bottom; i++) a[i][right] = cur++;
    right--;
    if (top <= bottom) {
        for (int j = right; j >= left; j--) a[bottom][j] = cur++;
        bottom--;
    }
    if (left <= right) {
        for (int i = bottom; i >= top; i--) a[i][left] = cur++;
        left++;
    }
}`
        }
      ],
      pitfallIds: ["PF22"],
      featuredProblems: ["P074", "P075", "P079", "P080", "P081", "P082", "P083", "P092"]
    },
    {
      id: "M09",
      code: "09",
      title: "字符串与 ASCII 字符处理",
      subtitle: "整行读入、去换行、大小写转换、凯撒加密、回文与单词统计",
      weight: "极高",
      labs: "实验 8、实验 10、小测、课堂测试",
      summary: "字符串题最大的隐形杀手不是算法，而是“scanf 后面跟 fgets 读到空换行”以及 `gets()` 在 C11 中被移除。",
      keyPoints: [
        { term: "用 fgets 替代已废弃的 gets", detail: "fgets(s, sizeof(s), stdin) 会连同末尾 '\\n'（Windows 下还有 '\\r'）一起读入，必须立刻剥离。" },
        { term: "scanf 后读整行先清缓冲区", detail: "如果先 scanf(\"%d\", &n) 再读整行字符串，必须先用 getchar() 或 while(getchar()!='\\n') 吃掉行尾残留回车！" },
        { term: "ASCII 码偏移与循环移位", detail: "大写转小写 c += 'a' - 'A'；字母桶计数 cnt[c - 'a']++；凯撒加密位移 k 位：'A' + (c - 'A' + k % 26 + 26) % 26。" },
        { term: "整行不确定字段数用 fgets + sscanf", detail: "像 P141《行车路程》（每行 3 个或 4 个整数），先 fgets 读整行再用 sscanf 返回值区分字段数！" }
      ],
      templates: [
        {
          title: "安全读整行 + 去换行 + 单词计数状态机",
          note: "适配 P084、P085、P090、P091、P094、P095、P108、P109、P141。",
          code: `#include <stdio.h>
#include <string.h>

// 通用去行尾 \\r \\n
void trimNewline(char *s) {
    size_t len = strlen(s);
    while (len > 0 && (s[len - 1] == '\\n' || s[len - 1] == '\\r')) {
        s[--len] = '\\0';
    }
}

// 统计一行中由任意多空格分隔的单词数（P090）
int countWords(const char *s) {
    int cnt = 0, inWord = 0;
    for (int i = 0; s[i] != '\\0'; i++) {
        if (s[i] != ' ') {
            if (!inWord) { cnt++; inWord = 1; }
        } else {
            inWord = 0;
        }
    }
    return cnt;
}`
        }
      ],
      pitfallIds: ["PF23", "PF24"],
      featuredProblems: ["P084", "P085", "P086", "P089", "P090", "P091", "P094", "P095", "P108", "P109", "P133", "P140", "P141"]
    },
    {
      id: "M10",
      code: "10",
      title: "自定义函数、指针交换与递归递推",
      subtitle: "值传递 vs 指针传参、数组传参、汉诺塔与爬山/兔子递推",
      weight: "高",
      labs: "实验 9～11、小测",
      summary: "实验 9～11 集中考查函数模块化封装、用指针 swap 修改主函数变量，以及递归边界/递推防 TLE（如兔子/爬山直接纯递归会超时，需递推或记忆化）。",
      keyPoints: [
        { term: "值传递无法交换外部变量", detail: "swap(int a, int b) 只交换形参副本；必须用指针 swap(int *p1, int *p2) 交换 *p1 与 *p2，调用时传 &x, &y。" },
        { term: "不要只交换指针本身", detail: "在 swap 中写 int *t = p1; p1 = p2; p2 = t; 只是交换了局部指针变量，必须解引用 int t = *p1; *p1 = *p2; *p2 = t;。" },
        { term: "数组传参必须显式传长度 n", detail: "函数形参 int list[] 会退化为指针，函数内 sizeof(list) 不是数组长度，必须额外传 int n。" },
        { term: "递归转递推防指数级 TLE", detail: "猴子爬山（走 1 步或 3 步：f[n]=f[n-1]+f[n-3]）、兔子繁殖（斐波那契）、汉诺塔步数（2^n - 1 或递推）用数组/循环 O(n) 既快又稳，大数注意 long long。" }
      ],
      templates: [
        {
          title: "指针交换排序 + 经典递推防 TLE 模板",
          note: "适配 P111～P114（指针排序）、P117（汉诺塔）、P118（猴子爬山）、P119（兔子繁殖）。",
          code: `// 1) 正确指针交换函数
void swapInt(int *p1, int *p2) {
    int t = *p1;
    *p1 = *p2;
    *p2 = t;
}

// 用 swap 对 3 个数升序排列
void sort3(int *a, int *b, int *c) {
    if (*a > *b) swapInt(a, b);
    if (*a > *c) swapInt(a, c);
    if (*b > *c) swapInt(b, c);
}

// 2) 猴子爬山（每次爬 1 阶或 3 阶，P118）递推防超时
long long climb[55] = {0, 1, 1, 2};
for (int i = 4; i <= 50; i++) {
    climb[i] = climb[i - 1] + climb[i - 3];
}`
        }
      ],
      pitfallIds: ["PF13", "PF17", "PF24"],
      featuredProblems: ["P096", "P097", "P110", "P111", "P112", "P113", "P114", "P115", "P116", "P117", "P118", "P119", "P130"]
    }
  ],

  pitfalls: [
    {
      id: "PF01",
      category: "精度与类型",
      severity: "高危",
      title: "scanf 读入 double 误写 %f",
      symptom: "WA / 读入数值变成 0 或极大乱码",
      wrongCode: `double r, h;\nscanf("%f %f", &r, &h); // 错误！double 必须用 %lf`,
      rightCode: `double r, h;\nscanf("%lf %lf", &r, &h); // 正确！输出时 %f 或 %.3f 均可`,
      explanation: "在 scanf 中 %f 按 4 字节 float 写入内存，会导致 8 字节 double 变量高位未初始化而错乱；printf 中因默认参数提升 %f 可输出 double。",
      relatedProblems: ["P006", "P007", "P040", "P114"]
    },
    {
      id: "PF02",
      category: "精度与类型",
      severity: "高危",
      title: "两个整数直接相除丢失小数部分",
      symptom: "WA（输出 3.000 或 1.0 而非真实小数）",
      wrongCode: `int a, b, c;\nscanf("%d%d%d", &a, &b, &c);\nprintf("%.3f\\n", (a + b + c) / 3); // 整数相除再转浮点已晚！`,
      rightCode: `int a, b, c;\nscanf("%d%d%d", &a, &b, &c);\nprintf("%.3f\\n", (a + b + c) / 3.0); // 至少一侧为浮点`,
      explanation: "C 语言中 int / int 执行整除向零截断，写成 1/i 或 sum/3 都会直接截去小数，应写成 1.0/i 或 (double)sum/3。",
      relatedProblems: ["P010", "P034", "P056", "P069", "P104", "P126"]
    },
    {
      id: "PF03",
      category: "格式 PE",
      severity: "常考",
      title: "忽略输入格式中的逗号、横杠或冒号分隔符",
      symptom: "WA（后面的变量全读失败）",
      wrongCode: `// 样例输入: 2,4,5\nscanf("%lf %lf %lf", &a, &b, &h); // 遇到逗号直接停止解析`,
      rightCode: `// 样例输入: 2,4,5\nscanf("%lf,%lf,%lf", &a, &b, &h); // 严格匹配逗号`,
      explanation: "scanf 默认只跳过空白符，遇到非空白分隔符（逗号、-、:）必须在格式串里原样写出。",
      relatedProblems: ["P007", "P011", "P012", "P141"]
    },
    {
      id: "PF04",
      category: "边界与溢出",
      severity: "常考",
      title: "数字反转 / 拆位未考虑原数为 0 或末尾有 0",
      symptom: "边界测试点 WA",
      wrongCode: `// 若输入 120，要求反转输出整数 21 还是 021 需看清题意！\nprintf("%d%d%d", n%10, n/10%10, n/100); // 输入 120 输出 021`,
      rightCode: `// 若按数值反转（去掉前导零）：\nint rev = (n % 10) * 100 + (n / 10 % 10) * 10 + n / 100;\nprintf("%d\\n", rev);`,
      explanation: "先看样例确认“120 反转后是否保留前导 0”。P016《三位数反转》与 P029《逆序输出》要求不同，务必核对样例与提示。",
      relatedProblems: ["P016", "P029", "P048", "P097"]
    },
    {
      id: "PF05",
      category: "精度与类型",
      severity: "高危",
      title: "作业1-B《求数列的和》强行改用 double 导致精度不符",
      symptom: "样例过了但隐藏点 WA（AC 率 37.5%）",
      wrongCode: `double n, s = 0;\nfor (int i = 0; i < m; i++) { s += n; n = sqrt(n); }`,
      rightCode: `float n, s = 0;\nfor (int i = 0; i < m; i++) {\n    s = s + n;\n    n = sqrt(n);\n} // 严格按题面要求用 float 型！`,
      explanation: "ZSTUOJ 少数老题的标程用 float 单精度，题面专门提醒“只能用 float 型，不能用 double”。平时默认用 double，但题面明示 float 时必须遵从！",
      relatedProblems: ["P121", "P044"]
    },
    {
      id: "PF06",
      category: "边界与溢出",
      severity: "高危",
      title: "if 条件写成数学连等/连不等式 0 <= x <= 3",
      symptom: "所有输入都走进第一个分支导致 WA",
      wrongCode: `if (0 <= a + b <= 3) printf("YES\\n"); // (0<=a+b) 结果只能是 0 或 1，永远 <= 3！`,
      rightCode: `if (a + b >= 0 && a + b <= 3) printf("YES\\n");`,
      explanation: "C 语言不支持链式比较，关系运算符左结合且返回 0/1，必须用 && 拆成两个条件。",
      relatedProblems: ["P031", "P033", "P043", "P052"]
    },
    {
      id: "PF07",
      category: "边界与溢出",
      severity: "高危",
      title: "一元二次方程漏判 a==0 与两实根输出顺序",
      symptom: "除零崩溃 RE 或 WA（P044 AC 率仅 22.1%）",
      wrongCode: `// 直接除以 2*a，a==0 时输出 nan/inf；未确保先大后小\nx1 = (-b + sqrt(d)) / (2 * a); // 当 a < 0 时 x1 反而比 x2 小！`,
      rightCode: `// 1. 先判 fabs(a) < 1e-6（再分 b==0 和 b!=0）\n// 2. a!=0 且 d>0 时显式比较：if (x1 < x2) swap(x1, x2);`,
      explanation: "当 a < 0 时，(-b + sqrt(d)) / (2*a) 是较小根而非较大根！显式比较大小再输出，永远不会因为 a 的正负出错。",
      relatedProblems: ["P044"]
    },
    {
      id: "PF08",
      category: "边界与溢出",
      severity: "常考",
      title: "switch 漏写 break 导致向下穿透",
      symptom: "输入 1 却连续打印 Monday 到 Sunday",
      wrongCode: `switch (d) {\n    case 1: printf("Monday\\n");\n    case 2: printf("Tuesday\\n"); // 漏 break！\n}`,
      rightCode: `switch (d) {\n    case 1: printf("Monday\\n"); break;\n    case 2: printf("Tuesday\\n"); break;\n}`,
      explanation: "除了刻意多个值共用同一分支（如工作日 case 1..5 共用），每个 case 分支必须以 break 或 return 结尾。",
      relatedProblems: ["P026", "P042", "P043"]
    },
    {
      id: "PF09",
      category: "边界与溢出",
      severity: "常考",
      title: "直角三角形未找出最长边直接判 a*a+b*b==c*c",
      symptom: "输入 5 3 4 时误判为非直角三角形",
      wrongCode: `if (a*a + b*b == c*c) printf("yes\\n"); // 没考虑 a 或 b 可能是斜边`,
      rightCode: `if (a>0 && b>0 && c>0 && (a*a+b*b==c*c || a*a+c*c==b*b || b*b+c*c==a*a))`,
      explanation: "输入的三边顺序任意，要么先排序使 c 最大，要么枚举三种斜边组合，同时确保三边均大于 0。",
      relatedProblems: ["P045"]
    },
    {
      id: "PF10",
      category: "多组输入",
      severity: "高危",
      title: "多组测试数据未在循环内重置累加器/计数器/最值",
      symptom: "第一组对、第二组及以后全 WA",
      wrongCode: `int sum = 0, n;\nwhile (scanf("%d", &n) != EOF) {\n    for (int i = 1; i <= n; i++) sum += i; // 第二组会接着累加！\n    printf("%d\\n", sum);\n}`,
      rightCode: `int n;\nwhile (scanf("%d", &n) != EOF) {\n    int sum = 0; // 必须在每组开头重新清零！\n    for (int i = 1; i <= n; i++) sum += i;\n    printf("%d\\n", sum);\n}`,
      explanation: "多组测试时，sum、cnt、flag、桶计数数组 cnt[26]（用 memset 或循环清零）都必须在 while 循环体内部重新初始化。",
      relatedProblems: ["P062", "P084", "P109", "P120", "P124"]
    },
    {
      id: "PF11",
      category: "边界与溢出",
      severity: "高危",
      title: "区间 [m, n] 输入未保证 m <= n（如样例 3 1）",
      symptom: "for(i=m; i<=n; i++) 一次都没执行，输出 0 0",
      wrongCode: `for (int i = m; i <= n; i++) { ... } // 输入 m=3, n=1 直接跳过！`,
      rightCode: `if (m > n) { int t = m; m = n; n = t; }\nfor (int i = m; i <= n; i++) { ... }`,
      explanation: "作业1-A《平方和与立方和》样例第一行就是 3 1！遇到给定两端点区间的问题，养成习惯先比较并交换确保 m <= n。",
      relatedProblems: ["P120", "P129"]
    },
    {
      id: "PF12",
      category: "边界与溢出",
      severity: "高危",
      title: "阶乘、斐波那契、LCM 中间值超出 32 位 int 上限",
      symptom: "n 稍大时输出负数或乱码（有符号溢出）",
      wrongCode: `int fact = 1;\nfor (int i = 1; i <= 20; i++) fact *= i; // 13! 就已经超过 int 最大值 21 亿！`,
      rightCode: `long long fact = 1;\nfor (int i = 1; i <= 20; i++) fact *= i;\nprintf("%lld\\n", fact);`,
      explanation: "12! ≈ 4.79×10⁸（int 安全），13! ≈ 6.22×10⁹ 已爆 int！阶乘、爬山/兔子/汉诺塔递推、多个数 LCM 一律用 long long。",
      relatedProblems: ["P049", "P057", "P058", "P100", "P117", "P118", "P119", "P130"]
    },
    {
      id: "PF13",
      category: "边界与溢出",
      severity: "高危",
      title: "递归无记忆化导致指数级超时 TLE",
      symptom: "本地小数据秒出，交 OJ 直接 Time Limit Exceeded",
      wrongCode: `long long f(int n) {\n    if (n <= 2) return 1;\n    return f(n-1) + f(n-2); // n=45 要调用 20 亿次！\n}`,
      rightCode: `long long f[60] = {0, 1, 1};\nfor (int i = 3; i <= 50; i++) f[i] = f[i-1] + f[i-2]; // O(n) 毫秒出答案`,
      explanation: "兔子繁殖、猴子爬山、汉诺塔步数虽可用递归思维推导公式，但编码时直接用数组打表递推，既满足思路又永不超时。",
      relatedProblems: ["P049", "P117", "P118", "P119"]
    },
    {
      id: "PF14",
      category: "格式 PE",
      severity: "高危",
      title: "行末多输出一个空格导致 Presentation Error / WA",
      symptom: "肉眼看输出和样例一样，却判 PE 或 WA",
      wrongCode: `for (int i = 0; i < cnt; i++) printf("%d ", a[i]); // 最后一个数后多了空格！\nprintf("\\n");`,
      rightCode: `for (int i = 0; i < cnt; i++) {\n    if (i > 0) putchar(' ');\n    printf("%d", a[i]);\n}\nputchar('\\n');`,
      explanation: "用“非首项前打空格”替代“每项后打空格”，天然保证行末零多余空格，同时兼容空列表或单元素输出。",
      relatedProblems: ["P065", "P106", "P131", "P132", "P139"]
    },
    {
      id: "PF15",
      category: "格式 PE",
      severity: "常考",
      title: "多组输出“组间空行”误写成“每组后都打空行”",
      symptom: "最后一组末尾多了一个空行，判 PE",
      wrongCode: `while (scanf("%d%d%d", &a, &b, &c) == 3) {\n    printf("%d\\n\\n", a + b + c); // 最后一组后面多了一行空行！\n}`,
      rightCode: `int first = 1;\nwhile (scanf("%d%d%d", &a, &b, &c) == 3) {\n    if (!first) printf("\\n");\n    first = 0;\n    printf("%d\\n", a + b + c);\n}`,
      explanation: "看清题面是“每两组之间有一个空行”（如 P064、P106）还是“每组数据后面输出一个空行”（如 P109），两种写法差一个末尾换行！",
      relatedProblems: ["P064", "P106", "P109"]
    },
    {
      id: "PF16",
      category: "多组输入",
      severity: "常考",
      title: "把多组测试题写成单组（或漏写 EOF 判断）",
      symptom: "只通过样例第一行，后续数据没输出直接 WA",
      wrongCode: `int n;\nscanf("%d", &n); // 题面说了“多组测试数据”，却只读了一次！`,
      rightCode: `int n;\nwhile (scanf("%d", &n) != EOF) {\n    // 处理每组数据\n}`,
      explanation: "审题第一步先看“输入”一栏！凡是出现“多组测试数据 / 多组测试实例 / 包含若干行”，必套 while 循环。",
      relatedProblems: ["P059", "P081", "P083", "P106", "P113", "P120", "P132"]
    },
    {
      id: "PF17",
      category: "边界与溢出",
      severity: "高危",
      title: "素数判定函数漏判 n <= 1（把 1 当成素数）",
      symptom: "含 1 的区间直接 WA（P132 AC 率仅 27.0%）",
      wrongCode: `int isPrime(int n) {\n    for (int i = 2; i * i <= n; i++)\n        if (n % i == 0) return 0;\n    return 1; // n=1 时循环不执行，误返回 1！\n}`,
      rightCode: `int isPrime(int n) {\n    if (n < 2) return 0; // 必须先排除 <= 1\n    for (int i = 2; i * i <= n; i++)\n        if (n % i == 0) return 0;\n    return 1;\n}`,
      explanation: "1 既不是素数也不是合数！素数函数第一行永远无条件写 if (n < 2) return 0;。",
      relatedProblems: ["P072", "P088", "P103", "P132", "P137"]
    },
    {
      id: "PF18",
      category: "边界与溢出",
      severity: "高危",
      title: "求多个数的最小公倍数时先乘后除导致 int 溢出",
      symptom: "大数测试点 WA 甚至除零 RE（P100 AC 率 31.5%）",
      wrongCode: `int ans = 1;\nans = ans * x / gcd(ans, x); // ans * x 先乘直接溢出成负数！`,
      rightCode: `long long ans = 1;\nans = ans / gcd(ans, x) * x; // 永远先除后乘，且用 long long`,
      explanation: "gcd(ans, x) 一定整除 ans，所以 ans / gcd(ans, x) 精确无余数，先除后再乘能最大程度避免中间值溢出。",
      relatedProblems: ["P100", "P050"]
    },
    {
      id: "PF19",
      category: "格式 PE",
      severity: "高危",
      title: "九九乘法表 / 哥德巴赫忽略精确域宽格式要求",
      symptom: "数字都算对却一直 WA/PE（P072 28.3%、P106 33.2%）",
      wrongCode: `// P106 每行最后一个乘式不能补空格，前面的用 "%d*%d=%-2d "\nprintf("%d*%d=%d ", j, i, i*j); // 少了左对齐 %-2d，列未对齐！`,
      rightCode: `if (j < i) printf("%d*%d=%-2d ", j, i, i * j);\nelse printf("%d*%d=%d\\n", j, i, i * j);`,
      explanation: "遇到带格式化输出要求的图形/列表题，逐字核对题面给的 printf 模板和样例中每一处空格数量。",
      relatedProblems: ["P072", "P106", "P080", "P081", "P082"]
    },
    {
      id: "PF20",
      category: "数组与矩阵",
      severity: "高危",
      title: "审题把“排序后的奇数项（位置）”看成“值为奇数”",
      symptom: "样例 20..1 碰巧全对，提交直接 WA（P139 AC 率 32.1%）",
      wrongCode: `// 样例正好是 1..20，导致“第 1,3,5 项”与“值%2==1”结果相同！\nfor (int i = 0; i < 20; i++) if (a[i] % 2 != 0) ...`,
      rightCode: `// 奇数项 = 第 1, 3, 5, ..., 19 个元素（0-based 下标 0, 2, 4, ..., 18）\nfor (int i = 0; i < 20; i += 2) { ... }`,
      explanation: "极其经典的 OJ 迷惑样例！审题遇到“第 k 项 / 奇数项 / 偶数下标”务必区分位置（index）与数值（value）。",
      relatedProblems: ["P139", "P131"]
    },
    {
      id: "PF21",
      category: "数组与矩阵",
      severity: "常考",
      title: "求最大值时初始值设为 0，遇到全负数数组出错",
      symptom: "样例含正数通过，隐藏全负数数据 WA",
      wrongCode: `int maxVal = 0;\nfor (int i = 0; i < n; i++) if (a[i] > maxVal) maxVal = a[i]; // 全负数输出 0！`,
      rightCode: `int maxVal = a[0], maxIdx = 0;\nfor (int i = 1; i < n; i++) if (a[i] > maxVal) { maxVal = a[i]; maxIdx = i; }`,
      explanation: "求最大值/最小值永远用第一个实际输入元素 a[0] 初始化，或者用 <limits.h> 的 INT_MIN / INT_MAX。",
      relatedProblems: ["P066", "P087", "P099", "P124", "P125"]
    },
    {
      id: "PF22",
      category: "数组与矩阵",
      severity: "常考",
      title: "矩阵鞍点只记录行内第一个最大值，忽略同行并列最大",
      symptom: "常规矩阵通过，含重复元素的矩阵漏判或误判",
      wrongCode: `// 若某行是 5 2 5，最大值出现两次，只检查第 0 列可能错过第 2 列的鞍点！`,
      rightCode: `int rowMax = a[i][0];\nfor (int j = 1; j < n; j++) if (a[i][j] > rowMax) rowMax = a[i][j];\nfor (int j = 0; j < n; j++) if (a[i][j] == rowMax && isColMin(i, j)) ...`,
      explanation: "先求该行最大值 rowMax，再把该行所有等于 rowMax 的列都检查一遍是否为列最小值，彻底杜绝并列值漏判。",
      relatedProblems: ["P083"]
    },
    {
      id: "PF23",
      category: "字符串缓冲",
      severity: "高危",
      title: "scanf(\"%d\") 后直接 fgets 读到空行，或混用行内可变列数",
      symptom: "字符串少读一行 / 输出错位（P141 AC 率 18.2%）",
      wrongCode: `scanf("%d", &n);\nfgets(s, sizeof(s), stdin); // 读到的是上一行留下的 '\\n'！`,
      rightCode: `scanf("%d", &n);\nwhile (getchar() != '\\n'); // 先清空当前行尾回车再 fgets！\nfgets(s, sizeof(s), stdin);`,
      explanation: "scanf(\"%d\") 不消耗后面的换行符；而像 P141 每行字段数不固定（hh:mm:ss 或 hh:mm:ss v），应统一用 fgets 读整行再 sscanf 判断返回值。",
      relatedProblems: ["P084", "P085", "P090", "P095", "P109", "P141"]
    },
    {
      id: "PF24",
      category: "函数指针递归",
      severity: "高危",
      title: "指针 swap 函数写成值传递，或只交换了形参指针地址",
      symptom: "调用 swap 后主函数里的数纹丝不动",
      wrongCode: `void swap(int *p1, int *p2) {\n    int *t = p1; p1 = p2; p2 = t; // 只改了局部变量 p1/p2，外部变量未变！\n}`,
      rightCode: `void swap(int *p1, int *p2) {\n    int t = *p1; *p1 = *p2; *p2 = t; // 必须解引用交换指向的值！\n}`,
      explanation: "C 语言一切函数参数都是值传递。传指针的目的是通过 *p1、*p2 读写主调函数变量所在的内存单元，而不是改写指针形参本身。",
      relatedProblems: ["P111", "P112", "P113", "P114"]
    }
  ],

  checklist: [
    { id: "CK01", text: "头文件齐全：#include <stdio.h>，用到 sqrt/fabs/pow 必加 <math.h>，用到 strlen/strcmp/memset 必加 <string.h>。" },
    { id: "CK02", text: "审清输入模式：单组 / EOF 多组 / T 组 / 0 结束，绝不漏套 while 循环。" },
    { id: "CK03", text: "多组循环内重置变量：sum、cnt、flag、频次数组都在每组开头重新清零。" },
    { id: "CK04", text: "核对变量类型：double 输入用 %lf，大阶乘/递推/多组 LCM 用 long long 与 %lld，题面特指 float 时严格用 float。" },
    { id: "CK05", text: "检查整数除法陷阱：分子或分母至少一侧加 .0 或强转 (double)。" },
    { id: "CK06", text: "检查边界特例：n=0、n=1（1 不是素数）、负数、区间 m>n、全负数求最大值。" },
    { id: "CK07", text: "字符串读整行安全：禁用 gets()，改用 fgets() 并手动剥离末尾 \\r 和 \\n；scanf 后接 fgets 先清行尾回车。" },
    { id: "CK08", text: "严格检查输出格式：小数位数、大小写（YES/Yes/NO/No）、行末有无多余空格、组间空行是否多打。" },
    { id: "CK09", text: "数组多开 10～20 格防越界，字符串数组为末尾 '\\0' 至少多留 1 字节。" },
    { id: "CK10", text: "main 函数写 int main(void) 并在结尾 return 0;（OJ 若检测到非零退出码可能直接判 RE）。" }
  ]
};
