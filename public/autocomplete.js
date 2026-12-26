(function () {
  'use strict';

  const SNIPPET_ITEMS = [
    {
      label: 'System.out.println()',
      insertText: 'System.out.println($0);',
      kind: 'SNIP',
      detail: '打印并换行',
      aliases: ['sout', 'syso', 'sysout', 'println', 'print'],
    },
    {
      label: 'System.out.print()',
      insertText: 'System.out.print($0);',
      kind: 'SNIP',
      detail: '打印不换行',
      aliases: ['sop', 'sysp', 'print'],
    },
    {
      label: 'System.out.printf()',
      insertText: 'System.out.printf("$0%n");',
      kind: 'SNIP',
      detail: '格式化打印',
      aliases: ['souf', 'printf'],
    },
    {
      label: 'public static void main',
      insertText: 'public static void main(String[] args) {\n    $0\n}',
      kind: 'SNIP',
      detail: '程序主入口方法',
      aliases: ['psvm', 'main'],
    },
    {
      label: 'Scanner sc = new Scanner(System.in);',
      insertText: 'Scanner sc = new Scanner(System.in);$0',
      kind: 'SNIP',
      detail: '创建键盘输入扫描器',
      aliases: ['scin', 'scanner', 'scan'],
    },
    {
      label: 'for (int i = 0; i < n; i++)',
      insertText: 'for (int i = 0; i < $0; i++) {\n    \n}',
      kind: 'SNIP',
      detail: '索引 for 循环',
      aliases: ['fori', 'for'],
    },
    {
      label: 'for (Type item : list)',
      insertText: 'for (String item : $0) {\n    \n}',
      kind: 'SNIP',
      detail: '增强 for-each 遍历',
      aliases: ['fore', 'foreach', 'iter'],
    },
    {
      label: 'if (...) { } else { }',
      insertText: 'if ($0) {\n    \n} else {\n    \n}',
      kind: 'SNIP',
      detail: '条件分支语句',
      aliases: ['ife', 'ifelse'],
    },
    {
      label: 'while (...)',
      insertText: 'while ($0) {\n    \n}',
      kind: 'SNIP',
      detail: 'while 循环',
      aliases: ['whl', 'while'],
    },
    {
      label: 'try { } catch (Exception e)',
      insertText: 'try {\n    $0\n} catch (Exception e) {\n    e.printStackTrace();\n}',
      kind: 'SNIP',
      detail: '异常捕获块',
      aliases: ['tryc', 'trycatch'],
    },
    {
      label: 'import java.util.Scanner;',
      insertText: 'import java.util.Scanner;$0',
      kind: 'SNIP',
      detail: '导入 Scanner 类',
      aliases: ['impsc', 'importscanner'],
    },
    {
      label: 'import java.util.ArrayList;',
      insertText: 'import java.util.ArrayList;$0',
      kind: 'SNIP',
      detail: '导入 ArrayList 集合',
      aliases: ['impal', 'importarraylist'],
    },
  ];

  const KEYWORD_ITEMS = [
    ['public', '公开访问权限'],
    ['private', '私有访问权限（仅本类可见）'],
    ['protected', '受保护权限（同包与子类可见）'],
    ['class', '定义类'],
    ['interface', '定义接口'],
    ['abstract', '抽象类或抽象方法'],
    ['extends', '继承父类 / 父接口'],
    ['implements', '实现接口'],
    ['static', '静态类成员'],
    ['final', '常量 / 最终类 / 不可重写方法'],
    ['void', '无返回值'],
    ['return', '返回结果并结束方法'],
    ['new', '实例化对象或数组'],
    ['this', '当前对象引用'],
    ['super', '父类对象引用'],
    ['package', '声明所属包'],
    ['import', '导入外部包或类'],
    ['boolean', '布尔基本类型'],
    ['int', '32位整数类型'],
    ['long', '64位长整数类型'],
    ['double', '64位双精度浮点'],
    ['float', '32位单精度浮点'],
    ['char', '16位 Unicode 字符'],
    ['byte', '8位字节整数'],
    ['short', '16位短整数'],
    ['switch', '多路分支开关'],
    ['case', 'switch 匹配分支'],
    ['default', '默认分支 / Java8 接口默认方法'],
    ['break', '跳出当前循环或 switch'],
    ['continue', '跳过本次循环进入下一轮'],
    ['instanceof', '判断对象运行时类型'],
    ['throws', '声明方法可能抛出的异常'],
    ['throw', '手动抛出异常'],
    ['true', '布尔真值'],
    ['false', '布尔假值'],
    ['null', '空引用'],
    ['@Override', '标注重写父类/接口方法'],
  ].map(([label, detail]) => ({
    label,
    insertText: label,
    kind: 'KW',
    detail,
    aliases: [],
  }));

  const STD_CLASS_ITEMS = [
    ['String', '不可变字符串类', ['str']],
    ['StringBuilder', '可变字符串（单线程高效）', ['sb', 'sbd']],
    ['StringBuffer', '可变字符串（线程安全）', ['sbf']],
    ['Scanner', '输入扫描器（键盘/文件）', ['sc', 'scan']],
    ['System', '系统类（out / in / exit）', ['sys']],
    ['Math', '数学工具类（random / sqrt）', ['mth']],
    ['Arrays', '数组工具类（sort / toString）', ['arr']],
    ['Collections', '集合工具类（sort / reverse）', ['col', 'coll']],
    ['ArrayList', '动态数组列表', ['al', 'alist']],
    ['List', '列表接口', ['lst']],
    ['HashMap', '键值对哈希映射', ['hm', 'hmap']],
    ['Map', '映射接口', []],
    ['HashSet', '不重复哈希集合', ['hs', 'hset']],
    ['Set', '集合接口', []],
    ['File', '文件与目录对象', []],
    ['BufferedReader', '缓冲字符输入流（readLine）', ['br', 'buf']],
    ['BufferedWriter', '缓冲字符输出流', ['bw']],
    ['FileInputStream', '文件字节输入流', ['fis']],
    ['InputStreamReader', '字节流转字符流（可指定UTF-8）', ['isr']],
    ['Random', '随机数生成器', ['rnd', 'rand']],
    ['Integer', 'int 包装类（parseInt）', ['intg']],
    ['Double', 'double 包装类（parseDouble）', ['dbl']],
    ['Character', 'char 包装类', ['chr']],
    ['Comparable', '内部比较器接口（compareTo）', ['cmp']],
    ['Comparator', '外部比较器接口（compare）', ['cmpr']],
    ['Thread', '线程类', ['thr']],
    ['Runnable', '线程任务接口', ['run']],
    ['Object', '所有类的根父类', ['obj']],
    ['Exception', '通用异常类', ['exc']],
  ].map(([label, detail, aliases]) => ({
    label,
    insertText: label,
    kind: 'CLS',
    detail,
    aliases,
  }));

  const TYPE_MEMBERS = {
    System: [
      { label: 'out.println()', insertText: 'out.println($0);', kind: 'FN', detail: '标准输出并换行', aliases: ['println', 'pl'] },
      { label: 'out.print()', insertText: 'out.print($0);', kind: 'FN', detail: '标准输出不换行', aliases: ['print'] },
      { label: 'out.printf()', insertText: 'out.printf("$0%n");', kind: 'FN', detail: '格式化输出', aliases: ['printf'] },
      { label: 'out', insertText: 'out', kind: 'VAR', detail: '标准输出流 PrintStream', aliases: [] },
      { label: 'in', insertText: 'in', kind: 'VAR', detail: '标准输入流 InputStream', aliases: [] },
      { label: 'err.println()', insertText: 'err.println($0);', kind: 'FN', detail: '标准错误输出', aliases: ['err'] },
      { label: 'exit(0)', insertText: 'exit(0);', kind: 'FN', detail: '结束当前 JVM 进程', aliases: [] },
      { label: 'currentTimeMillis()', insertText: 'currentTimeMillis()', kind: 'FN', detail: '获取当前毫秒时间戳', aliases: ['time'] },
      { label: 'getProperty()', insertText: 'getProperty("$0")', kind: 'FN', detail: '读取系统属性', aliases: ['prop'] },
    ],
    'System.out': [
      { label: 'println()', insertText: 'println($0);', kind: 'FN', detail: '打印并换行', aliases: ['pl'] },
      { label: 'print()', insertText: 'print($0);', kind: 'FN', detail: '打印不换行', aliases: ['p'] },
      { label: 'printf()', insertText: 'printf("$0%n");', kind: 'FN', detail: '格式化打印', aliases: ['pf'] },
      { label: 'flush()', insertText: 'flush();', kind: 'FN', detail: '立即刷新输出缓冲区', aliases: [] },
    ],
    String: [
      { label: 'length()', insertText: 'length()', kind: 'FN', detail: '返回字符串长度', aliases: ['len'] },
      { label: 'equals()', insertText: 'equals($0)', kind: 'FN', detail: '比较字符串内容是否相等', aliases: ['eq'] },
      { label: 'equalsIgnoreCase()', insertText: 'equalsIgnoreCase($0)', kind: 'FN', detail: '忽略大小写比较', aliases: ['eqi'] },
      { label: 'contains()', insertText: 'contains($0)', kind: 'FN', detail: '判断是否包含子串', aliases: ['has'] },
      { label: 'indexOf()', insertText: 'indexOf($0)', kind: 'FN', detail: '查找子串首次出现下标', aliases: ['idx'] },
      { label: 'substring()', insertText: 'substring($0)', kind: 'FN', detail: '截取子字符串', aliases: ['sub'] },
      { label: 'split()', insertText: 'split("$0")', kind: 'FN', detail: '按分隔符拆分字符串数组', aliases: ['sp'] },
      { label: 'replace()', insertText: 'replace($0)', kind: 'FN', detail: '替换指定字符或子串', aliases: ['rep'] },
      { label: 'startsWith()', insertText: 'startsWith("$0")', kind: 'FN', detail: '判断是否以指定前缀开头', aliases: ['sw'] },
      { label: 'endsWith()', insertText: 'endsWith("$0")', kind: 'FN', detail: '判断是否以指定后缀结尾', aliases: ['ew'] },
      { label: 'charAt()', insertText: 'charAt($0)', kind: 'FN', detail: '获取指定下标的字符', aliases: ['ca'] },
      { label: 'compareTo()', insertText: 'compareTo($0)', kind: 'FN', detail: '按字典序比较字符串', aliases: ['cmp'] },
      { label: 'trim()', insertText: 'trim()', kind: 'FN', detail: '去除首尾空白字符', aliases: [] },
      { label: 'isEmpty()', insertText: 'isEmpty()', kind: 'FN', detail: '判断是否为空串', aliases: ['emp'] },
      { label: 'toLowerCase()', insertText: 'toLowerCase()', kind: 'FN', detail: '转为全小写', aliases: ['low'] },
      { label: 'toUpperCase()', insertText: 'toUpperCase()', kind: 'FN', detail: '转为全大写', aliases: ['up'] },
      { label: 'valueOf()', insertText: 'valueOf($0)', kind: 'FN', detail: '（静态）将其他类型转为字符串', aliases: ['val'] },
      { label: 'format()', insertText: 'format("$0", )', kind: 'FN', detail: '（静态）格式化字符串', aliases: ['fmt'] },
    ],
    Scanner: [
      { label: 'nextLine()', insertText: 'nextLine()', kind: 'FN', detail: '读取一整行文本', aliases: ['nl'] },
      { label: 'nextInt()', insertText: 'nextInt()', kind: 'FN', detail: '读取一个整数 int', aliases: ['ni'] },
      { label: 'nextDouble()', insertText: 'nextDouble()', kind: 'FN', detail: '读取一个浮点数 double', aliases: ['nd'] },
      { label: 'next()', insertText: 'next()', kind: 'FN', detail: '读取下一个空白分隔词元', aliases: ['nx'] },
      { label: 'hasNext()', insertText: 'hasNext()', kind: 'FN', detail: '判断是否还有后续输入', aliases: ['hn'] },
      { label: 'hasNextLine()', insertText: 'hasNextLine()', kind: 'FN', detail: '判断是否还有下一行', aliases: ['hnl'] },
      { label: 'hasNextInt()', insertText: 'hasNextInt()', kind: 'FN', detail: '判断下一个是否为整数', aliases: ['hni'] },
      { label: 'useDelimiter()', insertText: 'useDelimiter("$0")', kind: 'FN', detail: '自定义分隔符（正则）', aliases: ['del'] },
      { label: 'close()', insertText: 'close();', kind: 'FN', detail: '关闭扫描器释放资源', aliases: ['cl'] },
    ],
    ArrayList: [
      { label: 'add()', insertText: 'add($0)', kind: 'FN', detail: '向列表末尾添加元素', aliases: [] },
      { label: 'get()', insertText: 'get($0)', kind: 'FN', detail: '按索引获取元素', aliases: [] },
      { label: 'set()', insertText: 'set($0, )', kind: 'FN', detail: '修改指定索引的元素', aliases: [] },
      { label: 'remove()', insertText: 'remove($0)', kind: 'FN', detail: '移除指定索引或对象', aliases: ['rm'] },
      { label: 'size()', insertText: 'size()', kind: 'FN', detail: '返回元素个数', aliases: ['len'] },
      { label: 'isEmpty()', insertText: 'isEmpty()', kind: 'FN', detail: '判断列表是否为空', aliases: ['emp'] },
      { label: 'contains()', insertText: 'contains($0)', kind: 'FN', detail: '判断是否包含某元素', aliases: ['has'] },
      { label: 'clear()', insertText: 'clear();', kind: 'FN', detail: '清空列表全部元素', aliases: [] },
    ],
    HashMap: [
      { label: 'put()', insertText: 'put($0, )', kind: 'FN', detail: '写入键值对', aliases: [] },
      { label: 'get()', insertText: 'get($0)', kind: 'FN', detail: '按键取值', aliases: [] },
      { label: 'getOrDefault()', insertText: 'getOrDefault($0, )', kind: 'FN', detail: '取值或返回默认值', aliases: ['god'] },
      { label: 'containsKey()', insertText: 'containsKey($0)', kind: 'FN', detail: '判断是否包含指定键', aliases: ['ck'] },
      { label: 'keySet()', insertText: 'keySet()', kind: 'FN', detail: '获取全部键集合', aliases: ['ks'] },
      { label: 'values()', insertText: 'values()', kind: 'FN', detail: '获取全部值集合', aliases: ['vals'] },
      { label: 'entrySet()', insertText: 'entrySet()', kind: 'FN', detail: '获取键值对集合', aliases: ['es'] },
      { label: 'size()', insertText: 'size()', kind: 'FN', detail: '返回键值对数量', aliases: [] },
    ],
    HashSet: [
      { label: 'add()', insertText: 'add($0)', kind: 'FN', detail: '添加元素（自动去重）', aliases: [] },
      { label: 'contains()', insertText: 'contains($0)', kind: 'FN', detail: '判断是否包含元素', aliases: ['has'] },
      { label: 'remove()', insertText: 'remove($0)', kind: 'FN', detail: '移除元素', aliases: ['rm'] },
      { label: 'size()', insertText: 'size()', kind: 'FN', detail: '返回集合大小', aliases: [] },
      { label: 'isEmpty()', insertText: 'isEmpty()', kind: 'FN', detail: '判断是否为空', aliases: [] },
    ],
    StringBuilder: [
      { label: 'append()', insertText: 'append($0)', kind: 'FN', detail: '尾部追加内容（支持链式）', aliases: ['app'] },
      { label: 'toString()', insertText: 'toString()', kind: 'FN', detail: '转为 String 字符串', aliases: ['ts'] },
      { label: 'length()', insertText: 'length()', kind: 'FN', detail: '返回当前字符长度', aliases: ['len'] },
      { label: 'charAt()', insertText: 'charAt($0)', kind: 'FN', detail: '获取指定下标字符', aliases: ['ca'] },
      { label: 'setCharAt()', insertText: 'setCharAt($0, )', kind: 'FN', detail: '修改指定下标字符', aliases: ['sca'] },
      { label: 'reverse()', insertText: 'reverse()', kind: 'FN', detail: '原地反转字符串', aliases: ['rev'] },
      { label: 'delete()', insertText: 'delete($0, )', kind: 'FN', detail: '删除指定区间字符', aliases: ['del'] },
    ],
    Math: [
      { label: 'random()', insertText: 'random()', kind: 'FN', detail: '返回 [0.0, 1.0) 随机小数', aliases: ['rnd'] },
      { label: 'sqrt()', insertText: 'sqrt($0)', kind: 'FN', detail: '求平方根', aliases: [] },
      { label: 'pow()', insertText: 'pow($0, )', kind: 'FN', detail: '求次幂 a^b', aliases: [] },
      { label: 'abs()', insertText: 'abs($0)', kind: 'FN', detail: '求绝对值', aliases: [] },
      { label: 'max()', insertText: 'max($0, )', kind: 'FN', detail: '返回两者较大值', aliases: [] },
      { label: 'min()', insertText: 'min($0, )', kind: 'FN', detail: '返回两者较小值', aliases: [] },
      { label: 'round()', insertText: 'round($0)', kind: 'FN', detail: '四舍五入取整', aliases: [] },
      { label: 'PI', insertText: 'PI', kind: 'VAR', detail: '圆周率常量 3.14159...', aliases: [] },
    ],
    Arrays: [
      { label: 'sort()', insertText: 'sort($0);', kind: 'FN', detail: '将数组按升序排序', aliases: [] },
      { label: 'toString()', insertText: 'toString($0)', kind: 'FN', detail: '把数组转为可读字符串', aliases: ['ts'] },
      { label: 'copyOf()', insertText: 'copyOf($0, )', kind: 'FN', detail: '复制指定长度的新数组', aliases: ['cp'] },
      { label: 'fill()', insertText: 'fill($0, );', kind: 'FN', detail: '用指定值填充数组', aliases: [] },
      { label: 'asList()', insertText: 'asList($0)', kind: 'FN', detail: '将数组转为固定长度列表', aliases: ['al'] },
    ],
    Collections: [
      { label: 'sort()', insertText: 'sort($0);', kind: 'FN', detail: '对列表排序（支持 Comparator）', aliases: [] },
      { label: 'reverse()', insertText: 'reverse($0);', kind: 'FN', detail: '反转列表元素顺序', aliases: ['rev'] },
      { label: 'shuffle()', insertText: 'shuffle($0);', kind: 'FN', detail: '随机打乱列表顺序（适合抽检）', aliases: ['shf'] },
      { label: 'max()', insertText: 'max($0)', kind: 'FN', detail: '返回集合最大元素', aliases: [] },
      { label: 'min()', insertText: 'min($0)', kind: 'FN', detail: '返回集合最小元素', aliases: [] },
    ],
    Integer: [
      { label: 'parseInt()', insertText: 'parseInt($0)', kind: 'FN', detail: '将字符串解析为 int', aliases: ['pi'] },
      { label: 'valueOf()', insertText: 'valueOf($0)', kind: 'FN', detail: '转为 Integer 包装对象', aliases: ['vo'] },
      { label: 'compare()', insertText: 'compare($0, )', kind: 'FN', detail: '比较两个整数大小', aliases: ['cmp'] },
      { label: 'MAX_VALUE', insertText: 'MAX_VALUE', kind: 'VAR', detail: 'int 最大值', aliases: ['max'] },
      { label: 'MIN_VALUE', insertText: 'MIN_VALUE', kind: 'VAR', detail: 'int 最小值', aliases: ['min'] },
    ],
    Double: [
      { label: 'parseDouble()', insertText: 'parseDouble($0)', kind: 'FN', detail: '将字符串解析为 double', aliases: ['pd'] },
      { label: 'valueOf()', insertText: 'valueOf($0)', kind: 'FN', detail: '转为 Double 对象', aliases: ['vo'] },
      { label: 'compare()', insertText: 'compare($0, )', kind: 'FN', detail: '比较两个浮点数大小', aliases: ['cmp'] },
    ],
    Random: [
      { label: 'nextInt()', insertText: 'nextInt($0)', kind: 'FN', detail: '生成 [0, bound) 随机整数', aliases: ['ni'] },
      { label: 'nextDouble()', insertText: 'nextDouble()', kind: 'FN', detail: '生成 [0.0, 1.0) 随机小数', aliases: ['nd'] },
      { label: 'nextBoolean()', insertText: 'nextBoolean()', kind: 'FN', detail: '生成随机布尔值', aliases: ['nb'] },
    ],
    BufferedReader: [
      { label: 'readLine()', insertText: 'readLine()', kind: 'FN', detail: '读取文件下一行（末尾返回 null）', aliases: ['rl'] },
      { label: 'close()', insertText: 'close();', kind: 'FN', detail: '关闭输入流', aliases: ['cl'] },
    ],
    File: [
      { label: 'exists()', insertText: 'exists()', kind: 'FN', detail: '判断文件或目录是否存在', aliases: ['ex'] },
      { label: 'getName()', insertText: 'getName()', kind: 'FN', detail: '获取文件名', aliases: ['gn'] },
      { label: 'getPath()', insertText: 'getPath()', kind: 'FN', detail: '获取文件路径', aliases: ['gp'] },
      { label: 'length()', insertText: 'length()', kind: 'FN', detail: '获取文件字节长度', aliases: ['len'] },
    ],
    Array: [
      { label: 'length', insertText: 'length', kind: 'VAR', detail: '数组元素长度（属性无括号）', aliases: ['len'] },
    ],
  };

  TYPE_MEMBERS.List = TYPE_MEMBERS.ArrayList;
  TYPE_MEMBERS.Map = TYPE_MEMBERS.HashMap;
  TYPE_MEMBERS.Set = TYPE_MEMBERS.HashSet;
  TYPE_MEMBERS.StringBuffer = TYPE_MEMBERS.StringBuilder;

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  /**
   * Subsequence + prefix + camelCase + alias fuzzy scorer.
   * Returns { score, indices } or null if no match.
   */
  function fuzzyScore(query, target, aliases = []) {
    if (!query) return { score: 10, indices: [] };
    const q = query.toLowerCase();
    const t = target.toLowerCase();

    // Exact match
    if (t === q) {
      return { score: 260, indices: Array.from({ length: target.length }, (_, i) => i) };
    }

    // Exact or prefix alias match (e.g., syso -> System.out.println(), al -> ArrayList)
    let aliasBonus = 0;
    for (const al of aliases || []) {
      const a = al.toLowerCase();
      if (a === q) {
        aliasBonus = Math.max(aliasBonus, 230);
      } else if (a.startsWith(q)) {
        aliasBonus = Math.max(aliasBonus, 170 - (a.length - q.length));
      }
    }

    // Subsequence match on target label
    const indices = [];
    let qi = 0;
    let score = 0;
    let consecutive = 0;

    for (let ti = 0; ti < target.length && qi < q.length; ti++) {
      if (t[ti] === q[qi]) {
        indices.push(ti);
        if (ti === 0) score += 28;
        if (consecutive > 0) score += 16;
        // Word / camelCase / dot boundary bonus
        const prev = ti > 0 ? target[ti - 1] : '';
        if (
          ti === 0 ||
          prev === '.' ||
          prev === '_' ||
          prev === ' ' ||
          (/[a-z]/.test(prev) && /[A-Z]/.test(target[ti]))
        ) {
          score += 22;
        }
        consecutive++;
        qi++;
      } else {
        consecutive = 0;
      }
    }

    if (qi === q.length) {
      if (t.startsWith(q)) score += 90;
      // Prefer shorter, tighter matches
      score -= Math.min(35, (target.length - q.length) * 0.6);
      return { score: Math.max(score, aliasBonus), indices };
    }

    if (aliasBonus > 0) {
      return { score: aliasBonus, indices: [] };
    }
    return null;
  }

  function highlightMatchedLabel(label, indices) {
    if (!indices || indices.length === 0) return escapeHtml(label);
    const set = new Set(indices);
    let out = '';
    for (let i = 0; i < label.length; i++) {
      const ch = escapeHtml(label[i]);
      out += set.has(i) ? `<mark>${ch}</mark>` : ch;
    }
    return out;
  }

  /**
   * Extract local variable types, local symbols, and user-defined class members from current buffer.
   */
  function analyzeLocalBuffer(code) {
    const varTypes = new Map();
    const symbols = new Map(); // name -> { kind, detail }
    const classMembers = new Map(); // ClassName -> [{ label, insertText, kind, detail }]

    // 1. Find class & interface names
    const classDeclRe = /\b(?:class|interface|enum)\s+([A-Za-z_$][\w$]*)/g;
    let m;
    while ((m = classDeclRe.exec(code)) !== null) {
      symbols.set(m[1], { kind: 'CLS', detail: '当前文件定义的类/接口' });
    }

    // 2. Find declared variable types (e.g., Scanner sc, ArrayList<Student> list, int[] table)
    const varDeclRe =
      /\b([A-Za-z_$][\w$]*)(?:<[^>\n;]+>)?(\s*\[\s*\])?\s+([a-z_$][\w$]*)\s*(?:[=;,):])/g;
    const nonTypes = new Set([
      'return', 'new', 'throw', 'package', 'import', 'else', 'case', 'extends', 'implements',
    ]);
    while ((m = varDeclRe.exec(code)) !== null) {
      const rawType = m[1];
      const isArr = Boolean(m[2]);
      const varName = m[3];
      if (nonTypes.has(rawType)) continue;
      const resolvedType = isArr ? 'Array' : rawType;
      varTypes.set(varName, resolvedType);
      if (!symbols.has(varName)) {
        symbols.set(varName, { kind: 'VAR', detail: `${rawType}${isArr ? '[]' : ''} 局部变量/字段` });
      }
    }

    // 3. Find methods declared in current file
    const methodRe =
      /\b(?:public|private|protected|static|final|abstract|synchronized|\s)+\s+[A-Za-z_$][\w$<>\[\]]*\s+([a-z_$][\w$]*)\s*\(([^)\n]*)\)\s*(?:throws\s+[\w,\s]+)?\{/g;
    while ((m = methodRe.exec(code)) !== null) {
      const fnName = m[1];
      if (fnName === 'if' || fnName === 'for' || fnName === 'while' || fnName === 'switch' || fnName === 'catch') {
        continue;
      }
      const hasParams = m[2].trim().length > 0;
      symbols.set(fnName, {
        kind: 'FN',
        detail: `本文件方法 (${m[2].trim()})`,
        insertText: hasParams ? `${fnName}($0)` : `${fnName}()`,
        label: `${fnName}()`,
      });
    }

    // 4. Extract simple members per class/interface for `obj.` and `this.` completion
    const classBlockRe = /\b(?:class|interface)\s+([A-Za-z_$][\w$]*)[^{]*\{/g;
    while ((m = classBlockRe.exec(code)) !== null) {
      const clsName = m[1];
      const startBrace = m.index + m[0].length - 1;
      let depth = 0;
      let endIdx = startBrace;
      for (let i = startBrace; i < code.length; i++) {
        if (code[i] === '{') depth++;
        else if (code[i] === '}') {
          depth--;
          if (depth === 0) {
            endIdx = i;
            break;
          }
        }
      }
      const body = code.slice(startBrace + 1, endIdx);
      const members = [];
      const seen = new Set();

      // Fields
      const fieldRe =
        /(?:^|\n)\s*(?:(?:public|private|protected|static|final)\s+)*([A-Za-z_$][\w$<>\[\]]*)\s+([a-z_$][\w$]*)\s*(?:=|;)/g;
      let fm;
      while ((fm = fieldRe.exec(body)) !== null) {
        if (nonTypes.has(fm[1]) || seen.has(fm[2])) continue;
        seen.add(fm[2]);
        members.push({
          label: fm[2],
          insertText: fm[2],
          kind: 'VAR',
          detail: `${clsName}.${fm[2]} (${fm[1]})`,
          aliases: [],
        });
      }

      // Methods (including interface abstract/default/static methods)
      const memFnRe =
        /(?:^|\n)\s*(?:(?:public|private|protected|static|final|abstract|default)\s+)*([A-Za-z_$][\w$<>\[\]]*)\s+([a-z_$][\w$]*)\s*\(([^)\n]*)\)/g;
      let mm;
      while ((mm = memFnRe.exec(body)) !== null) {
        const fn = mm[2];
        if (fn === 'if' || fn === 'for' || fn === 'while' || fn === 'switch' || fn === clsName || seen.has(fn)) {
          continue;
        }
        seen.add(fn);
        const hasArgs = mm[3].trim().length > 0;
        members.push({
          label: `${fn}()`,
          insertText: hasArgs ? `${fn}($0)` : `${fn}()`,
          kind: 'FN',
          detail: `${clsName} 方法 → ${mm[1]}`,
          aliases: [],
        });
      }
      classMembers.set(clsName, members);
    }

    return { varTypes, symbols, classMembers };
  }

  function findEnclosingClassName(code, cursorPos) {
    const before = code.slice(0, cursorPos);
    const matches = [...before.matchAll(/\bclass\s+([A-Za-z_$][\w$]*)/g)];
    return matches.length > 0 ? matches[matches.length - 1][1] : null;
  }

  // Reuse the course vocabulary and ranking with CodeMirror's completion UI.
  class JavaAutocomplete {
    close() { this.items=[]; }
    trigger(manual = false) {
      if (this.editor.language !== 'java') {
        this.close();
        return;
      }

      const textarea = this.editor.textarea;
      const pos = textarea.selectionStart;
      if (pos !== textarea.selectionEnd) {
        this.close();
        return;
      }

      const code = textarea.value;
      const lineStart = code.lastIndexOf('\n', pos - 1) + 1;
      const linePrefix = code.slice(lineStart, pos);

      // Do not trigger inside single-line comments or unclosed string literals
      if (/\/\//.test(linePrefix)) {
        this.close();
        return;
      }
      const quotes = (linePrefix.match(/(?<!\\)"/g) || []).length;
      if (quotes % 2 === 1) {
        this.close();
        return;
      }

      const analysis = analyzeLocalBuffer(code);

      // Case 1: Dot member completion (e.g., `System.out.pr`, `sc.`, `str.sub`, `this.`)
      const dotMatch = linePrefix.match(/([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)\.([A-Za-z_$][\w$]*)?$/);
      if (dotMatch) {
        const receiver = dotMatch[1];
        const query = dotMatch[2] || '';
        this.replaceStart = pos - query.length;

        let candidates = [];
        if (TYPE_MEMBERS[receiver]) {
          candidates = TYPE_MEMBERS[receiver];
        } else if (receiver === 'this') {
          const cls = findEnclosingClassName(code, pos);
          candidates = (cls && analysis.classMembers.get(cls)) || [];
        } else {
          const inferredType = analysis.varTypes.get(receiver);
          if (inferredType && TYPE_MEMBERS[inferredType]) {
            candidates = TYPE_MEMBERS[inferredType];
          } else if (inferredType && analysis.classMembers.has(inferredType)) {
            candidates = analysis.classMembers.get(inferredType);
          } else if (analysis.classMembers.has(receiver)) {
            candidates = analysis.classMembers.get(receiver);
          } else {
            // Fallback common object methods when type unknown
            candidates = [
              { label: 'toString()', insertText: 'toString()', kind: 'FN', detail: '转为字符串表示', aliases: ['ts'] },
              { label: 'equals()', insertText: 'equals($0)', kind: 'FN', detail: '比较对象内容', aliases: ['eq'] },
              { label: 'getClass()', insertText: 'getClass()', kind: 'FN', detail: '获取运行时类对象', aliases: ['gc'] },
            ];
          }
        }

        this.rankAndShow(candidates, query, pos);
        return;
      }

      // Case 2: General fuzzy identifier / snippet completion
      const wordMatch = linePrefix.match(/(@?[A-Za-z_$][\w$]*)$/);
      if (!wordMatch) {
        if (manual) {
          this.replaceStart = pos;
          this.rankAndShow([...SNIPPET_ITEMS, ...STD_CLASS_ITEMS.slice(0, 8)], '', pos);
        } else {
          this.close();
        }
        return;
      }

      const query = wordMatch[1];
      if (!manual && query.length < 2) {
        this.close();
        return;
      }

      this.replaceStart = pos - query.length;

      // Build candidate pool: snippets + local symbols + standard classes + keywords
      const localItems = [];
      for (const [name, meta] of analysis.symbols.entries()) {
        if (name === query) continue;
        localItems.push({
          label: meta.label || name,
          insertText: meta.insertText || name,
          kind: meta.kind,
          detail: meta.detail,
          aliases: [],
        });
      }

      const seenLabels = new Set();
      const pool = [];
      for (const item of [...SNIPPET_ITEMS, ...localItems, ...STD_CLASS_ITEMS, ...KEYWORD_ITEMS]) {
        if (seenLabels.has(item.label)) continue;
        seenLabels.add(item.label);
        pool.push(item);
      }

      this.rankAndShow(pool, query, pos);
    }

    rankAndShow(candidates, query, cursorPos) {
      const scored = [];
      for (const item of candidates) {
        const res = fuzzyScore(query, item.label, item.aliases);
        if (res) {
          // Slight priority boost for snippets and local variables when equally matched
          const kindBoost = item.kind === 'SNIP' ? 12 : item.kind === 'VAR' ? 6 : 0;
          scored.push({ ...item, score: res.score + kindBoost, indices: res.indices });
        }
      }

      scored.sort((a, b) => b.score - a.score || a.label.length - b.label.length);
      this.items = scored.slice(0, 9);

    }
  }
  window.javaSuggestions=(value,pos,manual)=>{
    const source=new JavaAutocomplete();
    source.editor={language:'java',textarea:{value,selectionStart:pos,selectionEnd:pos}};
    source.trigger(manual);
    return source.items?.length?{from:source.replaceStart,items:source.items}:null;
  };
})();
