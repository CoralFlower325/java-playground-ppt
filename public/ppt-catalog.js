(function () {
  'use strict';
  window.PPT_CHAPTER_FILES = ['/course/chapter05.json','/course/chapter06.json','/course/chapter07.json','/course/chapter08.json'];
  window.PPT_CHAPTERS = [
  {
    "id": "ch01",
    "title": "第 1 章 · Java 概述与环境",
    "subtitle": "1.1 - 1.2 程序结构与入口",
    "examples": [
      {
        "id": "ch01-hello-world-app",
        "section": "1.1 · P25",
        "title": "从源码到字节码（HelloWorldApp）",
        "path": "PPT示例/ch01_1_p25_hello/HelloWorldApp.java",
        "tags": [
          "平台无关性",
          "javac",
          "JVM"
        ],
        "summary": "用同一份 HelloWorldApp.java 理解编译器、字节码和不同平台上 JVM 的分工。",
        "points": [
          "HelloWorldApp 没写 public，顶层类使用包访问权限。",
          "编译生成 HelloWorldApp.class。Java 8 启动该类时调用公开的静态 main 方法，打印一行问候。"
        ],
        "pitfall": "类本身可以不写 public；本例的 main 仍需声明为 public。",
        "relatedFiles": [],
        "kind": "runnable",
        "sourceNote": "1.1-Java概述.pdf · P25",
        "original": "class HelloWorldApp {\n    public static void main(String[] args) {\n        System.out.println(\"Hello World!\");\n    }\n}",
        "output": "Hello World!",
        "deterministic": true,
        "lineNotes": [
          {
            "from": 1,
            "to": 1,
            "text": "HelloWorldApp 没写 public，顶层类使用包访问权限。"
          },
          {
            "from": 2,
            "to": 3,
            "text": "编译生成 HelloWorldApp.class。Java 8 启动该类时调用公开的静态 main 方法，打印一行问候。"
          }
        ],
        "relatedIds": [
          "ch01-hello"
        ]
      },
      {
        "id": "ch01-hello",
        "lessonTitle": "Hello：程序入口与 Eclipse 运行",
        "lessonPages": "P31–32, P44",
        "section": "1.2 · P31-32",
        "title": "第一个 Application（Hello）",
        "path": "PPT示例/ch01_概述/Hello.java",
        "tags": [
          "class",
          "main 入口",
          "println"
        ],
        "summary": "展示最基本的 Java 应用程序结构：类定义、程序入口 main 方法以及控制台输出。",
        "points": [
          "公开类 Hello 对应文件 Hello.java。",
          "Java 8 的启动入口写作 public static void main(String[] args)，也可用 String... args，参数名可变。",
          "两次 println 分别输出一行。"
        ],
        "pitfall": "常见错误：把 String 写成 string、漏写 static 或 void、使用了中文双引号 “”。",
        "relatedFiles": [],
        "kind": "runnable",
        "modified": true,
        "sourceNote": "1.2-Java开发环境安装.pdf · P31-32",
        "original": "public class ClassName{\n    public static void main(String[ ] args)\n    {\n        // ………………………\n    }\n}\n\npublic class Hello\n{\n    public static void main(String[ ] args)                      //main\n    {\n        System.out.println(\"Hello World!\");\n        //用于在屏幕上显示内容\n    }\n}",
        "output": "Hello World!\n欢迎来到 Java 程序设计课堂！",
        "deterministic": true,
        "modNote": "在课件 Hello 的单行输出后增加一行中文问候。",
        "lineNotes": [
          {
            "from": 1,
            "to": 1,
            "text": "公开类 Hello 对应文件 Hello.java。"
          },
          {
            "from": 2,
            "to": 2,
            "text": "Java 8 的启动入口写作 public static void main(String[] args)，也可用 String... args，参数名可变。"
          },
          {
            "from": 3,
            "to": 4,
            "text": "两次 println 分别输出一行。"
          }
        ],
        "relatedIds": [
          "ch01-hello-args",
          "ch01-comments",
          "ch01-applet",
          "ch01-hello-world-app",
          "ch01-hello-eclipse"
        ]
      },
      {
        "id": "ch01-hello-eclipse",
        "partOf": "ch01-hello",
        "section": "1.2 · P44",
        "title": "Eclipse 中运行 Hello.java",
        "path": "PPT示例/ch01_2_p44_eclipse/Hello.java",
        "tags": [
          "Eclipse",
          "main 入口",
          "println"
        ],
        "summary": "复现 Eclipse 截图中 HelloJava 工程的默认包示例。",
        "points": [
          "公开类 Hello 保存在 Hello.java 中，文件没有 package 声明。",
          "入口方法中的 println 把 Hello Java! 输出到控制台；行末 // 后的说明不会打印。"
        ],
        "pitfall": "与 P32 的 Hello 同名，两个文件应在各自的目录中编译。",
        "relatedFiles": [],
        "kind": "runnable",
        "sourceNote": "1.2-Java开发环境安装.pdf · P44",
        "original": "public class Hello {\n    public static void main(String[] args){ //main\n        System.out.println(\"Hello Java!\");//用于在屏幕上显示内容\n    }\n}",
        "output": "Hello Java!",
        "deterministic": true,
        "lineNotes": [
          {
            "from": 1,
            "to": 1,
            "text": "公开类 Hello 保存在 Hello.java 中，文件没有 package 声明。"
          },
          {
            "from": 2,
            "to": 3,
            "text": "入口方法中的 println 把 Hello Java! 输出到控制台；行末 // 后的说明不会打印。"
          }
        ],
        "relatedIds": [
          "ch01-hello",
          "ch01-hello-args"
        ]
      },
      {
        "id": "ch01-hello-args",
        "section": "1.2 · P45",
        "kind": "runnable",
        "title": "命令行参数接收（HelloToXXX）",
        "path": "PPT示例/ch01_概述/HelloToXXX.java",
        "tags": [
          "main(String[] args)",
          "命令行参数",
          "args.length"
        ],
        "summary": "对应 PPT 1.2 P45：演示 main 方法的 String[] args 如何接收外部参数，并模拟传入多组参数打印问候。",
        "points": [
          "args.length == 0 时输出默认问候 \"Hello!\"，否则循环遍历 args[i] 逐个问候。",
          "Eclipse 中可在 Run Configurations -> Arguments -> Program arguments 传入空格分隔的参数。",
          "本示例额外演示了模拟传入 {\"张三\", \"Java\", \"SDU\"}，点运行即可同时看到空参与传参两种输出。"
        ],
        "pitfall": "访问 args[0] 前必须先检查 args.length > 0，否则不传参时会抛 ArrayIndexOutOfBoundsException。",
        "relatedFiles": [],
        "modified": true,
        "sourceNote": "1.2-Java开发环境安装.pdf · P45",
        "original": "public class HelloToXXX\n{\n    public static void main(String args[])\n    {\n        if(args.length==0)\n            System.out.println(\"Hello!\");\n        else\n            for(int i=0; i<args.length; i++)\n                System.out.println(\"Hello \"+args[i]);\n    }\n}",
        "output": "=== 1. 实际命令行 args 调用 ===\nHello!\n\n=== 2. 模拟传入参数 {\"张三\", \"Java\", \"SDU\"} ===\nHello 张三!\nHello Java!\nHello SDU!",
        "deterministic": false,
        "outputNote": "示例输出使用空命令行参数。",
        "modNote": "抽取 greet 方法，在真实参数之外增加一组模拟参数。",
        "lineNotes": [
          {
            "from": 4,
            "to": 6,
            "text": "Eclipse 中可在 Run Configurations -> Arguments -> Program arguments 传入空格分隔的参数。"
          },
          {
            "from": 8,
            "to": 10,
            "text": "本示例额外演示了模拟传入 {\"张三\", \"Java\", \"SDU\"}，点运行即可同时看到空参与传参两种输出。"
          },
          {
            "from": 13,
            "to": 20,
            "text": "args.length == 0 时输出默认问候 \"Hello!\"，否则循环遍历 args[i] 逐个问候。"
          }
        ],
        "relatedIds": [
          "ch01-hello",
          "ch01-comments",
          "ch01-hello-eclipse"
        ]
      },
      {
        "id": "ch01-comments",
        "section": "1.2 · P57",
        "kind": "runnable",
        "title": "Java 三种注释规范（Javadoc）",
        "path": "PPT示例/ch01_概述/CommentStylesDemo.java",
        "tags": [
          "// 单行注释",
          "/* 多行 */",
          "/** Javadoc */"
        ],
        "summary": "对应 PPT 1.2 P57：完整展示单行注释、多行注释以及可由 javadoc 生成文档的文档注释。",
        "points": [
          "// 单行注释：注释到行尾；/* ... */ 多行注释可跨行；/** ... */ 支持 @param、@return、@author 等 Javadoc 标签。",
          "注释不作为程序语句执行；javadoc 可以读取声明前的文档注释。"
        ],
        "pitfall": "多行注释 /* ... */ 不能嵌套使用，嵌套会导致提前遇到第一个 */ 引发语法报错！",
        "relatedFiles": [],
        "modified": true,
        "sourceNote": "1.2-Java开发环境安装.pdf · P57",
        "original": "// 1. 单行注释：注释从 // 开始，终止于该行行尾\n\n/* 2. 多行注释：\n * 用于多行注释，这种注释不能互相嵌套！\n */\n\n/**\n * 3. doc 注释（Java 所特有的文档注释）：\n * 主要是为了支持 JDK 中的 javadoc 工具（API 文档生成器）。\n */",
        "output": "三种注释均不参与编译执行，add(12, 30) = 42",
        "deterministic": true,
        "modNote": "将注释语法片段扩为含 add 方法、Javadoc 标签及 main 的完整示例。",
        "lineNotes": [
          {
            "from": 1,
            "to": 16,
            "text": "// 单行注释：注释到行尾；/* ... */ 多行注释可跨行；/** ... */ 支持 @param、@return、@author 等 Javadoc 标签。"
          },
          {
            "from": 19,
            "to": 25,
            "text": "注释不作为程序语句执行；javadoc 可以读取声明前的文档注释。"
          }
        ],
        "relatedIds": [
          "ch01-hello",
          "ch01-hello-args"
        ]
      },
      {
        "id": "ch01-applet",
        "section": "1.2 · P60-61",
        "kind": "runnable",
        "title": "传统 Applet 绘图演示（弹窗预览）",
        "path": "PPT示例/ch01_概述/AppletLegacyDemo.java",
        "tags": [
          "Applet",
          "paint(Graphics)",
          "GUI 弹窗"
        ],
        "summary": "使用 JDK 8 和本机图形桌面预览历史 Applet 的绘制过程。",
        "points": [
          "paint 依次设置两种颜色，在指定坐标绘制文字。",
          "main 创建 AWT 窗口，关闭窗口时调用 stop、destroy 并退出。"
        ],
        "pitfall": "本例需要桌面图形环境；无窗口环境无法预览。",
        "relatedFiles": [],
        "modified": true,
        "modNote": "由 AppletDemo 改名并调整绘制文字、坐标；增加 Frame、main 和关闭窗口处理。",
        "sourceNote": "1.2-Java开发环境安装.pdf · P60-61",
        "original": "import java.applet.*;                           //包导入语句！！！\nimport java.awt.*;\n\npublic class AppletDemo extends Applet          //必须的！\n{\n    public void paint(Graphics g)\n    {\n        g.setColor(Color.red);\n        g.drawString(\"我一边喝着咖啡，一边学Java呢\", 2, 30);\n        g.setColor(Color.blue);\n        g.drawString(\"我学得很认真\", 10, 50);\n    }\n}\n\n<Applet\n    code = AppletDemo.class\n    width = Applet宽度\n    height = Applet高度\n    ...\n\n    [<param name=参数名 value=参数值>]\n    ...\n</Applet>",
        "gui": true,
        "deterministic": false,
        "output": "已呼出 Applet 预览窗口，关闭窗口或点击顶栏「停止」可结束。",
        "outputNote": "预期窗口：红色“欢迎来到 Java Applet 绘图世界！”和蓝色“PPT 1.2 P60 经典历史示例（现代开发改用 Swing/JavaFX）”。已验证编译，窗口和控制台文字依据源码列出。",
        "lineNotes": [
          {
            "from": 14,
            "to": 18,
            "text": "paint 依次设置两种颜色，在指定坐标绘制文字。"
          },
          {
            "from": 21,
            "to": 38,
            "text": "main 创建 AWT 窗口，关闭窗口时调用 stop、destroy 并退出。"
          }
        ],
        "relatedIds": [
          "ch01-hello"
        ]
      }
    ]
  },
  {
    "id": "ch02",
    "title": "第 2 章 · Java 语法基础",
    "subtitle": "2.1 - 2.2 类型、运算符、流程控制、数组与字符串",
    "examples": [
      {
        "id": "ch02-unicode",
        "section": "2.1 · P15",
        "title": "Unicode 字符与类型强转",
        "path": "PPT示例/ch02_语法基础/UnicodeExample.java",
        "tags": [
          "char",
          "Unicode",
          "强制转换"
        ],
        "summary": "char 是一个 16 位 UTF-16 代码单元。示例中的三个字符都可以用单个 char 表示。",
        "points": [
          "char 类型用单引号包裹单个字符，如 '语'、'a'、'й'。",
          "(int) englishWord：将 char 强制转换为 int，即可看到该字符在 Unicode 编码表中的十进制序号。",
          "(char) p1：将整数序号强转回 char，即可还原对应字符（如 97 -> 'a'，35821 -> '语'）。"
        ],
        "pitfall": "课件末行的 20005 应为 35821。并非所有 Unicode 字符都能放进一个 char。",
        "relatedFiles": [],
        "kind": "runnable",
        "modified": true,
        "sourceNote": "2.1-Java语法基础.pdf · P15",
        "original": "public class Example\n{\n    public static void main (String args[ ])\n    {\n        char chineseWord='语',englishWord='a',RussianWord='й';//俄语：Русский язык\n        System.out.println(\"英语\\'a\\'字在unicode表中的顺序位置：\"+(int)englishWord);\n        System.out.println(\"俄语\\'й\\'字在unicode表中的顺序位置：\"+(int)RussianWord);\n        System.out.println(\"汉语\\\"语\\\"字在Unicode表中的顺序位置：\"+(int)chineseWord);\n        int p1=97,p2=1081,p3=35821;\n        System.out.println(\"unicode表中第97位置上的字符是：\"+(char)p1);\n        System.out.println(\"unicode表中第1081位置上的字符是：\"+(char)p2);\n        System.out.println(\"unicode表中第20005位置上的字符是：\"+(char)p3);\n    }\n}",
        "output": "英语 'a' 在 Unicode 表中的顺序位置：97\n俄语 'й' 在 Unicode 表中的顺序位置：1081\n汉语 \"语\" 在 Unicode 表中的顺序位置：35821\nUnicode 表第 97 位字符：a\nUnicode 表第 1081 位字符：й\nUnicode 表第 35821 位字符：语",
        "deterministic": true,
        "modNote": "将 Example 改名，修正原例最后一行的字符编号，统一输出说明。",
        "lineNotes": [
          {
            "from": 3,
            "to": 5,
            "text": "char 类型用单引号包裹单个字符，如 '语'、'a'、'й'。"
          },
          {
            "from": 7,
            "to": 9,
            "text": "(int) englishWord：将 char 强制转换为 int，即可看到该字符在 Unicode 编码表中的十进制序号。"
          },
          {
            "from": 11,
            "to": 14,
            "text": "(char) p1：将整数序号强转回 char，即可还原对应字符（如 97 -> 'a'，35821 -> '语'）。"
          }
        ],
        "relatedIds": [
          "ch02-const-vars"
        ]
      },
      {
        "id": "ch02-const-vars",
        "section": "2.1 · P30-33",
        "kind": "runnable",
        "title": "常量、变量初始化、强转截断与 +=",
        "path": "PPT示例/ch02_语法基础/ConstantsAndVariablesDemo.java",
        "tags": [
          "final 常量",
          "字面量后缀",
          "强转溢出",
          "+="
        ],
        "summary": "final 常量、成员变量默认值、字面量 f/L 后缀、(int)3.98 截断、(byte)128 溢出与 += 隐式强转。",
        "points": [
          "3.14f 是 float 字面量；3.14 是 double，也可以显式强转。十进制整数 3000000000 超出 int 范围，要写 L 后缀。",
          "(int)3.98 直接截断小数得 3；(byte)128 发生补码回绕变成 -128。",
          "short s = 1; s += 1; 合法（自带隐式强转），而 s = s + 1 会编译报错；1+2+\"a\" 得 \"3a\"，\"a\"+1+2 得 \"a12\"。"
        ],
        "pitfall": "成员变量有默认值（0/false/null），而方法内的局部变量使用前必须显式初始化。",
        "relatedFiles": [],
        "modified": true,
        "modNote": "合并与扩充：合并 P30-33 常量/变量片段，扩充强转截断、溢出、+= 与字符串拼接顺序",
        "sourceNote": "2.1-Java语法基础.pdf · P30-33",
        "original": "final int MAX=10;\nfinal float PI=3.14f;\n\nint i;\npublic int i;       // 注：public 等访问修饰符仅可用于成员变量\npublic int i=0;\npublic int i=1,j=2; // 好的编码习惯是一行只定义一个变量\n\nint i=0;\nboolean truth=true;\nchar c='A';\nfloat x=3.14f;",
        "output": "常量：MAX=10, PI=3.14, bigNum=3000000000\n局部变量：i=0, truth=true, c=A, x=3.14\n成员变量默认值：memberDefaultInt=0, m1=1, m2=2\n(int)3.98 = 3, (byte)128 = -128, b3 = 67, (char)65 = A\nshort s += 1 -> 2\n1 + 2 + \"a\" = 3a\n\"a\" + 1 + 2 = a12",
        "deterministic": true,
        "lineNotes": [
          {
            "from": 10,
            "to": 12,
            "text": "3.14f 是 float 字面量；3.14 是 double，也可以显式强转。十进制整数 3000000000 超出 int 范围，要写 L 后缀。"
          },
          {
            "from": 21,
            "to": 30,
            "text": "(int)3.98 直接截断小数得 3；(byte)128 发生补码回绕变成 -128。"
          },
          {
            "from": 31,
            "to": 40,
            "text": "short s = 1; s += 1; 合法（自带隐式强转），而 s = s + 1 会编译报错；1+2+\"a\" 得 \"3a\"，\"a\"+1+2 得 \"a12\"。"
          }
        ],
        "relatedIds": [
          "ch02-unicode"
        ]
      },
      {
        "id": "ch02-short-circuit",
        "section": "2.1 · P43",
        "kind": "runnable",
        "title": "非短路 & vs 短路 && 对比",
        "path": "PPT示例/ch02_语法基础/ShortCircuitLogicDemo.java",
        "tags": [
          "& 非短路",
          "&& 短路",
          "自增副作用"
        ],
        "summary": "对应 PPT 2.1 P43 经典对照：b=false 时，b & (i++)>0 仍执行右侧让 i 变 11，而 b && (i++)>0 直接短路让 i 保持 10！",
        "points": [
          "& 是非短路逻辑与，无论左侧 true 还是 false，右侧表达式必然求值。",
          "&& 是短路逻辑与，左侧为 false 时直接返回 false 并跳过右侧（常用于防空指针：if (str != null && str.length() > 0)）。"
        ],
        "pitfall": "考试常把 ++ 放在 && 或 || 的右侧考察是否发生短路！",
        "relatedFiles": [],
        "modified": true,
        "sourceNote": "2.1-Java语法基础.pdf · P43",
        "original": "boolean a = true;\nboolean b = false;\nint i = 10;\nif(b&(i++)>0)\n    System.out.print(i);   // 输出11，即&的右边有进行运算\nelse\n    System.out.print(i);\n\nboolean a = true;\nboolean b = false;\nint i = 10;\nif(b&&(i++)>0)\n    System.out.print(i);   // 输出10，即&&的右边没有运算\nelse\n    System.out.print(i);",
        "output": "非短路 &：b1=false 但右侧仍执行，最终 i1 = 11\n短路 &&：左侧 false 直接短路跳过右侧，最终 i2 = 10",
        "deterministic": true,
        "modNote": "将两段独立逻辑运算合并，分别使用 i1、i2 记录两组结果。",
        "lineNotes": [
          {
            "from": 5,
            "to": 10,
            "text": "& 是非短路逻辑与，无论左侧 true 还是 false，右侧表达式必然求值。"
          },
          {
            "from": 14,
            "to": 19,
            "text": "&& 是短路逻辑与，左侧为 false 时直接返回 false 并跳过右侧（常用于防空指针：if (str != null && str.length() > 0)）。"
          }
        ],
        "relatedIds": [
          "ch02-precedence",
          "ch02-xor"
        ]
      },
      {
        "id": "ch02-xor",
        "section": "2.1 · P44-45",
        "title": "异或运算符（^）加解密（Example2_3 & P30）",
        "path": "PPT示例/ch02_语法基础/XorCipherDemo.java",
        "tags": [
          "位运算 ^",
          "类型提升",
          "加解密"
        ],
        "summary": "整合 PPT 2.1 P44 (Example2_3, secret='8') 与 P45 JCreator 变体 (P30, secret='A')：利用按位异或连续两次还原原文。",
        "points": [
          "异或运算满足 (x ^ k) ^ k == x，因此用同一个密钥字符 secret 异或一次得到密文，再异或一次即得原文。",
          "char 参与位运算时会自动提升为 int，因此赋值回 char 必须强制转换 (char)(a1 ^ secret)。",
          "先写字符串「原文：」或「密文：」，后续的 + 会按字符串拼接；如果先算 a1 + a2，两个 char 会先提升为 int 再相加。"
        ],
        "pitfall": "如果写成 System.out.println(a1 + a2) 而不带前面的字符串，会输出两个 char 编码之和的整数。",
        "relatedFiles": [],
        "kind": "runnable",
        "modified": true,
        "modNote": "合并：将 P44 Example2_3（密钥 '8'）与 P45 P30（密钥 'A'）合并在同一文件对照",
        "sourceNote": "2.1-Java语法基础.pdf · P44-45",
        "original": "class Example2_3\n{\n    public static void main(String args[ ])\n    {\n        char a1='十',a2='点',a3='进',a4='攻';\n        //好的命名习惯是一行只定义一个变量\n        char secret='8';\n        a1=(char)(a1^secret);   a2=(char)(a2^secret);\n        a3=(char)(a3^secret);   a4=(char)(a4^secret);\n        System.out.println(\"密文:\"+a1+a2+a3+a4);\n        a1=(char)(a1^secret);   a2=(char)(a2^secret);\n        a3=(char)(a3^secret);  a4=(char)(a4^secret);\n        System.out.println(\"原文:\"+a1+a2+a3+a4);\n    }\n}\n\npublic class P30{\n    public static void main(String args[]){\n        char a1 ='十',a2 ='点',a3 ='进',a4 ='攻';\n        char secret='A';\n        a1 = (char)(a1^secret);\n        a2 = (char)(a2^secret);\n        a3 = (char)(a3^secret);\n        a4 = (char)(a4^secret);\n        System.out.println(\"密文:\"+a1+a2+a3+a4);\n        a1 = (char)(a1^secret);\n        a2 = (char)(a2^secret);\n        a3 = (char)(a3^secret);\n        a4 = (char)(a4^secret);\n        System.out.println(\"原文:\"+a1+a2+a3+a4);\n    }\n}",
        "output": "=== PPT 2.1 P44 Example2_3 (secret = '8') ===\n原文：十点进攻\n密文：卹炁迣攃\n解密还原：十点进攻\n\n=== PPT 2.1 P45 JCreator 变体 P30 (secret = 'A') ===\n原文：十点进攻\n密文：匀烸辚敺\n解密还原：十点进攻",
        "deterministic": true,
        "lineNotes": [
          {
            "from": 7,
            "to": 7,
            "text": "先写字符串「原文：」，再依次拼接四个字符；如果先算 a1 + a2，两个 char 会先提升为 int 再相加。"
          },
          {
            "from": 9,
            "to": 18,
            "text": "异或运算满足 (x ^ k) ^ k == x，因此用同一个密钥字符 secret 异或一次得到密文，再异或一次即得原文。"
          },
          {
            "from": 9,
            "to": 12,
            "text": "char 参与位运算时会自动提升为 int，因此赋值回 char 必须强制转换 (char)(a1 ^ secret)。"
          }
        ],
        "relatedIds": [
          "ch02-short-circuit",
          "ch02-precedence"
        ]
      },
      {
        "id": "ch02-precedence",
        "section": "2.1 · P48",
        "kind": "runnable",
        "title": "自增、乘除与移位表达式的求值顺序",
        "path": "PPT示例/ch02_语法基础/OperatorPrecedenceDemo.java",
        "tags": [
          "i = i++",
          "优先级",
          "移位 >>",
          "高频考题"
        ],
        "summary": "对应 PPT 2.1 P48 上下两道魔鬼考题：完整验证 i = i++ 为何仍为 5、y = (x++)+(++x)+(x*10) = 82，以及复合移位取余表达式 c = -1。",
        "points": [
          "i = 5; i = i++;：后置 ++ 先将旧值 5 压入操作数栈，再把局部变量表加为 6，最后赋值又把栈顶的 5 覆盖回 i！",
          "先用优先级确定分组，再按从左到右的顺序求各操作数的值；自增的副作用会影响后续读取。",
          "c = a++ - --b * ++a / b-- >> 2 % a-- 逐步展开得 (-2) >> 2 = -1，最终 a=6, b=2。"
        ],
        "pitfall": "负数算术右移 >> 高位补符号位 1，因此 (-2) >> 2 = -1 而不是 0！",
        "relatedFiles": [],
        "modified": true,
        "sourceNote": "2.1-Java语法基础.pdf · P48",
        "original": "public class Language {\n    public static void main(String[] args){ //main\n\n        int i = 5;\n        i = i ++;\n        System.out.println(i);\n\n        int y;\n        int x = 5;\n        y = (x++) + (++x) + (x*10);\n        System.out.println(y);\n    }\n}\n\nint a = 5;\nint b = 4;\nint c = a++ - --b * ++a / b-- >> 2 % a--;",
        "output": "1) i = 5; i = i++; 结果 i = 5\n2) y = (x++) + (++x) + (x*10) -> y = 82, 最终 x = 7\n3) c = a++ - --b * ++a / b-- >> 2 % a--\n   结果 c = -1, 最终 a = 6, b = 2",
        "deterministic": true,
        "modNote": "合并递增和移位两组表达式，将 Language 改名并增加变量最终值输出。",
        "lineNotes": [
          {
            "from": 6,
            "to": 8,
            "text": "i = 5; i = i++;：后置 ++ 先将旧值 5 压入操作数栈，再把局部变量表加为 6，最后赋值又把栈顶的 5 覆盖回 i！"
          },
          {
            "from": 12,
            "to": 14,
            "text": "先用优先级确定分组，再按从左到右的顺序求各操作数的值；自增的副作用会影响后续读取。"
          },
          {
            "from": 24,
            "to": 27,
            "text": "c = a++ - --b * ++a / b-- >> 2 % a-- 逐步展开得 (-2) >> 2 = -1，最终 a=6, b=2。"
          }
        ],
        "relatedIds": [
          "ch02-short-circuit",
          "ch02-xor"
        ]
      },
      {
        "id": "ch02-if-nesting",
        "section": "2.2 · P12-16",
        "kind": "runnable",
        "title": "嵌套 if、悬空 else 与 3/5 档字符分级",
        "path": "PPT示例/ch02_流程控制/IfNestingAndGradingDemo.java",
        "tags": [
          "悬空 else",
          "嵌套 if",
          "多分支分级"
        ],
        "summary": "对应 PPT 2.2 P12–P16：演示悬空 else 就近配对原则、P13 错题修正版以及引出 switch 的 3 档/5 档字符分级。",
        "points": [
          "else 永远与距离它最近且未配对的 if 配对，与代码缩进无关！强烈建议始终写花括号 {}。",
          "多档等值判断写成一长串 else if 较繁琐，因此自然引出 switch 语句。"
        ],
        "pitfall": "看到无花括号的嵌套 if-else 考题，务必从内往外按“就近原则”配对！",
        "relatedFiles": [],
        "modified": true,
        "modNote": "合并与扩充：合并 P12 悬空 else、P13 改正写法与 P16 3/5 档分级片段",
        "sourceNote": "2.2-Java语法基础-流程控制、数组、字符串.pdf · P12-16",
        "original": "// if(i%3==0 && i%5==0) 可以写成嵌套 if：\nif(i%3==0)\n    if(i%5==0)\n        //语句\n[else ?与谁配对?]\n\nif(i=3 || 5>=j)\nelse (i<4)\n{ m=m+3;}\n\nif(s=='A'){ /* ...优... */ }\nelse if(s=='B'){ /* ...良... */ }\nelse{ /* ...差... */ }\n\nif(s=='A'){ /* ...优... */ }\nelse if(s=='B'){ /* ...良... */ }\nelse if(s=='C'){ /* ...中... */ }\nelse if(s=='D'){ /* ...及格... */ }\nelse{ /* ...不及格... */ }",
        "output": "=== 1. 悬空 else 就近配对（1~15） ===\n  3：被 3 整除，但不能被 5 整除\n  6：被 3 整除，但不能被 5 整除\n  9：被 3 整除，但不能被 5 整除\n  12：被 3 整除，但不能被 5 整除\n  15：同时被 3 和 5 整除\n\n2) 命中 else if(i < 4)，m 更新为 13\n\n=== 3. 3 档与 5 档分级（引出 switch） ===\n  3档评价：其他\n  5档评价：70-79",
        "deterministic": true,
        "lineNotes": [
          {
            "from": 6,
            "to": 11,
            "text": "else 永远与距离它最近且未配对的 if 配对，与代码缩进无关！强烈建议始终写花括号 {}。"
          },
          {
            "from": 25,
            "to": 35,
            "text": "多档等值判断写成一长串 else if 较繁琐，因此自然引出 switch 语句。"
          }
        ],
        "relatedIds": [
          "ch02-err02-if",
          "ch02-if",
          "ch02-err03-parallel-if"
        ]
      },
      {
        "id": "ch02-err02-if",
        "section": "2.2 · P13",
        "kind": "error",
        "title": "[挑错] 分支条件与语句体（3 处）",
        "path": "PPT示例/挑错练习/err02_if_syntax_error/IfSyntaxError.java",
        "tags": [
          "编译报错",
          "if-else",
          "PPT 原题"
        ],
        "summary": "检查课堂条件表达式、分支体以及后续条件的写法。",
        "points": [
          "错误 1：把相等判断 == 误写成赋值 =。",
          "错误 2：if(...) 之后缺少语句体就直接写了 else。",
          "错误 3：else 后面不能直接跟条件表达式，必须写成 else if (i < 4)。"
        ],
        "pitfall": "先让每个分支都有语句体，再检查条件能否得到 boolean。",
        "relatedFiles": [],
        "modified": true,
        "sourceNote": "2.2-Java语法基础-流程控制、数组、字符串.pdf · P13",
        "original": "if(i=3 || 5>=j)\nelse (i<4)\n{ m=m+3;}",
        "challenge": "public class IfSyntaxError {\n    public static void main(String[] args) {\n        int i = 2, j = 6, m = 10;\n\n        if (i = 3 || 5 >= j) else (i < 4) {\n            m = m + 3;\n        }\n\n        System.out.println(\"m = \" + m);\n    }\n}\n",
        "solution": "public class IfSyntaxError {\n    public static void main(String[] args) {\n        int i = 2, j = 6, m = 10;\n\n        if (i == 3 || 5 >= j) {\n            System.out.println(\"命中第一分支\");\n        } else if (i < 4) {\n            m = m + 3;\n        }\n\n        System.out.println(\"m = \" + m);\n    }\n}\n",
        "solutionOutput": "m = 13",
        "deterministic": false,
        "output": "IfSyntaxError.java:11: 错误: 不是语句\nIfSyntaxError.java:11: 错误: 需要';'\nIfSyntaxError.java:11: 错误: 有 'if', 但是没有 'else'\nIfSyntaxError.java:21: 错误: 需要<标识符>\nIfSyntaxError.java:21: 错误: 非法的类型开始\nIfSyntaxError.java:21: 错误: 需要')'\nIfSyntaxError.java:21: 错误: 需要';'\nIfSyntaxError.java:21: 错误: 非法的类型开始\nIfSyntaxError.java:21: 错误: 需要<标识符>\nIfSyntaxError.java:21: 错误: 需要';'",
        "modNote": "保留课堂问题语句，补上类、main、初值和结果输出。",
        "lineNotes": [
          {
            "from": 11,
            "to": 11,
            "text": "错误 1：把相等判断 == 误写成赋值 =。"
          },
          {
            "from": 11,
            "to": 13,
            "text": "错误 2：if(...) 之后缺少语句体就直接写了 else。"
          },
          {
            "from": 11,
            "to": 11,
            "text": "错误 3：else 后面不能直接跟条件表达式，必须写成 else if (i < 4)。"
          }
        ],
        "relatedIds": [
          "ch02-if-nesting",
          "ch02-if",
          "ch02-err03-parallel-if"
        ],
        "conceptCount": 3,
        "hints": [
          "先把 if 的条件、语句体和后续分支用括号分开。",
          "检查相等判断、第一段语句体和 else 后的条件关键字。"
        ],
        "outputNote": "原例首次编译的诊断摘要。javac 可能先报告语法问题，修复后才会继续检查其他错误。"
      },
      {
        "id": "ch02-if",
        "lessonTitle": "并列 if 与 else if：分数分档",
        "section": "2.2 · P14-15",
        "title": "分支语句：if 与 else if 对比",
        "path": "PPT示例/ch02_流程控制/IfBranchDemo.java",
        "tags": [
          "if-else",
          "else if",
          "逻辑与 &&"
        ],
        "summary": "对照两科的独立判断与单个分数的互斥分档。",
        "points": [
          "课件分别判断 math > 60 和 english > 90；两科可以独立判断，再用 && 判断是否同时满足。",
          "分档从高到低检查；85 达到 80，命中“良”后跳过其余分支。"
        ],
        "pitfall": "这里的及格判断沿用课件的 > 60，恰好 60 时条件为假。若规则是 60 分及格，应改为 >= 60。",
        "relatedFiles": [],
        "kind": "runnable",
        "modified": true,
        "sourceNote": "2.2-Java语法基础-流程控制、数组、字符串.pdf · P14-15",
        "original": "// 课件提问：这样判断是否合理？\nif(score>=90){\n    System.out.println(\"优\");\n}\nif(score>=80){\n    System.out.println(\"良\");\n}\nif(score>=70){\n    System.out.println(\"中\");\n}\nif(score>=60){\n    System.out.println(\"及格\");}\nelse\n{\n    System.out.println(\"不及格\");}\n\npublic class Example2_4                     //if语句举例\n{\n    public static void main(String args[])\n    {\n        int math=65;\n        int english=85;\n        if(math>60)\n        {\n            System.out.println(\"数学及格了\");\n        }\n        else\n        {\n            System.out.println(\"数学不及格\");\n        }\n        if(english>90)\n        {\n            System.out.println(\"英语是优\");\n        }\n        else\n        {\n            System.out.println(\"英语不是优\");\n        }\n        if(math>60&&english>90)\n        {\n            System.out.println(\"英语是优,数学也及格了\");\n        }\n        System.out.println(\"我在学习控制语句\");\n    }\n}",
        "output": "数学及格了\n英语不是优\n我在学习控制语句\n分数 85 的等级：良",
        "deterministic": true,
        "modNote": "将 Example2_4 与分数分档思考题合并，补入互斥分支写法。",
        "lineNotes": [
          {
            "from": 4,
            "to": 20,
            "text": "课件分别判断 math > 60 和 english > 90；两科可以独立判断，再用 && 判断是否同时满足。"
          },
          {
            "from": 24,
            "to": 36,
            "text": "分档从高到低检查；85 达到 80，命中“良”后跳过其余分支。"
          }
        ],
        "relatedIds": [
          "ch02-if-nesting",
          "ch02-err02-if",
          "ch02-err03-parallel-if"
        ]
      },
      {
        "id": "ch02-err03-parallel-if",
        "partOf": "ch02-if",
        "section": "2.2 · P14",
        "kind": "trap",
        "title": "[陷阱] 一个分数该输出几个等级？",
        "path": "PPT示例/挑错练习/err03_parallel_if_bug/ParallelIfBugDemo.java",
        "tags": [
          "逻辑陷阱",
          "并列 if",
          "else if"
        ],
        "summary": "要求每个分数只输出一个等级。先用 95 分验证，再试 59、60、80 和 90 分。",
        "points": [
          "前 4 个 if 彼此独立互不排斥，score=95 同时满足 >=90、>=80、>=70、>=60。",
          "最后的 else 只和最近的一个 if(score>=60) 配对，与前面三个 if 无关。"
        ],
        "pitfall": "可以用 else if，也可以让各个独立判断的区间互不重叠。",
        "relatedFiles": [],
        "modified": true,
        "sourceNote": "2.2-Java语法基础-流程控制、数组、字符串.pdf · P14",
        "original": "// 课件提问：这样判断是否合理？\nif(score>=90){\n    System.out.println(\"优\");\n}\nif(score>=80){\n    System.out.println(\"良\");\n}\nif(score>=70){\n    System.out.println(\"中\");\n}\nif(score>=60){\n    System.out.println(\"及格\");}\nelse\n{\n    System.out.println(\"不及格\");}",
        "challenge": "public class ParallelIfBugDemo {\n    public static void main(String[] args) {\n        int score = 95;\n        if (score >= 90) System.out.println(\"优\");\n        if (score >= 80) System.out.println(\"良\");\n        if (score >= 70) System.out.println(\"中\");\n        if (score >= 60) System.out.println(\"及格\");\n        else System.out.println(\"不及格\");\n\n    }\n}\n",
        "solution": "public class ParallelIfBugDemo {\n    public static void main(String[] args) {\n        int score = 95;\n        if (score >= 90) System.out.println(\"优\");\n        else if (score >= 80) System.out.println(\"良\");\n        else if (score >= 70) System.out.println(\"中\");\n        else if (score >= 60) System.out.println(\"及格\");\n        else System.out.println(\"不及格\");\n\n    }\n}\n",
        "output": "=== ❌ 错误写法：4 个并列 if（score = 95） ===\n优\n良\n中\n及格\n\n=== ✅ 修复写法：使用互斥的 else if 阶梯 ===\n优",
        "solutionOutput": "优",
        "deterministic": true,
        "modNote": "为课堂判断片段设置 95 分并加入修正对照；练习题面只保留待改部分。",
        "lineNotes": [
          {
            "from": 7,
            "to": 10,
            "text": "前 4 个 if 彼此独立互不排斥，score=95 同时满足 >=90、>=80、>=70、>=60。"
          },
          {
            "from": 11,
            "to": 11,
            "text": "最后的 else 只和最近的一个 if(score>=60) 配对，与前面三个 if 无关。"
          }
        ],
        "relatedIds": [
          "ch02-if-nesting",
          "ch02-err02-if",
          "ch02-if"
        ],
        "conceptCount": 1,
        "hints": [
          "把 95 分代入每条判断，数一数命中了几个分支。",
          "从最高分开始判断，命中一档后不再检查较低等级。"
        ]
      },
      {
        "id": "ch02-switch",
        "section": "2.2 · P17-18",
        "title": "多路分支 switch 与漏写 break 穿透",
        "path": "PPT示例/ch02_流程控制/SwitchDemo.java",
        "tags": [
          "switch",
          "case",
          "break",
          "default"
        ],
        "summary": "对应 PPT 2.2 Example2_5：演示标准 switch 匹配、default 兜底，以及漏写 break 导致的 case 穿透现象。",
        "points": [
          "第一次调用时 x + y = 1，命中 case 1。随后依次为 2、3 和 10；课件原例 2 + 1 命中 case 3。",
          "每个 case 末尾通常需要 break；如果漏写 break，会继续“穿透”执行下一个 case 的语句！",
          "default 在所有 case 都不匹配时执行，相当于多路分支的兜底 else。"
        ],
        "pitfall": "Java 8 的 switch 支持 byte、short、int、char 及其包装类，也支持 String 和枚举。",
        "relatedFiles": [],
        "kind": "runnable",
        "modified": true,
        "modNote": "扩充：将原 Applet 改为控制台版，并扩充了漏写 break 的 case 穿透演示",
        "sourceNote": "2.2-Java语法基础-流程控制、数组、字符串.pdf · P17-18",
        "original": "switch(表达式)\n{\n    case <常量1>: <语句1>;\n        break;\n    case <常量2>: <语句2>;\n        break;\n    // .........\n    [default: <语句>;]\n}\n\nimport java.applet.*;\nimport java.awt.*;\npublic class Example2_5 extends Applet                    //switch语句\n{\n    public void paint(Graphics g)\n    {\n        int x=2;\n        int y=1;\n        switch(x+y)\n        {\n            case 1 :\n                g.setColor(Color.red);g.drawString(\"i am 1\",5,10);\n                break;\n            case 2:\n                g.setColor(Color.blue); g.drawString(\"i am 2\",5,10);\n                break;\n            case 3:\n                g.setColor(Color.green); g.drawString(\"i am 3\",5,10);\n                break;\n            default:  g.drawString(\"没有般配的\",5,10);\n        }\n    }\n}",
        "output": "x+y=1 -> 命中 case 1\nx+y=2 -> 命中 case 2\nx+y=3 -> 命中 case 3\nx+y=10 -> 未命中 1~3，进入 default\n\n--- 漏写 break 的穿透现象 (level=1) ---\n执行 case 1（无 break，继续向下穿透！）\n执行 case 2（无 break，继续向下穿透！）\n执行 case 3（遇到 break 才停止）",
        "deterministic": true,
        "lineNotes": [
          {
            "from": 4,
            "to": 13,
            "text": "第一次调用时 x + y = 1，命中 case 1。随后依次为 2、3 和 10；课件原例 2 + 1 命中 case 3。"
          },
          {
            "from": 14,
            "to": 15,
            "text": "default 在所有 case 都不匹配时执行，相当于多路分支的兜底 else。"
          },
          {
            "from": 21,
            "to": 28,
            "text": "每个 case 末尾通常需要 break；如果漏写 break，会继续“穿透”执行下一个 case 的语句！"
          }
        ],
        "relatedIds": []
      },
      {
        "id": "ch02-factorial",
        "section": "2.2 · P21",
        "title": "for 循环求 10 的阶乘",
        "path": "PPT示例/ch02_流程控制/FactorialForDemo.java",
        "tags": [
          "for 循环",
          "long",
          "累乘"
        ],
        "summary": "对应 PPT 2.2 P21（求 10 的阶乘）：演示倒序 for 循环与累乘变量的初始值设置。",
        "points": [
          "阶乘增长极快，使用 long 类型（64 位）能容纳更大结果（10! = 3628800，20! 仍在 long 范围内）。",
          "累乘变量 jiecheng 必须初始化为 1（不能是 0，否则结果永远是 0）。",
          "for (int i = 10; i >= 1; i--) 从 10 递减到 1，共执行 10 次。"
        ],
        "pitfall": "PPT P22 提醒：千万不要在 for(...) 括号后面误加分号 ;，否则循环体变成空语句！",
        "relatedFiles": [],
        "kind": "runnable",
        "modified": true,
        "sourceNote": "2.2-Java语法基础-流程控制、数组、字符串.pdf · P21",
        "original": "import java.applet.*;\nimport java.awt.*;\npublic class Example2_5  extends Applet\n{\n    public void paint(Graphics g)\n    {\n        long jiecheng=1;\n        for(int i=10;i>=1;i--)\n        {\n            jiecheng=jiecheng*i;\n        }\n        g.drawString(\"10的阶乘是\"+jiecheng,10,20);\n    }\n}",
        "output": "10 的阶乘是：3628800",
        "deterministic": true,
        "modNote": "将课件 Applet 的阶乘计算移到 main，改用控制台输出。",
        "lineNotes": [
          {
            "from": 3,
            "to": 3,
            "text": "阶乘增长极快，使用 long 类型（64 位）能容纳更大结果（10! = 3628800，20! 仍在 long 范围内）。"
          },
          {
            "from": 3,
            "to": 3,
            "text": "累乘变量 jiecheng 必须初始化为 1（不能是 0，否则结果永远是 0）。"
          },
          {
            "from": 4,
            "to": 6,
            "text": "for (int i = 10; i >= 1; i--) 从 10 递减到 1，共执行 10 次。"
          }
        ],
        "relatedIds": [
          "ch02-err04-for-semi",
          "ch02-prime"
        ]
      },
      {
        "id": "ch02-err04-for-semi",
        "section": "2.2 · P22",
        "kind": "error",
        "title": "[挑错] for 循环与偶数求和",
        "path": "PPT示例/挑错练习/err04_for_semicolon_error/ForSemicolonError.java",
        "tags": [
          "编译报错",
          "for 分号陷阱",
          "PPT 原题"
        ],
        "summary": "检查循环变量和实际循环体，再将程序改成计算 2 到 100 的偶数和。",
        "points": [
          "错误 1：循环变量 i 未声明类型。",
          "错误 2：for(...) 末尾多余的分号 ; 成了空循环体，后面的 i += 2 根本不在循环内部！"
        ],
        "pitfall": "尾部的分号本身合法。只在循环外声明 i 可能消除编译错误，却仍然没有累加。",
        "relatedFiles": [],
        "modified": true,
        "sourceNote": "2.2-Java语法基础-流程控制、数组、字符串.pdf · P22",
        "original": "for(i=2;i<=100;i++);\ni+=2;",
        "challenge": "public class ForSemicolonError {\n    public static void main(String[] args) {\n        for (i = 2; i <= 100; i++);\n            i += 2;\n\n    }\n}\n",
        "solution": "public class ForSemicolonError {\n    public static void main(String[] args) {\n        int sum = 0;\n        for (int i = 2; i <= 100; i += 2) {\n            sum += i;\n        }\n        System.out.println(\"2~100 偶数和 = \" + sum);\n\n    }\n}\n",
        "solutionOutput": "2~100 偶数和 = 2550",
        "deterministic": false,
        "output": "ForSemicolonError.java:7: 错误: 找不到符号\nForSemicolonError.java:7: 错误: 找不到符号\nForSemicolonError.java:7: 错误: 找不到符号\nForSemicolonError.java:8: 错误: 找不到符号",
        "modNote": "保留原题两行并补全类和入口；参考答案进一步改为求偶数和。",
        "lineNotes": [
          {
            "from": 7,
            "to": 7,
            "text": "错误 1：循环变量 i 未声明类型。"
          },
          {
            "from": 7,
            "to": 8,
            "text": "错误 2：for(...) 末尾多余的分号 ; 成了空循环体，后面的 i += 2 根本不在循环内部！"
          }
        ],
        "relatedIds": [
          "ch02-factorial",
          "ch02-prime"
        ],
        "conceptCount": 2,
        "hints": [
          "从右括号往后找：真正属于循环体的第一条语句是什么？",
          "声明循环变量，去掉空语句，另设累加器，每轮把偶数相加。"
        ],
        "outputNote": "原例首次编译的诊断摘要。javac 可能先报告语法问题，修复后才会继续检查其他错误。"
      },
      {
        "id": "ch02-prime",
        "section": "2.2 · P23",
        "title": "for 嵌套：奇数和与 50 以内素数",
        "path": "PPT示例/ch02_流程控制/PrimeAndSumDemo.java",
        "tags": [
          "嵌套循环",
          "continue",
          "break",
          "素数"
        ],
        "summary": "对应 PPT 2.2 Example2_6：用 continue 求 1~10 奇数和，并用双重 for 循环 + break 筛选 50 以内所有素数。",
        "points": [
          "第一段循环：当 i % 2 == 0 时执行 continue，跳过本次累加，只把奇数 1+3+5+7+9 累加得到 25。",
          "对 j ≥ 2，只需在 2 到 j/2 范围找非平凡因数；j 自身不参与试除。",
          "如果内层循环中途被 break 打断，说明找到了因数，此时 i <= j/2；若完整跑完未触发 break，则退出时 i > j/2，由此判定 j 是素数！"
        ],
        "pitfall": "PPT 原例把声明写成了 int I;（大写 I）而下面用小写 i，编译会报错；Java 严格区分大小写。",
        "relatedFiles": [],
        "kind": "runnable",
        "modified": true,
        "sourceNote": "2.2-Java语法基础-流程控制、数组、字符串.pdf · P23",
        "original": "public class Example2_6\n{\n    public static void main(String args[])\n    {\n        int sum=0;\n        int I;\n        int j;\n        for( i=1;i<=10;i++)                  //计算1+3+5+7+9。\n        {\n            if(i%2==0)\n                continue;\n            sum=sum+i;\n        }\n        System.out.println(\"sum=\"+sum);\n        for( j=2;j<=50;j++)                 //求50以内的素数\n        {\n            for( i=2;i<=j/2;i++) //i<j/2的用意？\n            {\n                if(j%i==0)\n                    break;\n            }                                    //end of the inner for\n            if(i>j/2) //i>j/2的用意？\n            {\n                System.out.println(\"\"+j+\"是素数\");\n            }\n        }                                    //end of the outer for\n    }\n}",
        "output": "1~10 奇数和 sum = 25\n2 是素数\n3 是素数\n5 是素数\n7 是素数\n11 是素数\n13 是素数\n17 是素数\n19 是素数\n23 是素数\n29 是素数\n31 是素数\n37 是素数\n41 是素数\n43 是素数\n47 是素数",
        "deterministic": true,
        "modNote": "将 Example2_6 改名，修正 int I 与小写 i 不一致的问题，调整输出。",
        "lineNotes": [
          {
            "from": 8,
            "to": 13,
            "text": "第一段循环：当 i % 2 == 0 时执行 continue，跳过本次累加，只把奇数 1+3+5+7+9 累加得到 25。"
          },
          {
            "from": 17,
            "to": 19,
            "text": "对 j ≥ 2，只需在 2 到 j/2 范围找非平凡因数；j 自身不参与试除。"
          },
          {
            "from": 20,
            "to": 25,
            "text": "如果内层循环中途被 break 打断，说明找到了因数，此时 i <= j/2；若完整跑完未触发 break，则退出时 i > j/2，由此判定 j 是素数！"
          }
        ],
        "relatedIds": [
          "ch02-factorial",
          "ch02-err04-for-semi",
          "ch02-break-continue"
        ]
      },
      {
        "id": "ch02-fib",
        "section": "2.2 · P25",
        "title": "while 循环求 Fibonacci 序列",
        "path": "PPT示例/ch02_流程控制/FibonacciWhileDemo.java",
        "tags": [
          "while",
          "final 常量",
          "Fibonacci"
        ],
        "summary": "对应 PPT 2.2 Example2_7：使用 while 循环每次前进两步，输出前 20 项斐波那契数列。",
        "points": [
          "final int MAX = 20 定义符号常量，全大写命名，运行时不可修改。",
          "每次循环同时输出相邻两项 i 和 j，然后递推更新 i = i + j、j = i + j，计数器 k 每次加 2。",
          "while 循环必须确保控制变量 k 不断更新，否则条件永远为真会造成死循环。"
        ],
        "pitfall": "每轮连续输出两项，计算项数时要把两项都算进去。",
        "relatedFiles": [],
        "kind": "runnable",
        "modified": true,
        "sourceNote": "2.2-Java语法基础-流程控制、数组、字符串.pdf · P25",
        "original": "public class Example2_7\n{\n    public static void main(String args[ ])\n    {\n        final int MAX=20;\n        int i=0;     //---F0\n        int j=1;     //----F1\n        int k=0;\n        while(k<MAX)\n        {\n            System.out.println(\" \"+i+\" \"+j);\n            i=i+j;      //---F2=F0+F1\n            j=i+j;      //---F3=F2+F1\n            k=k+2;\n        }\n        System.out.println();\n    }\n}",
        "output": "前 20 项 Fibonacci 序列（每次前进两步）：\n 0 1\n 1 2\n 3 5\n 8 13\n 21 34\n 55 89\n 144 233\n 377 610\n 987 1597\n 2584 4181",
        "deterministic": true,
        "modNote": "将 Example2_7 改名，输出前 20 项，去掉循环后额外输出的一项。",
        "lineNotes": [
          {
            "from": 3,
            "to": 3,
            "text": "final int MAX = 20 定义符号常量，全大写命名，运行时不可修改。"
          },
          {
            "from": 9,
            "to": 13,
            "text": "每次循环同时输出相邻两项 i 和 j，然后递推更新 i = i + j、j = i + j，计数器 k 每次加 2。"
          },
          {
            "from": 13,
            "to": 13,
            "text": "while 循环必须确保控制变量 k 不断更新，否则条件永远为真会造成死循环。"
          }
        ],
        "relatedIds": [
          "ch02-gcd",
          "ch02-err05-infinite-while"
        ]
      },
      {
        "id": "ch02-gcd",
        "section": "2.2 · P26",
        "title": "do-while 辗转相除法求最大公因数",
        "path": "PPT示例/ch02_流程控制/GcdDoWhileDemo.java",
        "tags": [
          "do-while",
          "欧几里得算法",
          "取余 %"
        ],
        "summary": "对应 PPT 2.2 Example2_8：演示先执行循环体、后判断条件的 do-while 结构，求 12 和 18 的最大公因数。",
        "points": [
          "辗转相除法核心：用被除数 a 对除数 b 取余得到 k，再令 a = b、b = k，重复直到余数 k == 0。",
          "当余数 k 变为 0 时，上一步的除数 b 已经被赋给了 a，因此最终结果输出 a（即最大公因数 6）。",
          "do-while 末尾的分号 while (k != 0); 不能省略，且循环体至少会执行一次。"
        ],
        "pitfall": "思考 PPT 提问：最后输出的 a 其实是最后一次整除时的“除数”（已由 a = b 移入 a 中）。",
        "relatedFiles": [],
        "kind": "runnable",
        "modified": true,
        "sourceNote": "2.2-Java语法基础-流程控制、数组、字符串.pdf · P26",
        "original": "public class Example2_8\n{\n    public static void main(String args[ ])\n    {\n        int a=12;\n        int b=18;\n        int k=0;\n        System.out.print(\"gcd(\"+a+\",\"+b+\")=\");\n        do\n        {\n            k=a%b;\n            a=b;\n            b=k;\n        }while(k!=0);    //先做运算，判断在后\n        System.out.println(a);  //a是被除数还是除数？\n    }\n}",
        "output": "gcd(12, 18) = 6",
        "deterministic": true,
        "modNote": "将 Example2_8 改名，为 12 与 18 的求解过程补上说明文字。",
        "lineNotes": [
          {
            "from": 8,
            "to": 12,
            "text": "辗转相除法核心：用被除数 a 对除数 b 取余得到 k，再令 a = b、b = k，重复直到余数 k == 0。"
          },
          {
            "from": 10,
            "to": 14,
            "text": "当余数 k 变为 0 时，上一步的除数 b 已经被赋给了 a，因此最终结果输出 a（即最大公因数 6）。"
          },
          {
            "from": 12,
            "to": 12,
            "text": "do-while 末尾的分号 while (k != 0); 不能省略，且循环体至少会执行一次。"
          }
        ],
        "relatedIds": [
          "ch02-fib",
          "ch02-err05-infinite-while"
        ]
      },
      {
        "id": "ch02-err05-infinite-while",
        "loop": true,
        "section": "2.2 · P28",
        "kind": "trap",
        "title": "[陷阱] while 累加何时结束？",
        "path": "PPT示例/挑错练习/err05_infinite_while_trap/InfiniteWhileTrap.java",
        "tags": [
          "运行时陷阱",
          "死循环",
          "停止按钮"
        ],
        "summary": "任务：求 1 到 9 的和。原程序会持续运行，观察后请点击「停止」。",
        "points": [
          "每一轮都重新判断 i < n，观察参与判断的两个变量是否发生变化。",
          "只更新 s 和 count 不会改变条件；累加后将 i 增加 1，循环就会结束。"
        ],
        "pitfall": "即使 s 溢出，也不会改变此处的循环条件。",
        "relatedFiles": [],
        "modified": true,
        "sourceNote": "2.2-Java语法基础-流程控制、数组、字符串.pdf · P28",
        "original": "int i=1,n=10,s=0;\nwhile(i<n)\n    s=s+i;",
        "challenge": "public class InfiniteWhileTrap {\n    public static void main(String[] args) {\n        int i = 1, n = 10, s = 0;\n        System.out.println(\"若循环没有结束，请点击停止。\");\n        long count = 0;\n        while (i < n) {\n            s = s + i;\n            count++;\n            if (count % 50_000_000L == 0) {\n                System.out.println(\"已循环 \" + count + \" 次\");\n            }\n        }\n        System.out.println(\"s = \" + s);\n    }\n}\n",
        "solution": "public class InfiniteWhileTrap {\n    public static void main(String[] args) {\n        int i = 1, n = 10, s = 0;\n        while (i < n) {\n            s = s + i;\n            i++;\n        }\n        System.out.println(\"s = \" + s);\n    }\n}\n",
        "output": "即将进入 PPT 2.2 P28 经典死循环（未更新 i，请点顶栏「停止」或修复代码加 i++）...",
        "solutionOutput": "s = 45",
        "deterministic": false,
        "outputNote": "只记录启动时的第一行；循环不会自然结束，请主动停止。",
        "modNote": "在原循环外补上入口，并增加计数及停止提示，方便观察不能正常退出的原因。",
        "lineNotes": [
          {
            "from": 6,
            "to": 10,
            "text": "每一轮都重新判断 i < n，观察参与判断的两个变量是否发生变化。"
          },
          {
            "from": 10,
            "to": 16,
            "text": "只更新 s 和 count 不会改变条件；累加后将 i 增加 1，循环就会结束。"
          }
        ],
        "relatedIds": [
          "ch02-fib",
          "ch02-gcd"
        ],
        "conceptCount": 1,
        "hints": [
          "跟踪循环条件中的两个变量，检查它们是否向退出条件靠近。",
          "需要累加 1 至 9。每次累加后更新 i，而不只是更新计数器。"
        ]
      },
      {
        "id": "ch02-break-continue",
        "section": "2.2 · P31",
        "title": "break 与 continue 流程对比",
        "path": "PPT示例/ch02_流程控制/BreakContinueDemo.java",
        "tags": [
          "break",
          "continue",
          "方法调用"
        ],
        "summary": "对应 PPT 2.2 P31：通过打印分隔线直观观察 continue（跳过本轮）与 break（结束整个循环）的执行轨迹。",
        "points": [
          "i == 4 时触发 continue：直接跳到下一次迭代 i++，所以控制台不会打印 4。",
          "i == 6 时触发 break：立即跳出整个 for 循环，所以 6、7、8 都不会执行，直接打印 over。",
          "对比结果：最终只输出 1、2、3、5，清晰区分两者的作用范围。"
        ],
        "pitfall": "无标号 continue 针对最近的循环；无标号 break 针对最近的循环或 switch。",
        "relatedFiles": [],
        "kind": "runnable",
        "modified": true,
        "sourceNote": "2.2-Java语法基础-流程控制、数组、字符串.pdf · P31",
        "original": "public static void breakAndContinue() {\n    System.out.println(\"start\");\n    System.out.println(\"============\");\n    for(int i=1;i<=8;i++) {\n        if(i==2)System.out.println(\"不continue，也不break\");\n        if(i==4)continue;    //continue 以下不执行\n        if(i==6)break;        //break 退出for循环\n        System.out.println(i);\n        System.out.println(\"============\");\n    }\n\n    System.out.println(\"over\");\n}",
        "output": "start\n============\n1\n============\n不 continue，也不 break\n2\n============\n3\n============\n5\n============\nover",
        "deterministic": true,
        "modNote": "补充独立入口和分隔线，保留原循环的分支条件。",
        "lineNotes": [
          {
            "from": 14,
            "to": 15,
            "text": "i == 4 时触发 continue：直接跳到下一次迭代 i++，所以控制台不会打印 4。"
          },
          {
            "from": 17,
            "to": 18,
            "text": "i == 6 时触发 break：立即跳出整个 for 循环，所以 6、7、8 都不会执行，直接打印 over。"
          },
          {
            "from": 20,
            "to": 24,
            "text": "对比结果：最终只输出 1、2、3、5，清晰区分两者的作用范围。"
          }
        ],
        "relatedIds": [
          "ch02-prime"
        ]
      },
      {
        "id": "ch02-array-init",
        "lessonTitle": "数组声明、初始化与七种写法",
        "section": "2.2 · P37-40",
        "kind": "runnable",
        "title": "数组初始化方式、中括号位置与 SCJP 合法写法",
        "path": "PPT示例/ch02_数组与字符串/ArrayInitAndDeclDemo.java",
        "tags": [
          "静态初始化",
          "匿名数组",
          "SCJP 数组"
        ],
        "summary": "对应 PPT 2.2 P37–P40：完整对比动态/静态/匿名数组初始化、Type[] a, b 与 Type a[], b 的本质差异及 SCJP 4 种合法声明。",
        "points": [
          "静态初始化 int a[] = {1,2,3} 必须在声明同时赋值；若先声明再赋值须用匿名数组 new int[]{1,2,3}。",
          "Type[] a, b 使 a 和 b 都是数组；Type a[], b 只有 a 是数组、b 是单个对象！"
        ],
        "pitfall": "仅声明数组引用不会创建数组。局部数组变量必须先赋值才能读取。",
        "relatedFiles": [],
        "modified": true,
        "modNote": "合并：合并 P37 动/静态/匿名数组、P38 中括号位置与 P39 SCJP 合法声明",
        "sourceNote": "2.2-Java语法基础-流程控制、数组、字符串.pdf · P37-40",
        "original": "// 声明一维数组变量的两种格式：\n// <类型> <数组名>[];   或   <类型>[] <数组名>;\n// 使用 new 为数组分配空间：<数组名> = new <类型>[长度];\nint[] a;\na = new int[5];\n\nint a[]={1,2,3,4,5};\n// 若声明与赋值拆开写，必须显式加 new int[]：\nint[] d;\nd = new int[]{1, 2, 3, 4, 5};\n\nstudent[] mystudent,herstudent; // 说明都是数组\n\nint iArray1[10];\nint iArray2[];\nint iArray3[]=new int[10];\nint iArray4[10]=new int[10];\nint[] iArray5=new int[10];\nint iArray6[]=new int[];\nint iArray7[]=null;",
        "output": "1) 动态初始化：[10, 0, 0, 0, 0]\n2) 静态初始化 a = [1, 2, 3, 4, 5]\n   匿名数组   d = [1, 2, 3, 4, 5]\n3) Type[] 写法两者均为数组：[张三] / [李四]\n   Type a[], b：arrOnly 为数组 [王五]，singleObj 为单个对象 赵六\n4) SCJP 合法数组：iArray2.length=2, iArray3.length=10, iArray5.length=10, iArray7=null",
        "deterministic": true,
        "lineNotes": [
          {
            "from": 13,
            "to": 20,
            "text": "静态初始化 int a[] = {1,2,3} 必须在声明同时赋值；若先声明再赋值须用匿名数组 new int[]{1,2,3}。"
          },
          {
            "from": 23,
            "to": 31,
            "text": "Type[] a, b 使 a 和 b 都是数组；Type a[], b 只有 a 是数组、b 是单个对象！"
          }
        ],
        "relatedIds": [
          "ch02-err07-scjp-array",
          "ch02-array"
        ]
      },
      {
        "id": "ch02-err07-scjp-array",
        "partOf": "ch02-array-init",
        "section": "2.2 · P39-40",
        "kind": "error",
        "title": "[挑错] SCJP 数组声明的 7 种写法",
        "path": "PPT示例/挑错练习/err07_scjp_array_quiz/ScjpArrayDeclError.java",
        "tags": [
          "编译报错",
          "SCJP 真题",
          "数组声明"
        ],
        "summary": "判断七条数组声明哪些合法，尝试修完三处错误。解析错误可能遮住后续诊断。",
        "points": [
          "非法 3 条：iArray1[10]（声明时不能写长度）、iArray4[10]=new int[10]（左侧写长度非法）、new int[]（既无长度又无初始花括号）。",
          "合法 4 条：iArray2、iArray3、iArray5、iArray7。"
        ],
        "pitfall": "牢记口诀：声明时绝不写长度，new 时要么给长度、要么给初始化大括号，二者不可兼得也不可都缺！",
        "relatedFiles": [],
        "modified": true,
        "sourceNote": "2.2-Java语法基础-流程控制、数组、字符串.pdf · P39-40",
        "original": "int iArray1[10];\nint iArray2[];\nint iArray3[]=new int[10];\nint iArray4[10]=new int[10];\nint[] iArray5=new int[10];\nint iArray6[]=new int[];\nint iArray7[]=null;",
        "challenge": "public class ScjpArrayDeclError {\n    public static void main(String[] args) {\n        int iArray1[10];\n        int iArray2[];\n        int iArray3[] = new int[10];\n        int iArray4[10] = new int[10];\n        int[] iArray5 = new int[10];\n        int iArray6[] = new int[];\n        int iArray7[] = null;\n\n        iArray2 = new int[]{1, 2};\n        System.out.println(\"全部 7 条声明均已修复：iArray2=\" + iArray2.length\n                + \", iArray3=\" + iArray3.length\n                + \", iArray5=\" + iArray5.length\n                + \", iArray7=\" + iArray7);\n    }\n}\n",
        "solution": "public class ScjpArrayDeclError {\n    public static void main(String[] args) {\n        int[] iArray1;\n        int iArray2[];\n        int iArray3[] = new int[10];\n        int[] iArray4 = new int[10];\n        int[] iArray5 = new int[10];\n        int[] iArray6 = new int[0];\n        int iArray7[] = null;\n\n        iArray2 = new int[]{1, 2};\n        System.out.println(\"全部 7 条声明均已修复：iArray2=\" + iArray2.length\n                + \", iArray3=\" + iArray3.length\n                + \", iArray5=\" + iArray5.length\n                + \", iArray7=\" + iArray7);\n    }\n}\n",
        "solutionOutput": "全部 7 条声明均已修复：iArray2=2, iArray3=10, iArray5=10, iArray7=null",
        "deterministic": false,
        "output": "ScjpArrayDeclError.java:6: 错误: 需要']'\nScjpArrayDeclError.java:6: 错误: 非法的表达式开始\nScjpArrayDeclError.java:9: 错误: 需要']'\nScjpArrayDeclError.java:9: 错误: 非法的表达式开始\nScjpArrayDeclError.java:11: 错误: 缺少数组维",
        "modNote": "在七条声明外补入 main 和长度输出，保留三条错误声明。",
        "lineNotes": [
          {
            "from": 6,
            "to": 11,
            "text": "非法 3 条：iArray1[10]（声明时不能写长度）、iArray4[10]=new int[10]（左侧写长度非法）、new int[]（既无长度又无初始花括号）。"
          },
          {
            "from": 7,
            "to": 12,
            "text": "合法 4 条：iArray2、iArray3、iArray5、iArray7。"
          }
        ],
        "relatedIds": [
          "ch02-array-init",
          "ch02-array"
        ],
        "conceptCount": 3,
        "hints": [
          "区分左侧变量声明与右侧数组创建。",
          "重点检查 iArray1、iArray4 左侧和 iArray6 右侧。"
        ],
        "outputNote": "原例首次编译的诊断摘要。javac 可能先报告语法问题，修复后才会继续检查其他错误。"
      },
      {
        "id": "ch02-array",
        "section": "2.2 · P41",
        "title": "一维数组：随机数与最大最小值",
        "path": "PPT示例/ch02_数组与字符串/ArrayMaxMinDemo.java",
        "tags": [
          "数组",
          "Math.random",
          "for-each"
        ],
        "summary": "对应 PPT 2.2 Example3_3：创建长度为 10 的整型数组，填充 0~99 随机数并扫描找出最大值与最小值。",
        "points": [
          "new int[SIZE] 创建长度为 10 的数组，合法下标是 0 至 table.length - 1。",
          "(int)(Math.random() * 100)：Math.random() 返回 [0.0, 1.0) 小数，乘 100 再强转得到 [0, 99] 随机整数。",
          "求极值时把 max 和 min 初始化为 table[0]（而非 0），再从下标 1 开始逐一比较，适配任意正负数。"
        ],
        "pitfall": "PPT 原例在第 5 行声明了 int i，第 9 行又写 for(int i=0...) 会触发变量重复定义编译错误，此处已修正。",
        "relatedFiles": [],
        "kind": "runnable",
        "modified": true,
        "sourceNote": "2.2-Java语法基础-流程控制、数组、字符串.pdf · P41",
        "original": "//求一组数中的最大和最小值\npublic class Example3_3{\n    public static void main(String[] args)\n    {\n        final int SIZE=10;                                       //常量\n        int table[ ]=new int[SIZE];\n        int i,max,min;\n        for(i=0;i<table.length;i++)\n            table[i]=(int)(Math.random()*100);                   //产生随机数\n        System.out.print(\"table: \");\n        for(int i=0;i<table.length;i++)\n            System.out.print(\" \"+table[i]);                      //输出一维数组\n        System.out.println();\n        max=table[0];\n        min=table[0];\n        for(i=1;i<table.length;i++)\n        {\n            if(table[i]>max)    max=table[i];\n            if(table[i]<min)     min=table[i];\n        }\n        System.out.println(\"Max=\"+max);\n        System.out.println(\"Min=\"+min);\n    }\n}",
        "output": "table: 62 0 86 36 62 31 0 87 93 54\nMax = 93\nMin = 0",
        "deterministic": false,
        "outputNote": "随机数组每次不同，核对本次输出中的最小值和最大值。",
        "modNote": "将 Example3_3 改名，使用增强 for 输出数组，避开原稿重复声明 i 的问题。",
        "lineNotes": [
          {
            "from": 3,
            "to": 4,
            "text": "new int[SIZE] 创建长度为 10 的数组，合法下标是 0 至 table.length - 1。"
          },
          {
            "from": 6,
            "to": 8,
            "text": "(int)(Math.random() * 100)：Math.random() 返回 [0.0, 1.0) 小数，乘 100 再强转得到 [0, 99] 随机整数。"
          },
          {
            "from": 16,
            "to": 21,
            "text": "求极值时把 max 和 min 初始化为 table[0]（而非 0），再从下标 1 开始逐一比较，适配任意正负数。"
          }
        ],
        "relatedIds": [
          "ch02-array-init",
          "ch02-err07-scjp-array",
          "ch03-array-memory",
          "ch03-run-process"
        ]
      },
      {
        "id": "ch02-string-ctor",
        "section": "2.2 · P45-46",
        "kind": "runnable",
        "title": "String 的赋值与重载构造方法",
        "path": "PPT示例/ch02_数组与字符串/StringCreateAndCtorDemo.java",
        "tags": [
          "String 构造",
          "char[]",
          "byte[]",
          "== vs equals"
        ],
        "summary": "比较字面量、构造器和引用赋值。String s3 = null 只声明并初始化引用，不会创建字符串对象。",
        "points": [
          "new String(char[], offset, count) 与 new String(byte[], offset, count) 是常用重载构造器。",
          "a=\"hello\", b=\"hello\", c=new String(\"hello\") -> a==b 为 true，a==c 为 false，a.equals(c) 为 true。"
        ],
        "pitfall": "永远不要用 == 比较两个字符串的内容是否相等！",
        "relatedFiles": [],
        "modified": true,
        "modNote": "合并：合并 P45 三种创建方式、P46 重载构造方法与 == / equals 对比",
        "sourceNote": "2.2-Java语法基础-流程控制、数组、字符串.pdf · P45-46",
        "original": "// 方式 1：字符串常量（存入字符串常量池）\nString str=\"abc\";\n\n// 方式 2：使用 new 在堆上创建新对象\nString str=new String(\"this is a string\");\n\n// 方式 3：先赋 null 再指向字符串常量\nString str=null;\nstr=\"this is a string\";\n\nchar data[] = {'a', 'b', 'c'};\nString str = new String(data);",
        "output": "1) 三种创建方式：abc | this is a string | this is a string\n2) char[] 构造：abcde，切片：bcd，byte[] 构造：Java\n3) a == b : true\n   a == c : false\n   a.equals(c) : true",
        "deterministic": true,
        "lineNotes": [
          {
            "from": 12,
            "to": 17,
            "text": "new String(char[], offset, count) 与 new String(byte[], offset, count) 是常用重载构造器。"
          },
          {
            "from": 19,
            "to": 25,
            "text": "a=\"hello\", b=\"hello\", c=new String(\"hello\") -> a==b 为 true，a==c 为 false，a.equals(c) 为 true。"
          }
        ],
        "relatedIds": [
          "ch02-string",
          "ch02-stringbuffer",
          "ch03-string-pool"
        ]
      },
      {
        "id": "ch02-string",
        "section": "2.2 · P47-49",
        "title": "String 查找（indexOf）与比较（compareTo）",
        "path": "PPT示例/ch02_数组与字符串/StringSearchCompareDemo.java",
        "tags": [
          "String",
          "indexOf",
          "compareTo",
          "equals"
        ],
        "summary": "整合 PPT 2.2 Example3_4 与 Example3_5：演示子串定位、字典序比较与常用字符串 API。",
        "points": [
          "str.indexOf(substr) 返回子串首次出现的下标（从 0 开始），找不到返回 -1。",
          "str1.compareTo(str2) 按字符 Unicode 编码逐位比较字典序：小于返回负数，相等返回 0，大于返回正数。",
          "PPT 原例用命令行 args 传参，这里贴心加入了默认演示参数，直接点击运行就能看到结果！"
        ],
        "pitfall": "PPT P49 原代码有 Int/If/Elseif 首字母大写笔误，Java 关键字必须全小写（int / if / else if）。",
        "relatedFiles": [],
        "kind": "runnable",
        "modified": true,
        "modNote": "合并两个字符串示例，修正关键字大小写，增加无参默认值和额外 API 演示。",
        "sourceNote": "2.2-Java语法基础-流程控制、数组、字符串.pdf · P47-49",
        "original": "public class Example3_4\n{\n    public Example3_4( )\n    {\n        super();\n    }\n    public int doSearch(String str,String substr)\n    {\n        return str.indexOf(substr);\n    }\n    public static void main(String[] args)\n    {\n        if(args.length!=2)\n        {\n            System.out.println(\"Usage:java IndexOfExample<string><SubString>\");\n            System.exit(0);\n        }\n        Example3_4 example=new Example3_4();\n        String str=args[0];\n        String substr=args[1];\n        System.out.println(\"searching string:\"+str+\"for:\"+substr);\n        int index=example.doSearch(str,substr);\n        if(index!=-1)\n        {\n            System.out.println(\"Found the substring position\"+index);\n        }\n        else\n        {\n            System.out.println(\"Did not find the substring\");\n        }\n    }\n}\n\npublic class Example3_5{\n    public Example3_5()\n    {\n        super();\n    }\n    public int compareStrings(String str1,String str2)\n    {\n        return str1.compareTo(str2);\n    }\n    public static void main(String[] args)\n    {\n        if(args.length!=2)\n        {\n            System.out.println(\"WrongArgs\");\n            System.exit(0);\n        }\n        Example3_5 example=new Example3_5();\n        String str1=args[0];\n        String str2=args[1];\n        System.out.println(\"compare string:'\"+str1+\"' with:'\"+str2+\"'\");\n        Int result=example.compareStrings(str1,str2);\n        If(result<0)\n        {\n            System.out.println(\"String 1 is less than string 2\");\n        }\n        Elseif(result>0)\n        {\n            System.out.println(\"String1 is greater than String 2\");\n        }\n        Else\n        {\n            System.out.println(\"String 1 and String 2 are equal\");\n        }\n    }\n}",
        "output": "在 \"an apple a day\" 中查找 \"day\"：\n找到子串，起始下标位置 = 11\n--------------------------------\n比较 \"All good things\" 与 \"All good people\"：\nString 1 大于 String 2",
        "deterministic": false,
        "outputNote": "示例输出使用空命令行参数。",
        "lineNotes": [
          {
            "from": 2,
            "to": 3,
            "text": "str.indexOf(substr) 返回子串首次出现的下标（从 0 开始），找不到返回 -1。"
          },
          {
            "from": 6,
            "to": 7,
            "text": "str1.compareTo(str2) 按字符 Unicode 编码逐位比较字典序：小于返回负数，相等返回 0，大于返回正数。"
          },
          {
            "from": 14,
            "to": 15,
            "text": "PPT 原例用命令行 args 传参，这里贴心加入了默认演示参数，直接点击运行就能看到结果！"
          }
        ],
        "relatedIds": [
          "ch02-string-ctor",
          "ch02-stringbuffer"
        ]
      },
      {
        "id": "ch02-stringbuffer",
        "section": "2.2 · P50-52",
        "title": "StringBuffer 可变字符串操作",
        "path": "PPT示例/ch02_数组与字符串/StringBufferDemo.java",
        "tags": [
          "StringBuffer",
          "append",
          "不可变性"
        ],
        "summary": "观察 StringBuffer 的内容、长度和容量如何随操作变化。",
        "points": [
          "append 返回当前缓冲区，可以连续追加。",
          "getChars(7, 11, slice, 0) 复制区间 [7, 11)，得到 Java 四个字符。",
          "ensureCapacity 预留容量；setLength(6) 在本例截短内容，再由 reverse 反转。"
        ],
        "pitfall": "StringBuffer 的同步方法并不保证多步操作整体原子。单线程常用 StringBuilder，二者常用接口相近。",
        "relatedFiles": [],
        "kind": "runnable",
        "modified": true,
        "modNote": "合并与扩充：合并 P51-52 三种构造器与四大操作，补充 reverse() 演示",
        "sourceNote": "2.2-Java语法基础-流程控制、数组、字符串.pdf · P50-52",
        "original": "// (1) 在 StringBuffer 后附加内容\nStringBuffer buf=new StringBuffer();\nbuf.append(\"this is\");\nbuf.append(\"another way\");\nbuf.append(5);\n// 或者链式写法：\nbuf.append(\"this is \").append(\"Stringbuffer Object\");\n\n// (2) 转换一个 StringBuffer 对象为字符串\nStringBuffer buf2=new StringBuffer();\nbuf2.append(\"this is\");\nbuf2.append(\"another way\");\nString strResult = buf2.toString(); // 原课件在方法体内写作 return buf.toString();\n\n// (3) 提取字符串（charAt()、getChars()、substring()；注：原课件标题误写为 subString()）\nStringBuffer buf3=new StringBuffer(\"String Buffer\");\nchar ch=buf3.charAt(5); // 'g'\n// 或者：\nStringBuffer buf4=new StringBuffer(\"String Buffer\");\nchar chArr[]=new char[20];\nbuf4.getChars(7,10,chArr,0); // 将下标 [7, 10) 的 \"Buf\" 拷贝到 chArr[0..2]\n\n// (4) 使用 set 系列的方法对 StringBuffer 对象进行操作\nbuf3.setLength(6);         // 注：原课件简写为 buf.setLength()，实际必须传入 int 新长度参数\nbuf3.ensureCapacity(512);\nbuf3.setCharAt(0,'s');     // 原课件示意为 buf.setCharAt(index, char)",
        "output": "默认容量=16, 指定容量=32\n1) append 后内容：Hello, Java! 2026（length=17, capacity=21）\n2) charAt(0) = H\n   setCharAt(0,'h') 后：hello, Java! 2026；getChars(7,11) = Java\n3) ensureCapacity(512) 后 capacity = 512\n   setLength(6) 截断后内容：\"hello,\"（length=6）\n4) reverse() 反转后：,olleh",
        "deterministic": true,
        "lineNotes": [
          {
            "from": 11,
            "to": 12,
            "text": "append 返回当前缓冲区，可以连续追加。"
          },
          {
            "from": 15,
            "to": 19,
            "text": "getChars(7, 11, slice, 0) 复制区间 [7, 11)，得到 Java 四个字符。"
          },
          {
            "from": 22,
            "to": 29,
            "text": "ensureCapacity 预留容量；setLength(6) 在本例截短内容，再由 reverse 反转。"
          }
        ],
        "relatedIds": [
          "ch02-string-ctor",
          "ch02-string"
        ]
      },
      {
        "id": "ch02-passbyvalue",
        "section": "2.2 · P53",
        "title": "值传递：整型与字符串形参重新赋值",
        "path": "PPT示例/ch02_数组与字符串/PassByValueDemo.java",
        "tags": [
          "参数传递",
          "值传递",
          "栈帧"
        ],
        "summary": "对应 PPT 2.2 P53 TempTest：验证基本数据类型传入方法时传递的是“数值拷贝”，方法内修改不会影响外部变量。",
        "points": [
          "调用 t.test1(a) 时，JVM 把 main 中变量 a 的值 3 复制一份传给 test1 的形参 a。",
          "test1 内部把形参改成 5，只改变了 test1 自己栈帧里的副本，main 中的局部变量 a 依然是 3。",
          "testString 将形参改为另一个字符串，调用方的 text 仍为 original。"
        ],
        "pitfall": "Java 始终按值传递。对于引用类型，复制的是引用值，方法内重新赋值不改变调用方的变量。",
        "relatedFiles": [],
        "kind": "runnable",
        "modified": true,
        "modNote": "扩充：在原 PPT TempTest 基础上扩充了 String 不可变传参对比",
        "sourceNote": "2.2-Java语法基础-流程控制、数组、字符串.pdf · P53",
        "original": "public class TempTest {\n    private void test1(int a) {\n        a = 5;\n        System.out.println(\"test1方法中的a=\" + a); // 输出：5\n    }\n\n    public static void main(String[] args) {\n        TempTest t = new TempTest();\n        int a = 3;\n        t.test1(a);\n        System.out.println(\"main方法中的a=\" + a);  // 输出：3（未被改变！）\n    }\n}",
        "output": "test1 方法中的 a = 5\nmain 方法中的 a = 3\ntestString 方法中的 s = modified\nmain 方法中的 text 仍为 = original",
        "deterministic": true,
        "lineNotes": [
          {
            "from": 2,
            "to": 4,
            "text": "test1 内部把形参改成 5，只改变了 test1 自己栈帧里的副本，main 中的局部变量 a 依然是 3。"
          },
          {
            "from": 9,
            "to": 11,
            "text": "testString 将形参改为另一个字符串，调用方的 text 仍为 original。"
          },
          {
            "from": 15,
            "to": 17,
            "text": "调用 t.test1(a) 时，JVM 把 main 中变量 a 的值 3 复制一份传给 test1 的形参 a。"
          }
        ],
        "relatedIds": [
          "ch03-run-process",
          "ch03-ref-pass",
          "ch03-ref-address-trace",
          "ch03-data-type-primitive"
        ]
      }
    ]
  },
  {
    "id": "ch03",
    "title": "第 3 章 · 面向对象与包",
    "subtitle": "3.1 - 3.4 类、构造器、继承多态、内存与包",
    "examples": [
      {
        "id": "ch03-human-default",
        "section": "3.1 · P15-25",
        "kind": "runnable",
        "title": "默认成员变量值与伪构造器 void 陷阱",
        "path": "PPT示例/ch03_类与对象/HumanDefaultFieldsDemo.java",
        "tags": [
          "默认无参构造",
          "默认值",
          "伪构造器陷阱"
        ],
        "summary": "演示仅声明 4 个字段的 BareHuman 的 JVM 默认值，以及给构造器错加 void 变成普通方法的陷阱。",
        "points": [
          "未手写任何构造器时，编译器赠送默认无参构造器，字段自动初始化为 null / 0。",
          "public void BareHuman() 虽然能编译通过，但它不再是构造器，new 时不会自动触发！"
        ],
        "pitfall": "构造器不能写任何返回类型，连 void 都不能写！",
        "relatedFiles": [],
        "modified": true,
        "modNote": "以 Human 的字段为基础改写为 BareHuman，在默认值演示中加入同名普通方法。",
        "sourceNote": "3.1、类与对象.pdf · P15-25",
        "original": "// 1. Java 对 Human 类的描述（只包含成员属性）\n// 注：原 PPT 写作 [public] class Human 表示 public 可选，单独放 Human.java 时可加 public\npublic class Human {\n    String name;\n    String gender;\n    int height;\n    int weight;\n}",
        "output": "默认成员变量值：name=null, gender=null, height=0, weight=0\n注意：public void BareHuman() 是普通方法，new 时不会自动执行！",
        "deterministic": true,
        "lineNotes": [
          {
            "from": 5,
            "to": 8,
            "text": "未手写任何构造器时，编译器赠送默认无参构造器，字段自动初始化为 null / 0。"
          },
          {
            "from": 11,
            "to": 13,
            "text": "public void BareHuman() 虽然能编译通过，但它不再是构造器，new 时不会自动触发！"
          }
        ],
        "relatedIds": [
          "ch03-human",
          "ch03-singleton"
        ]
      },
      {
        "id": "ch03-car",
        "section": "3.1 · P23-39",
        "title": "类与对象：Car 属性与行为",
        "path": "PPT示例/ch03_类与对象/CarDemo.java",
        "tags": [
          "类声明",
          "new 实例化",
          "成员访问"
        ],
        "summary": "用 Car 的实例字段保存状态，通过 accelerate 和 switchLanes 表示行为。",
        "points": [
          "类是模板（设计图），new Car() 才真正在堆内存里造出一辆具体的车对象，并用引用变量 car 指向它。",
          "通过 <对象引用>.<成员>（如 car.destination、car.accelerate()）访问对象的属性和方法。",
          "未显式赋值的成员变量会自动获得默认值（如 int 默认 0，String 默认 null）。"
        ],
        "pitfall": "注意区别：成员变量有默认值，但方法里的局部变量必须先赋值才能使用！",
        "relatedFiles": [],
        "kind": "runnable",
        "modified": true,
        "sourceNote": "3.1、类与对象.pdf · P23-39",
        "original": "// 2. Java 对 Car 类的描述（只包含成员属性，与下方完整 Car 类分别独立演示）\npublic class Car {\n    String destination;      // 目的地\n    int currentSpeed;        // 当前速度\n    int cruisingSpeed;       // 巡航速度\n    int remainingBattery;    // 剩余电量\n}\n\n// 完整的 Car 类的 Java 语言描述（原 PPT 示例，省略号以注释保留以保证可编译）\npublic class Car {\n    String destination;      // 目的地\n    int currentSpeed;        // 当前速度\n    int cruisingSpeed;       // 巡航速度\n    int remainingBattery;    // 剩余电量\n\n    public void accelerate(/* …… */) {\n        // ……\n        System.out.println(\"已加速至\" + cruisingSpeed + \"公里/小时的巡航速度\");\n    }\n\n    public void switchLanes(/* …… */) {\n        // ……\n        System.out.println(\"车道变更结束\");\n    }\n}\n\npublic class CarTest {\n    public static void main(String[] args) {\n        Car car = new Car();\n        car.destination = \"天安门\";\n        int speed = car.currentSpeed;     // 初始为默认值 0\n        car.cruisingSpeed = speed + 10;   // 10\n        car.accelerate();                 // 输出：已加速至10公里/小时的巡航速度\n        car.switchLanes();                // 输出：车道变更结束\n    }\n}",
        "output": "目的地：天安门，已加速至 60 公里/小时的巡航速度\n车道变更结束",
        "deterministic": true,
        "modNote": "合并 Car 和测试类，补全方法体，将课件的加 10 调整为加 60。",
        "lineNotes": [
          {
            "from": 19,
            "to": 19,
            "text": "类是模板（设计图），new Car() 才真正在堆内存里造出一辆具体的车对象，并用引用变量 car 指向它。"
          },
          {
            "from": 20,
            "to": 25,
            "text": "通过 <对象引用>.<成员>（如 car.destination、car.accelerate()）访问对象的属性和方法。"
          },
          {
            "from": 22,
            "to": 22,
            "text": "未显式赋值的成员变量会自动获得默认值（如 int 默认 0，String 默认 null）。"
          }
        ],
        "relatedIds": [
          "ch03-encapsulation",
          "ch03-err08-private-class"
        ]
      },
      {
        "id": "ch03-err08-private-class",
        "section": "3.1 · P28",
        "kind": "error",
        "title": "[挑错] 顶层类的访问权限",
        "path": "PPT示例/挑错练习/err08_private_top_class/PrivateTopClassError.java",
        "tags": [
          "编译报错",
          "访问权限",
          "顶层类"
        ],
        "summary": "检查顶层类可以使用的访问修饰符，再试着启动 main。",
        "points": [
          "顶层类（外部类）只允许 public 或包访问权限（不写修饰符）。",
          "private 和 protected 只能用来修饰类的成员或内部类！"
        ],
        "pitfall": "把 private 改为 public 或删除 private 即可通过编译。",
        "relatedFiles": [],
        "modified": true,
        "sourceNote": "3.1、类与对象.pdf · P28",
        "original": "// 编译报错示例！Modifier 'private' not allowed here\nprivate class Test {\n    int nameid;\n    public void setNameId(int newid) {\n        nameid = newid;\n    }\n}",
        "challenge": "private class PrivateTopClassError {\n    public static void main(String[] args) {\n        System.out.println(\"Hello, Java!\");\n    }\n}\n",
        "solution": "public class PrivateTopClassError {\n    public static void main(String[] args) {\n        System.out.println(\"Hello, Java!\");\n    }\n}\n",
        "solutionOutput": "Hello, Java!",
        "deterministic": false,
        "output": "PrivateTopClassError.java:4: 错误: 此处不允许使用修饰符private",
        "modNote": "保留顶层类的 private 问题，将 Test 改名并补上 main。",
        "lineNotes": [
          {
            "from": 4,
            "to": 4,
            "text": "顶层类（外部类）只允许 public 或包访问权限（不写修饰符）。"
          },
          {
            "from": 4,
            "to": 4,
            "text": "private 和 protected 只能用来修饰类的成员或内部类！"
          }
        ],
        "relatedIds": [
          "ch03-car",
          "ch03-encapsulation"
        ],
        "conceptCount": 1,
        "hints": [
          "这个类定义在另一个类的内部吗？",
          "顶层类可以是 public 或省略访问修饰符。"
        ],
        "outputNote": "原例首次编译的诊断摘要。javac 可能先报告语法问题，修复后才会继续检查其他错误。"
      },
      {
        "id": "ch03-human",
        "section": "3.1 · P44-45",
        "title": "构造器与 this 初始化（HumanNew）",
        "path": "PPT示例/ch03_类与对象/HumanConstructorDemo.java",
        "tags": [
          "构造方法",
          "this",
          "对象初始化"
        ],
        "summary": "对应 PPT 3.1 P44-45：通过带参数构造方法在 new 对象时一步完成属性初始化。",
        "points": [
          "构造方法名必须与类名完全相同，且不能写返回值类型（连 void 都不能写）。",
          "当形参名（name）与成员变量名（name）重名时，用 this.name 明确指向当前对象的成员变量。",
          "一旦手动写了带参构造方法，编译器就不再自动赠送无参构造方法；如需无参构造必须显式补写。"
        ],
        "pitfall": "给构造方法误加上 void 会让它变成普通方法，导致 new HumanNew(...) 报错。",
        "relatedFiles": [],
        "kind": "runnable",
        "modified": true,
        "sourceNote": "3.1、类与对象.pdf · P44-45",
        "original": "public class HumanNew {\n    public String name;\n    public int height;\n    public int weight;\n    public String gender;\n\n    // 带参构造方法\n    public HumanNew(String name, String gender, int height, int weight) {\n        this.name = name;\n        this.gender = gender;\n        this.height = height;\n        this.weight = weight;\n    }\n\n    public String getInfo() {\n        String info = \"姓名:\" + name + \" 性别:\" + gender\n                    + \" 身高:\" + height + \" 体重:\" + weight;\n        return info;\n    }\n\n    public static void main(String[] args) {\n        HumanNew ym = new HumanNew(\"张三\", \"男\", 226, 125);\n        System.out.println(ym.getInfo());\n\n        HumanNew pcj = new HumanNew(\"李四\", \"女\", 160, 60);\n        System.out.println(pcj.getInfo());\n    }\n}",
        "output": "姓名：张三  性别：男  身高：226cm  体重：125kg\n姓名：李四  性别：女  身高：160cm  体重：60kg",
        "deterministic": true,
        "modNote": "将 HumanNew 和测试代码放入同一文件，补全信息输出。",
        "lineNotes": [
          {
            "from": 7,
            "to": 7,
            "text": "构造方法名必须与类名完全相同，且不能写返回值类型（连 void 都不能写）。"
          },
          {
            "from": 8,
            "to": 11,
            "text": "当形参名（name）与成员变量名（name）重名时，用 this.name 明确指向当前对象的成员变量。"
          },
          {
            "from": 21,
            "to": 25,
            "text": "一旦手动写了带参构造方法，编译器就不再自动赠送无参构造方法；如需无参构造必须显式补写。"
          }
        ],
        "relatedIds": [
          "ch03-human-default",
          "ch03-singleton"
        ]
      },
      {
        "id": "ch03-singleton",
        "section": "3.1 · P48",
        "title": "私有构造器与单例模式（Singleton）",
        "path": "PPT示例/ch03_类与对象/SingletonDemo.java",
        "tags": [
          "private 构造器",
          "static",
          "设计模式"
        ],
        "summary": "用私有构造器和静态入口演示单线程下延迟创建并复用对象。",
        "points": [
          "private Singleton() 禁止类外部直接 new Singleton()，只允许类内部自己创建。",
          "static 方法 getInstance() 首次调用时创建唯一对象，后续调用直接返回同一个引用。",
          "运行输出 s1 == s2 为 true，证明两次拿到的确实是堆内存里的同一个对象！"
        ],
        "pitfall": "本例未同步；多个线程同时首次调用时可能创建多个实例。",
        "relatedFiles": [],
        "kind": "runnable",
        "modified": true,
        "sourceNote": "3.1、类与对象.pdf · P48",
        "original": "public class Singleton {\n    // 1. 持有本类的唯一静态实例\n    private static Singleton uniqueInstance;\n\n    // 2. 构造方法私有化，防止外部通过 new 创建多个实例\n    private Singleton() {\n    }\n\n    // 3. 提供全局访问点（懒汉式单例）\n    public static Singleton getInstance() {\n        if (uniqueInstance == null) {\n            uniqueInstance = new Singleton();\n        }\n        return uniqueInstance;\n    }\n}",
        "output": "Singleton 唯一实例已创建！\ns1 == s2 ? true",
        "deterministic": true,
        "modNote": "依据 P48 的 Singleton 类补测试入口，两次调用 getInstance()，用 == 比较返回的引用。",
        "lineNotes": [
          {
            "from": 4,
            "to": 6,
            "text": "private Singleton() 禁止类外部直接 new Singleton()，只允许类内部自己创建。"
          },
          {
            "from": 8,
            "to": 12,
            "text": "static 方法 getInstance() 首次调用时创建唯一对象，后续调用直接返回同一个引用。"
          },
          {
            "from": 18,
            "to": 20,
            "text": "运行输出 s1 == s2 为 true，证明两次拿到的确实是堆内存里的同一个对象！"
          }
        ],
        "relatedIds": [
          "ch03-human-default",
          "ch03-human"
        ]
      },
      {
        "id": "ch03-encapsulation",
        "section": "3.2 · P9",
        "title": "封装：private 属性与 setter 校验",
        "path": "PPT示例/ch03_类的特性/EncapsulationStudentDemo.java",
        "tags": [
          "封装",
          "private",
          "getter/setter"
        ],
        "summary": "对应 PPT 3.2 P9：将成员变量隐藏为 private，通过 public setter 方法拦截非法赋值（如负数学号）。",
        "points": [
          "属性用 private 隐藏，防止外部代码把学号随便改成 -100 等非法数据。",
          "setID(long aID) 加入 if (aID >= 0) 合法性检查并返回 boolean 告知调用方是否修改成功。",
          "这是面向对象“封装”的核心价值：对外暴露受控接口，保护内部状态一致。"
        ],
        "pitfall": "将字段设为 private 只能限制直接访问，公开的 setter 仍需要校验输入。",
        "relatedFiles": [],
        "kind": "runnable",
        "modified": true,
        "sourceNote": "3.2、类的特性.pdf · P9",
        "original": "class Student {\n    private long id;        // 变量一般都声明为私有\n    private char gender;    // 以防止其他对象任意更改\n    private int classID;\n\n    public long getID()     // 方法一般是对外提供服务的\n    { return id; }          // 所以声明为公共的\n\n    public boolean setID(long aID) {\n        if (aID >= 0) {\n            id = aID;\n            return true;\n        } else {\n            return false;\n        }\n    }\n\n    // 其他的属性的 getter 和 setter 方法，对外可以提供读写操作\n    public String getInfo() {\n\n    }\n}",
        "output": "设置负数 -5 是否成功：false\n设置正常学号 2024001 是否成功：true\n学号：2024001，性别：男，班级：1",
        "deterministic": true,
        "modNote": "将学生类改名，补全信息拼接和主程序，用负数、正数学号验证赋值结果。",
        "lineNotes": [
          {
            "from": 2,
            "to": 4,
            "text": "属性用 private 隐藏，防止外部代码把学号随便改成 -100 等非法数据。"
          },
          {
            "from": 10,
            "to": 15,
            "text": "setID(long aID) 加入 if (aID >= 0) 合法性检查并返回 boolean 告知调用方是否修改成功。"
          },
          {
            "from": 32,
            "to": 38,
            "text": "这是面向对象“封装”的核心价值：对外暴露受控接口，保护内部状态一致。"
          }
        ],
        "relatedIds": [
          "ch03-car",
          "ch03-err08-private-class"
        ]
      },
      {
        "id": "ch03-err10-static-local",
        "section": "3.2 · P12",
        "kind": "error",
        "title": "[挑错] static 与实例字段的访问",
        "path": "PPT示例/挑错练习/err10_static_local_var/TestStaticError.java",
        "tags": [
          "编译报错",
          "TestStatic",
          "static 限制"
        ],
        "summary": "检查方法内部变量的声明，以及从静态入口读取实例字段的方式。",
        "points": [
          "方法内的局部变量不能加 static。",
          "静态方法没有隐含的 this；可先创建对象，再通过对象读取 instanceName。"
        ],
        "pitfall": "若要保留共享状态，应把 static 字段声明在类体中。",
        "relatedFiles": [],
        "modified": true,
        "modNote": "从 TestStatic 示例保留局部 static 问题，并在 main 中增加直接访问实例字段的问题。",
        "sourceNote": "3.2、类的特性.pdf · P12",
        "original": "// 编译报错示例！Illegal modifier for parameter myinner\npublic class TestStatic {\n    public static int myint = 123;\n    public void testmystatic() {\n        static int myinner = 125; // 编译报错：static 不能修饰方法的局部变量\n        System.out.println(myinner);\n    }\n}",
        "challenge": "public class TestStaticError {\n    String instanceName = \"我是实例变量\";\n\n    public void show() {\n        static int myinner = 125;\n        System.out.println(myinner);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(instanceName);\n    }\n}\n",
        "solution": "public class TestStaticError {\n    String instanceName = \"我是实例变量\";\n\n    public void show() {\n        int myinner = 125;\n        System.out.println(myinner);\n    }\n\n    public static void main(String[] args) {\n        TestStaticError obj = new TestStaticError();\n        obj.show();\n        System.out.println(obj.instanceName);\n    }\n}\n",
        "solutionOutput": "125\n我是实例变量",
        "deterministic": false,
        "output": "TestStaticError.java:8: 错误: 非法的表达式开始",
        "lineNotes": [
          {
            "from": 8,
            "to": 8,
            "text": "方法内的局部变量不能加 static。"
          },
          {
            "from": 14,
            "to": 14,
            "text": "静态方法没有隐含的 this；可先创建对象，再通过对象读取 instanceName。"
          }
        ],
        "relatedIds": [
          "ch03-static-member",
          "ch03-class-init-trigger",
          "ch03-static-block"
        ],
        "conceptCount": 2,
        "hints": [
          "区分局部变量和类字段，再看 main 中是否有实例。",
          "方法局部变量去掉 static，main 中通过实例访问 instanceName。"
        ],
        "outputNote": "原例首次编译的诊断摘要。javac 可能先报告语法问题，修复后才会继续检查其他错误。"
      },
      {
        "id": "ch03-static-member",
        "section": "3.2 · P15",
        "kind": "runnable",
        "title": "静态成员与实例成员（StaticMember）",
        "path": "PPT示例/ch03_类的特性/StaticMemberDemo.java",
        "tags": [
          "static 变量",
          "static 方法",
          "多对象共享"
        ],
        "summary": "对照每个实例独立的 name、age 与类共享的 country。",
        "points": [
          "无需 new 对象即可通过 StaticMember.staticFunction() 和 StaticMember.country 直接访问静态成员。",
          "两个实例访问同一个静态字段。经 a.country 修改后，b 也会读到新值。",
          "静态方法属于类而非某个对象，方法内不能使用 this，也不能直接访问非静态字段 name/age。"
        ],
        "pitfall": "虽然语法允许 a.country 访问静态变量，但规范写法应始终用类名 StaticMember.country，避免误导读者！",
        "relatedFiles": [],
        "modified": true,
        "sourceNote": "3.2、类的特性.pdf · P15",
        "original": "package cn.sdu.java.classObject;\n\nclass StaticMember {\n    String name;\n    int age;                  // 成员属性（另一种叫法：实例变量）\n    static String country;    // 静态成员属性（另一种叫法：类变量）\n    // static String country = \"中国\"; // 【示例3】\n\n    static void staticFunction() {\n        // 静态方法里面访问静态成员属性时，不能使用 this 关键字，不能访问非静态成员属性\n        System.out.println(country);\n    }\n\n    public static void main(String[] args) {\n        StaticMember A = new StaticMember();\n        A.country = \"中国\";                     // 【示例1】\n        // StaticMember.country = \"中国\";        // 【示例2】\n        StaticMember B = new StaticMember();\n        System.out.println(A.country);          // 对象 A 定义了 country 成员属性的值，可以输出，这是常规的方式\n        System.out.println(StaticMember.country); // 类名.static成员，也可以输出\n\n        B.staticFunction();                     // 调用静态方法\n    }\n}\n// 输出结果：\n// 中国\n// 中国\n// 中国",
        "output": "[staticFunction] 当前共享国籍 country = 中国\n姓名=张三, 年龄=20, 国籍=中国\n姓名=李四, 年龄=21, 国籍=中国\n\n修改 a.country = \"China\" 后，对象 b 同步受影响：\n姓名=张三, 年龄=20, 国籍=China\n姓名=李四, 年龄=21, 国籍=China\n[staticFunction] 当前共享国籍 country = 中华人民共和国\n姓名=李四, 年龄=21, 国籍=中华人民共和国",
        "deterministic": true,
        "modNote": "去掉原包名，为 StaticMember 增加构造器和实例字段输出，比较三种共享字段访问写法。",
        "lineNotes": [
          {
            "from": 19,
            "to": 21,
            "text": "静态方法属于类而非某个对象，方法内不能使用 this，也不能直接访问非静态字段 name/age。"
          },
          {
            "from": 26,
            "to": 27,
            "text": "无需 new 对象即可通过 StaticMember.staticFunction() 和 StaticMember.country 直接访问静态成员。"
          },
          {
            "from": 34,
            "to": 38,
            "text": "两个实例访问同一个静态字段。经 a.country 修改后，b 也会读到新值。"
          }
        ],
        "relatedIds": [
          "ch03-err10-static-local",
          "ch03-class-init-trigger",
          "ch03-static-block"
        ]
      },
      {
        "id": "ch03-static-block",
        "section": "3.2 · P17",
        "title": "static 静态代码块执行顺序",
        "path": "PPT示例/ch03_类的特性/StaticBlockDemo.java",
        "tags": [
          "static 代码块",
          "类初始化",
          "执行顺序"
        ],
        "summary": "对应 PPT 3.2 P17 课堂思考题：验证 static 代码块与构造方法在多次 new 对象时的执行次数与先后顺序。",
        "points": [
          "静态块在类初始化时执行。同一个类初始化成功后，不会因再次创建实例而重复执行。类加载和初始化是不同阶段。",
          "构造方法在每次 new StaticBlockDemo() 时都会执行一次。",
          "因此创建 s1、s2 两个对象，输出顺序为：① 一次 → ② 两次！"
        ],
        "pitfall": "不要把类加载和类初始化混为一谈。调用启动类的 main 之前，该类已经完成初始化。",
        "relatedFiles": [],
        "kind": "runnable",
        "modified": true,
        "sourceNote": "3.2、类的特性.pdf · P17",
        "original": "public class StaticBlock {\n    static {\n        System.out.println(\"①Printing in static block\");\n    }\n\n    public StaticBlock() {\n        System.out.println(\"②Printing in StaticBlock method\");\n    }\n\n    public static void main(String[] args) {\n        StaticBlock s1 = new StaticBlock();\n        StaticBlock s2 = new StaticBlock();\n    }\n}\n// 运行输出顺序：\n// ①Printing in static block\n// ②Printing in StaticBlock method\n// ②Printing in StaticBlock method",
        "output": "① Printing in static block（类初始化时仅执行一次）\n--- 准备创建 s1 ---\n② Printing in StaticBlockDemo constructor（每次 new 都执行）\n--- 准备创建 s2 ---\n② Printing in StaticBlockDemo constructor（每次 new 都执行）",
        "deterministic": true,
        "modNote": "将 StaticBlock 改名，保留两次实例化，增加顺序标记及中文说明。",
        "lineNotes": [
          {
            "from": 2,
            "to": 4,
            "text": "静态块在类初始化时执行。同一个类初始化成功后，不会因再次创建实例而重复执行。类加载和初始化是不同阶段。"
          },
          {
            "from": 6,
            "to": 8,
            "text": "构造方法在每次 new StaticBlockDemo() 时都会执行一次。"
          },
          {
            "from": 11,
            "to": 14,
            "text": "因此创建 s1、s2 两个对象，输出顺序为：① 一次 → ② 两次！"
          }
        ],
        "relatedIds": [
          "ch03-static-member",
          "ch03-err10-static-local",
          "ch03-class-init-trigger"
        ]
      },
      {
        "id": "ch03-class-init-trigger",
        "section": "3.2 · P23",
        "kind": "runnable",
        "title": "类初始化触发时机（ClassInitialTrigger）",
        "path": "PPT示例/ch03_类的特性/ClassInitialTriggerDemo.java",
        "tags": [
          "类生命周期",
          "static 块",
          "main 触发"
        ],
        "summary": "验证含 main() 的启动类在 main 首行代码执行前就会触发静态代码块，且后续 new 不再重复触发。",
        "points": [
          "启动含 main() 的主类是 JVM 主动使用类的 6 大场景之一，因此 static 块一定先于 main 第一行打印！",
          "后续无论 new 多少次对象，静态块永不再次执行，只有构造器每次执行。"
        ],
        "pitfall": "记清顺序：static 块 → main() 第一行 → 每次 new 的构造器。",
        "relatedFiles": [],
        "modified": true,
        "sourceNote": "3.2、类的特性.pdf · P23",
        "original": "class ClassInitialTrigger { // 在本类 main 方法里使用 ClassInitialTrigger\n    static {\n        System.out.println(\"Static Block in A\");\n    }\n\n    public static void main(String[] args) {\n        System.out.println(\"//No Class operation\");\n        ClassInitialTrigger a = new ClassInitialTrigger();\n        // 此处未再执行 static 代码块\n    }\n}\n// 输出顺序：\n// Static Block in A        <-- 含有 main() 方法的类启动时已先触发类初始化！\n// //No Class operation",
        "output": "1) [static 静态代码块] 执行！（在 main() 第一行之前触发）\n2) [main 方法] 首行执行完成（此时尚未 new 对象）\n3) [构造器] new 对象时执行（静态块不会再次触发）\n3) [构造器] new 对象时执行（静态块不会再次触发）",
        "deterministic": true,
        "modNote": "将 ClassInitialTrigger 改名，补上构造器和第二次 new，区分初始化与实例创建。",
        "lineNotes": [
          {
            "from": 3,
            "to": 5,
            "text": "启动含 main() 的主类是 JVM 主动使用类的 6 大场景之一，因此 static 块一定先于 main 第一行打印！"
          },
          {
            "from": 14,
            "to": 15,
            "text": "后续无论 new 多少次对象，静态块永不再次执行，只有构造器每次执行。"
          }
        ],
        "relatedIds": [
          "ch03-static-member",
          "ch03-err10-static-local",
          "ch03-static-block"
        ]
      },
      {
        "id": "ch03-inherit-order",
        "section": "3.2 · P32-33",
        "title": "继承：父子类静态块与构造顺序",
        "path": "PPT示例/ch03_类的特性/InheritOrderDemo.java",
        "tags": [
          "extends",
          "类初始化顺序",
          "构造链"
        ],
        "summary": "首次 new DogSub 时对照父、子类初始化和两段构造器的执行顺序。",
        "points": [
          "先初始化 AnimalBase，再初始化 DogSub。",
          "构造同一个 DogSub 对象时，先执行 AnimalBase 构造器主体，再执行 DogSub 构造器主体。"
        ],
        "pitfall": "Java 8 中未写 this(...) 或 super(...) 的子类构造器会隐式调用 super()，前提是可访问匹配的父类构造器。",
        "relatedFiles": [],
        "kind": "runnable",
        "modified": true,
        "sourceNote": "3.2、类的特性.pdf · P32-33",
        "original": "// 文件 1：Animal.java\npublic class Animal {\n    static {\n        System.out.println(\"static block in animal\");\n    }\n    public Animal() {\n        System.out.println(\"create an animal object\");\n    }\n}\n\n// 文件 2：Dog.java\npublic class Dog extends Animal {\n    static {\n        System.out.println(\"static block in dog\");\n    }\n    public Dog() {\n        // 编译器默认在此自动插入 super();\n        System.out.println(\"create a dog object\");\n    }\n}\n\n// 文件 3：Test.java\npublic class Test {\n    public static void main(String[] args) {\n        Dog d = new Dog();\n    }\n}",
        "output": "1. static block in Animal\n2. static block in Dog\n3. create an Animal object\n4. create a Dog object",
        "deterministic": true,
        "modNote": "合并 Animal 和 Dog 的类文件，改名为 AnimalBase 和 DogSub，增加入口及序号。",
        "lineNotes": [
          {
            "from": 2,
            "to": 14,
            "text": "先初始化 AnimalBase，再初始化 DogSub。"
          },
          {
            "from": 16,
            "to": 23,
            "text": "构造同一个 DogSub 对象时，先执行 AnimalBase 构造器主体，再执行 DogSub 构造器主体。"
          }
        ],
        "relatedIds": [
          "ch03-cartoon-variants",
          "ch03-this-super",
          "ch03-animal-this-super"
        ]
      },
      {
        "id": "ch03-cartoon-variants",
        "section": "3.2 · P34",
        "kind": "runnable",
        "title": "三层继承构造链（Cartoon）与无显式父构造变体",
        "path": "PPT示例/ch03_类的特性/InheritVariantsAndCartoonDemo.java",
        "tags": [
          "三层继承",
          "Cartoon",
          "隐式 super()"
        ],
        "summary": "《Thinking in Java》经典 Art → Drawing → Cartoon 三层构造链，以及父类无显式构造器时的 3 行输出变体。",
        "points": [
          "new Cartoon() 按 Art → Drawing → Cartoon 自顶向下逐层完成父类子对象初始化。",
          "当父类没手写构造器（仅隐式空构造）时，仅输出：父静态块 → 子静态块 → 子构造器（共 3 行）。"
        ],
        "pitfall": "没有可用的父类无参构造器时，须显式调用合适的 super(...)，或用 this(...) 委托给最终会这样做的构造器。",
        "relatedFiles": [],
        "modified": true,
        "modNote": "合并：合并《Thinking in Java》Cartoon 三层继承与无显式父构造 Animal/Dog 变体",
        "sourceNote": "3.2、类的特性.pdf · P34",
        "original": "// Animal.java\npackage cn.sdu.java.classObject.extend;\n\npublic class Animal {\n    static {\n        System.out.println(\"Static block in animal\");\n    }\n    void eat() {\n        System.out.println(\"animal : eat\");\n    }\n}\n\n// Dog.java\npackage cn.sdu.java.classObject.extend;\n\npublic class Dog extends Animal {\n    static {\n        System.out.println(\"Static block in dog\");\n    }\n    public Dog() {\n        System.out.println(\"create a dog object\");\n    }\n}\n\n// Test.java\npackage cn.sdu.java.classObject.extend;\n\npublic class Test {\n    public static void main(String[] args) {\n        // 继承关系父子生成过程演示\n        Dog d = new Dog();\n    }\n}\n// 输出：\n// Static block in animal\n// Static block in dog\n// create a dog object\n\n//: reusing/Cartoon.java\n// Constructor calls during inheritance.\n// 注：原书使用 import static net.mindview.util.Print.*; 的 print(...)，此处以标准 JDK 的 System.out.println 等价表示\n\nclass Art {\n    Art() { System.out.println(\"Art constructor\"); }\n}\n\nclass Drawing extends Art {\n    Drawing() { System.out.println(\"Drawing constructor\"); }\n}\n\npublic class Cartoon extends Drawing {\n    public Cartoon() { System.out.println(\"Cartoon constructor\"); }\n    public static void main(String[] args) {\n        Cartoon x = new Cartoon();\n    }\n}\n// 输出：\n// Art constructor\n// Drawing constructor\n// Cartoon constructor",
        "output": "=== 示例 1：Cartoon 三层继承构造链（自顶向下构造） ===\n  1. Art constructor（顶层祖父类）\n  2. Drawing constructor（中间父类）\n  3. Cartoon constructor（最底层子类）\n\n=== 示例 2：父类无显式构造器变体（静态块 -> 子构造，共 3 行） ===\n  [1] AnimalNoCtor static block\n  [2] DogVariant static block\n  [3] DogVariant constructor\n  Animal eat",
        "deterministic": true,
        "lineNotes": [
          {
            "from": 2,
            "to": 11,
            "text": "new Cartoon() 按 Art → Drawing → Cartoon 自顶向下逐层完成父类子对象初始化。"
          },
          {
            "from": 15,
            "to": 25,
            "text": "当父类没手写构造器（仅隐式空构造）时，仅输出：父静态块 → 子静态块 → 子构造器（共 3 行）。"
          }
        ],
        "relatedIds": [
          "ch03-inherit-order",
          "ch03-this-super",
          "ch03-animal-this-super",
          "ch03-final-class",
          "ch03-overload-override"
        ]
      },
      {
        "id": "ch03-this-super",
        "section": "3.2 · P42, P51-52",
        "title": "this 与 super 调用父类方法",
        "path": "PPT示例/ch03_类的特性/ThisAndSuperDemo.java",
        "tags": [
          "this",
          "super",
          "方法覆盖"
        ],
        "summary": "对应 PPT 3.2 P42 与 P51-52（Father → Son）：演示 this 区分同名参数、super() 调用父类构造及 super.方法() 扩展父类逻辑。",
        "points": [
          "super() 必须位于子类构造方法的第一行，用来调用父类构造器。",
          "子类覆盖 fatherMethod() 后，可用 super.fatherMethod() 先复用父类逻辑，再追加子类特有逻辑。",
          "this.i = 2 * i 中，this.i 是成员变量，右边的 i 是方法形参。"
        ],
        "pitfall": "this() 和 super() 都要求放在构造方法第一行，所以两者不能同时出现在同一个构造方法里。",
        "relatedFiles": [],
        "kind": "runnable",
        "modified": true,
        "modNote": "合并：合并 P42 A1 的 this 演示与 P51-52 Father/Son 的 super 演示",
        "sourceNote": "3.2、类的特性.pdf · P42, P51-52",
        "original": "Class A1 {\n    int i = 1;\n    void me(int i) {\n        this.i = 2 * i; // this.i 中的 i 指成员变量 i，表达式中的 i 指参数 i\n    }\n}\n\n// 文件 1：Father.java\npublic class Father {\n    public Father() {\n        System.out.println(\"Create a Father\");\n    }\n    public void FatherMethod() {\n    }\n}\n\n// 文件 2：Son.java\npublic class Son extends Father {\n    public Son() {\n        super();\n        System.out.println(\"Create a Son\");\n    }\n    public void FatherMethod() {\n        super.FatherMethod();\n        System.out.println(\"Son add some code\");\n    }\n}",
        "output": "Create a Father\nCreate a Son\nFather original method\nSon add some code\nthis.i 更新为：20",
        "deterministic": true,
        "lineNotes": [
          {
            "from": 14,
            "to": 15,
            "text": "super() 必须位于子类构造方法的第一行，用来调用父类构造器。"
          },
          {
            "from": 19,
            "to": 20,
            "text": "this.i = 2 * i 中，this.i 是成员变量，右边的 i 是方法形参。"
          },
          {
            "from": 25,
            "to": 27,
            "text": "子类覆盖 fatherMethod() 后，可用 super.fatherMethod() 先复用父类逻辑，再追加子类特有逻辑。"
          }
        ],
        "relatedIds": [
          "ch03-inherit-order",
          "ch03-cartoon-variants",
          "ch03-animal-this-super"
        ]
      },
      {
        "id": "ch03-animal-this-super",
        "section": "3.2 · P43-50",
        "kind": "runnable",
        "title": "this.eat()、super.eat() 与 instanceof",
        "path": "PPT示例/ch03_类的特性/ThisAndSuperAnimalDemo.java",
        "tags": [
          "this.方法",
          "super.eat()",
          "instanceof"
        ],
        "summary": "观察 DemoAnimal、DemoDog 的初始化，再对照两次 eat 调用和 instanceof 的结果。",
        "points": [
          "this.eat() 调用子类重写后的版本，super.eat() 明确调用父类被覆盖的原始版本。",
          "先创建 DemoAnimal 已完成父类初始化；创建 DemoDog 时，父类静态块不重复执行，但父类构造器仍执行。",
          "null instanceof 任何类 永远返回 false，不会抛 NullPointerException。"
        ],
        "pitfall": "向下转型前养成好习惯：先用 if (a instanceof Dog) 判断，防止 ClassCastException！",
        "relatedFiles": [],
        "modified": true,
        "modNote": "合并与扩充：合并 this.getName()、animalDemo 与 instanceof 类型判断",
        "sourceNote": "3.2、类的特性.pdf · P43-50",
        "original": "// 2. 典型场景一：类构造器（原 PPT HumanNew 示例）\npublic class HumanNew {\n    public String name;\n    public int height;\n    public int weight;\n    public String gender;\n\n    public HumanNew(String name, String gender, int height, int weight) {\n        this.name = name;\n        this.gender = gender;\n        this.height = height;\n        this.weight = weight;\n    }\n}\n// 调用示例：HumanNew hn = new HumanNew(\"张三\", \"男\", 176, 65);\n\n// 置于含 String name 成员的类中\nvoid printName() {\n    System.out.println(this.getName());\n}\n\nString getName() {\n    return \"姓名：\" + this.name);\n}\n\n// 文件 1：Animal.java\npackage cn.sdu.java.classObject.animalDemo;\n\npublic class Animal {\n    static {\n        System.out.println(\"Static block in animal\");\n    }\n    void eat() {\n        System.out.println(\"animal : eat\");\n    }\n}\n\n// 文件 2：Dog.java\npackage cn.sdu.java.classObject.animalDemo;\n\npublic class Dog extends Animal {\n    static {\n        System.out.println(\"Static block in dog\");\n    }\n    void eat() {\n        System.out.println(\"dog : eat\");\n    }\n    void eatTest() {\n        this.eat();   // this 调用自己的方法\n        super.eat();  // super 调用父类方法\n    }\n}\n\n// 文件 3：Test.java\npackage cn.sdu.java.classObject.animalDemo;\n\npublic class Test {\n    public static void main(String[] args) {\n        // super、this 演示\n        Animal a = new Animal(); // 触发 Animal 类初始化 -> 输出 Static block in animal\n        a.eat();                 // 输出 animal : eat\n        Dog d = new Dog();       // 触发 Dog 类初始化 -> 输出 Static block in dog（Animal 已初始化不再重复）\n        d.eatTest();             // 依次输出 dog : eat 和 animal : eat\n    }\n}\n// 完整运行输出：\n// Static block in animal\n// animal : eat\n// Static block in dog\n// dog : eat\n// animal : eat",
        "output": "=== 1. this 调用本类方法 ===\nthis.getName() -> 小明（this.name=小明）\n\n=== 2. 先 new DemoAnimal() 再 new DemoDog()（父静态块不重复执行） ===\n  [static] DemoAnimal 静态代码块（全生命周期仅 1 次）\n  [ctor] DemoAnimal 构造器\n  animal : eat\n  [static] DemoDog 静态代码块（全生命周期仅 1 次）\n  [ctor] DemoAnimal 构造器\n  [ctor] DemoDog 构造器\n  this.eat()  ->   dog : eat\n  super.eat() ->   animal : eat\n\n=== 3. instanceof 运行时类型判断 ===\n  d instanceof DemoDog      = true\n  d instanceof DemoAnimal   = true\n  upcast instanceof DemoDog = true\n  null instanceof DemoAnimal= false",
        "deterministic": true,
        "lineNotes": [
          {
            "from": 23,
            "to": 27,
            "text": "this.eat() 调用子类重写后的版本，super.eat() 明确调用父类被覆盖的原始版本。"
          },
          {
            "from": 37,
            "to": 40,
            "text": "先创建 DemoAnimal 已完成父类初始化；创建 DemoDog 时，父类静态块不重复执行，但父类构造器仍执行。"
          },
          {
            "from": 43,
            "to": 48,
            "text": "null instanceof 任何类 永远返回 false，不会抛 NullPointerException。"
          }
        ],
        "relatedIds": [
          "ch03-inherit-order",
          "ch03-cartoon-variants",
          "ch03-this-super"
        ]
      },
      {
        "id": "ch03-final-class",
        "section": "3.2 · P53",
        "kind": "error",
        "title": "[挑错] C2 能继承 final 类 C1 吗？",
        "path": "PPT示例/ch03_2_p53_final/FinalClassDemo.java",
        "tags": [
          "final",
          "继承",
          "重写"
        ],
        "summary": "先看第 5 行：C2 连方法都没写，为什么仍然编译失败？分别判断 class 前和 m1 前的 final 限制了什么。",
        "original": "final class C1  //合法，C1为最终类\nclass C2 extends C1  //非法，C2不能为最终类的子类\nfinal void m1( )  //合法，m1为最终方法",
        "modified": true,
        "modNote": "将 P53 的三个声明补上花括号，把 m1 放入 C1，补测试入口；保留 C2 的继承错误。",
        "sourceNote": "3.2、类的特性.pdf · P53",
        "challenge": "final class C1 {\n    final void m1() {}\n}\n\nclass C2 extends C1 {\n}\n\npublic class FinalClassDemo {\n    public static void main(String[] args) {\n        C2 child = new C2();\n        child.m1();\n    }\n}\n",
        "solution": "class C1 {\n    final void m1() {}\n}\n\nclass C2 extends C1 {\n}\n\npublic class FinalClassDemo {\n    public static void main(String[] args) {\n        C2 child = new C2();\n        child.m1();\n    }\n}\n",
        "solutionOutput": "",
        "output": "第 5 行：无法从最终 C1 进行继承。编译未通过，不会执行 main。",
        "deterministic": false,
        "points": [
          "保留继承关系的改法：只去掉 C1 类声明前的 final。",
          "修改后继承来的 m1 可以被调用，方法体为空，所以控制台没有输出。"
        ],
        "pitfall": "只删除方法前的 final 不能解决类继承错误。",
        "lineNotes": [
          {
            "from": 1,
            "to": 1,
            "text": "final 修饰类，禁止其他类继承 C1。"
          },
          {
            "from": 2,
            "to": 2,
            "text": "final 修饰方法，限制子类重写，不限制调用。"
          },
          {
            "from": 5,
            "to": 6,
            "text": "错误发生在 extends C1。即使 C2 是空类，也必须检查它能否继承 C1。"
          },
          {
            "from": 10,
            "to": 11,
            "text": "修正类声明后，C2 继承 m1，child.m1() 调用的仍是 C1 中的方法。"
          }
        ],
        "hints": [
          "先排查 extends 所指的父类。",
          "要保留 C2 extends C1，只需调整 C1 类声明的一个修饰符。"
        ],
        "relatedIds": [
          "ch03-inherit-order",
          "ch03-overload-override"
        ],
        "relatedFiles": []
      },
      {
        "id": "ch03-overload-override",
        "section": "3.2 · P58-59",
        "title": "方法重载（Overload）与重写（Override）",
        "path": "PPT示例/ch03_类的特性/OverloadOverrideDemo.java",
        "tags": [
          "重载 Overload",
          "重写 Override",
          "继承"
        ],
        "summary": "对照 BasicCar 的两个重载方法，以及 TrashCar 对无参方法的重写。",
        "points": [
          "BasicCar 定义 pushBreak() 和 pushBreak(int delta)，编译时根据实参选择重载。",
          "TrashCar 重写无参 pushBreak()，将直接刹停改为每次减速 10，最低为 0。",
          "仅返回值不同、参数表完全相同不构成重载，会直接编译报错。"
        ],
        "pitfall": "建议在重写方法上方加上 @Override 注解，写错方法名时编译器会实时帮你揪出来！",
        "relatedFiles": [],
        "kind": "runnable",
        "modified": true,
        "modNote": "合并：合并 P58 Car 重载与 P59 TrashCar 重写",
        "sourceNote": "3.2、类的特性.pdf · P58-59",
        "original": "// 原 PPT 重载示例（忠实保留原方法名 pushBreak 与 add_oil）\nclass Car {\n    int colorNumber;\n    int doorNumber;\n    int speed;\n\n    void pushBreak() {\n        speed = 0;\n    }\n\n    void pushBreak(int aDeltaSpeed) {\n        speed -= aDeltaSpeed;\n    }\n\n    void add_oil() {\n        // ...\n    }\n}\n\n// 原 PPT 重写示例（忠实保留原类与方法名）\nclass Car {\n    int colorNumber;\n    int doorNumber;\n    int speed;\n\n    void pushBreak() {\n        speed = 0;\n    }\n\n    void addOil() {\n        // ...\n    }\n}\n\nclass TrashCar extends Car {\n    double amount;\n\n    void fillTrash() {\n        // ...\n    }\n\n    void pushBreak() {\n        speed = speed - 10;\n    }\n}",
        "output": "普通汽车减速 15，当前速度 = 45\n普通汽车急刹，当前速度 = 0\n环卫车缓慢刹车（重写），当前速度 = 50",
        "deterministic": true,
        "lineNotes": [
          {
            "from": 5,
            "to": 14,
            "text": "BasicCar 定义 pushBreak() 和 pushBreak(int delta)，编译时根据实参选择重载。"
          },
          {
            "from": 17,
            "to": 23,
            "text": "TrashCar 重写无参 pushBreak()，将直接刹停改为每次减速 10，最低为 0。"
          },
          {
            "from": 28,
            "to": 33,
            "text": "仅返回值不同、参数表完全相同不构成重载，会直接编译报错。"
          }
        ],
        "relatedIds": [
          "ch03-final-class",
          "ch03-cartoon-variants",
          "ch03-lady-pet-poly",
          "ch03-polymorphism"
        ]
      },
      {
        "id": "ch03-lady-pet-poly",
        "section": "3.2 · P62-65",
        "kind": "runnable",
        "title": "Lady 养宠物多态、if-else 反例与字段无多态",
        "path": "PPT示例/ch03_类的特性/LadyPetPolymorphismDemo.java",
        "tags": [
          "Lady 构造注入",
          "if-else 反例",
          "字段隐藏"
        ],
        "summary": "Lady 接受 PetAnimal 实例，调用 pet.enjoy() 时由实际对象决定行为。",
        "points": [
          "Lady 只依赖抽象父类 PetAnimal，new PetDog() 时顺带验证了抽象父类构造器也会被子类 super() 调用！",
          "无多态的 if-else 判断每新增一种动物就得改动旧代码，违反开闭原则。",
          "关键考题：PetAnimal ref = new PetDog(); 访问 ref.tag 和 ref.staticTag() 时只看左边引用类型（无动态绑定）！"
        ],
        "pitfall": "只有非 static、非 private、非 final 的实例方法才具备运行时多态！",
        "relatedFiles": [],
        "modified": true,
        "modNote": "合并与扩充：合并 P63 Lady 养宠物、P65 if-else 反例，扩充字段与 static 方法无多态考点",
        "sourceNote": "3.2、类的特性.pdf · P62-65",
        "original": "// 文件 1：Animal.java\npackage sdu.one;\n\npublic abstract class Animal {\n    public Animal() {\n        System.out.println(\"Animal is creating...\");\n    }\n    public abstract void makeSound();\n}\n\n// 文件 2：Dog.java\npackage sdu.one;\n\npublic class Dog extends Animal {\n    public Dog() {\n        System.out.println(\"Dog is creating...\");\n    }\n    @Override\n    public void makeSound() {\n        System.out.println(\"Dog is making sound\");\n    }\n}\n\n// 文件 3：Lady.java\npackage sdu.one;\n\npublic class Lady {\n    Animal d;\n    public Lady(Animal d) {\n        this.d = d;\n    }\n    public void showMyPetSound() {\n        d.makeSound();\n    }\n}\n\n// 文件 4：Test.java\npackage sdu.one;\n\npublic class Test {\n    public static void main(String[] args) {\n        Dog d = new Dog();\n        Lady l = new Lady(d); // 向上转型传参：Animal d = d\n        l.showMyPetSound();\n    }\n}\n// 输出：\n// Animal is creating...\n// Dog is creating...\n// Dog is making sound\n\n// 反例（原 PPT 第 65 页配图）：未使用多态时的 if-else 类型判断地狱\nif (animalType.equals(\"dog\")) {\n    System.out.println(\"汪汪\");\n} else if (animalType.equals(\"cat\")) {\n    System.out.println(\"喵喵\");\n} else if (animalType.equals(\"cow\")) {\n    System.out.println(\"哞哞\");\n}",
        "output": "=== 1. Lady 构造器注入 + 向上转型多态 ===\n  [PetAnimal 抽象父类构造器被子类 super() 调用]\n  [PetAnimal 抽象父类构造器被子类 super() 调用]\n小红 逗宠物 ->   小狗汪汪叫着摇尾巴！\n小丽 逗宠物 ->   小猫喵喵叫着蹭裤脚！\n\n=== 2. 对比反例：if-else 硬编码扩展性差 ===\n  [反例 if-else] 汪汪\n  [反例 if-else] 未知动物，必须回来修改旧代码！\n\n=== 3. 考点陷阱：成员变量与 static 方法没有多态（编译看左边） ===\n  [PetAnimal 抽象父类构造器被子类 super() 调用]\n  ref.tag = 父类字段 PetAnimal（取父类字段，不是子类！）\n  [静态方法] PetAnimal.staticTag()",
        "deterministic": true,
        "lineNotes": [
          {
            "from": 23,
            "to": 34,
            "text": "Lady 只依赖抽象父类 PetAnimal，new PetDog() 时顺带验证了抽象父类构造器也会被子类 super() 调用！"
          },
          {
            "from": 40,
            "to": 47,
            "text": "无多态的 if-else 判断每新增一种动物就得改动旧代码，违反开闭原则。"
          },
          {
            "from": 62,
            "to": 64,
            "text": "关键考题：PetAnimal ref = new PetDog(); 访问 ref.tag 和 ref.staticTag() 时只看左边引用类型（无动态绑定）！"
          }
        ],
        "relatedIds": [
          "ch03-polymorphism",
          "ch03-overload-override"
        ]
      },
      {
        "id": "ch03-polymorphism",
        "section": "3.2 · P64-65",
        "title": "运行时多态（PolyAnimal / PolyDog / PolyCat）",
        "path": "PPT示例/ch03_类的特性/PolymorphismAnimalDemo.java",
        "tags": [
          "多态",
          "向上转型",
          "动态绑定"
        ],
        "summary": "对应 PPT 3.2 P64-65：满足“继承 + 重写 + 父类引用指向子类对象”三要素，展示同一行调用代码如何根据实际对象动态分派。",
        "points": [
          "PolyAnimal 变量可以先后引用 PolyDog、PolyCat。",
          "triggerSound 只调用 animal.makeSound()。运行时分别选择两种实现，无需显式判断类型。"
        ],
        "pitfall": "多态下通过父类引用只能调用父类中声明过的方法；若要调用子类独有方法需先 instanceof 判断再向下转型。",
        "relatedFiles": [],
        "kind": "runnable",
        "modified": true,
        "sourceNote": "3.2、类的特性.pdf · P64-65",
        "original": "// Animal.java\npublic abstract class Animal {\n    public abstract void makeSound();\n}\n\n// Dog.java\npublic class Dog extends Animal {\n    public void makeSound() { /* …… */ }\n}\n\n// Cat.java\npublic class Cat extends Animal {\n    public void makeSound() { /* …… */ }\n}\n\n// 调用片段（置于 main 方法中）：\nAnimal a;\nDog d = new Dog();\nCat c = new Cat();\na = d;\na.makeSound();",
        "output": "小狗：汪汪汪！\n小猫：喵喵喵~",
        "deterministic": true,
        "modNote": "将动物类改名为 PolyAnimal 等，增加 triggerSound 方法及多次调用。",
        "lineNotes": [
          {
            "from": 21,
            "to": 22,
            "text": "triggerSound 只调用 animal.makeSound()。运行时分别选择两种实现，无需显式判断类型。"
          },
          {
            "from": 26,
            "to": 34,
            "text": "PolyAnimal 变量可以先后引用 PolyDog、PolyCat。"
          }
        ],
        "relatedIds": [
          "ch03-lady-pet-poly",
          "ch03-overload-override",
          "ch04-type-interface-polymorphism"
        ]
      },
      {
        "id": "ch03-array-memory",
        "section": "3.3 · P6",
        "kind": "runnable",
        "title": "数组的默认字符串表示与局部变量作用域",
        "path": "PPT示例/ch03_面向对象扩展/ArrayMemoryAndScopeDemo.java",
        "tags": [
          "栈与堆",
          "数组引用",
          "块作用域"
        ],
        "summary": "观察 int 数组的默认值、默认字符串表示，以及局部变量的可见范围。",
        "points": [
          "[I 表示一维 int 数组；@ 后是哈希值的十六进制表示，不是内存地址。",
          "三个元素初值均为 0，赋值仅改变下标 1 的元素。",
          "a 的作用域在内层代码块结束处终止。"
        ],
        "pitfall": "离开代码块不能再通过变量名 a 访问它，不能由此推断内存立即释放。",
        "relatedFiles": [],
        "modified": true,
        "sourceNote": "3.3、面向对象应用扩展.pdf · P6",
        "original": "int[] arr = new int[3];\nSystem.out.println(arr);\nSystem.out.println(arr[0]); // 0（堆内存中自动赋默认值）\nSystem.out.println(arr[1]); // 0\nSystem.out.println(arr[2]); // 0\n\n{\n    int a = 100;\n    System.out.println(a);  // 100\n}",
        "output": "数组引用变量 arr（[I@十六进制哈希）= [I@〈十六进制哈希〉\n堆中默认元素值：arr[0]=0, arr[1]=0, arr[2]=0\n修改后 arr[1] = 88\n独立代码块内局部变量 a = 100\n离开独立代码块后，变量名 a 已超出作用域。",
        "deterministic": false,
        "outputNote": "对象哈希值随运行变化，已用占位符替代。",
        "modNote": "将 P6 的数组和局部变量示意补成程序，增加元素赋值、哈希表示及作用域说明。",
        "lineNotes": [
          {
            "from": 4,
            "to": 9,
            "text": "三个元素初值均为 0，赋值仅改变下标 1 的元素。"
          },
          {
            "from": 5,
            "to": 5,
            "text": "[I 表示一维 int 数组；@ 后是哈希值的十六进制表示，不是内存地址。"
          },
          {
            "from": 11,
            "to": 16,
            "text": "a 的作用域在内层代码块结束处终止。"
          }
        ],
        "relatedIds": [
          "ch03-run-process",
          "ch02-array"
        ]
      },
      {
        "id": "ch03-run-process",
        "section": "3.3 · P7-15",
        "kind": "runnable",
        "title": "传值和修改对象：跟踪方法调用前后的变化",
        "path": "PPT示例/ch03_面向对象扩展/JavaAppRunProcessDemo.java",
        "tags": [
          "JVM 内存模型",
          "栈帧",
          "堆对象修改"
        ],
        "summary": "对照 guess 和 setChange：复制数值与复制对象引用有何不同？",
        "points": [
          "guess 内部增加 10 的是形参副本，main 中仍是 216。",
          "setChange 通过复制的引用修改同一个 TraceHuman，调用方看到的是 226 和 128。"
        ],
        "pitfall": "传入对象时复制引用，不会自动复制对象。",
        "relatedFiles": [],
        "modified": true,
        "sourceNote": "3.3、面向对象应用扩展.pdf · P7-15",
        "original": "public class JavaAppRunProcess {\n\n    public static void main(String[] args) {\n        Human h = new Human();\n        int myguess = 200;\n        Human yao = new Human(\"姚某某\", \"男\", 226, 125);\n        Human pan = new Human(\"潘某某\", \"男\", 160, 60);\n\n        guess(myguess, yao.height);     // 猜测身高\n        setChange(yao, 226, 128);       // 设置体重，体重增加3公斤\n    }\n\n    public static void guess(int guessHeight, int realHeight) {\n        for (int i = guessHeight; i <= 300; i++) {\n            if (i == realHeight) System.out.println(\"猜中啦！\");\n        }\n    }\n\n    public static void setChange(Human ht, int new_height, int new_weight) {\n        if (ht.height != new_height) ht.setHeight(new_height);\n        if (ht.weight != new_weight) ht.setWeight(new_weight);\n    }\n}",
        "output": "1) 调用 guess 后：hit=false, 调用方 myGuess 仍为 216\n2) 修改前 yao = 姚明(身高=220cm, 体重=120kg)\n   setChange 修改堆属性后 yao = 姚明(身高=226cm, 体重=128kg)\n3) 其他堆对象互不影响：刘翔(身高=189cm, 体重=74kg) | 林丹(身高=178cm, 体重=70kg)",
        "deterministic": true,
        "modNote": "根据执行过程图改写 TraceHuman、guess 和 setChange，调整人物、参数和输出。",
        "lineNotes": [
          {
            "from": 21,
            "to": 23,
            "text": "guess 内部增加 10 的是形参副本，main 中仍是 216。"
          },
          {
            "from": 27,
            "to": 29,
            "text": "setChange 通过复制的引用修改同一个 TraceHuman，调用方看到的是 226 和 128。"
          }
        ],
        "relatedIds": [
          "ch02-passbyvalue",
          "ch03-ref-pass",
          "ch03-ref-address-trace",
          "ch03-array-memory",
          "ch02-array",
          "ch03-data-type-primitive"
        ]
      },
      {
        "id": "ch03-string-pool",
        "section": "3.3 · P19-21",
        "title": "字符串常量池、== 与 equals 及不可变性",
        "path": "PPT示例/ch03_面向对象扩展/StringPoolDemo.java",
        "tags": [
          "常量池",
          "== vs equals",
          "不可变性"
        ],
        "summary": "对应 PPT 3.3 P19-21：揭秘为什么 s1 == s2 为 true，而 new String 和运行期变量拼接 s5 + s6 用 == 比较却是 false！",
        "points": [
          "s1 和 s2 使用相同的字符串字面量，引用同一对象，故 == 为 true。",
          "new String(\"abc\") 每次都在堆中创建新对象，所以 s3 == s4 和 s1 == s3 都是 false。",
          "变量拼接 s5 + s6 底层在运行期会生成新的 String 对象，不在常量池同一位置，所以 s7 == s8 为 false，但 equals 为 true！"
        ],
        "pitfall": "实际开发中比较两个字符串内容是否相等，永远用 equals()，不要用 ==！",
        "relatedFiles": [],
        "kind": "runnable",
        "modified": true,
        "sourceNote": "3.3、面向对象应用扩展.pdf · P19-21",
        "original": "// 原 PPT 第 19–21 页 String 常量池与不可变性完整示例\npublic class StringPoolDemo {\n    public static void main(String[] s) {\n        // 1. 字符串常量池（第 19 页）\n        String s1 = \"abc\";\n        String s2 = \"abc\";\n        System.out.println(\"s1 == s2 : \" + (s1 == s2));                   // true\n        System.out.println(\"s1.equals(s2) : \" + (s1.equals(s2)));         // true\n\n        // 2. new String()（第 20 页）\n        String s3 = new String(\"abc\");\n        String s4 = new String(\"abc\");\n        System.out.println(\"s3 == s4 : \" + (s3 == s4));                   // false\n        System.out.println(\"s3.equals(s4) : \" + (s3.equals(s4)));         // true\n        System.out.println(\"s1 == s3 : \" + (s1 == s3));                   // false\n        System.out.println(\"s1.equals(s3) : \" + (s1.equals(s3)));         // true\n\n        // 3. String 类初始化后是不可变的(immutable)（第 21 页）\n        String s5 = \"ab\"; // 1个对象\n        String s6 = \"cd\"; // 1个对象\n        String s7 = s5 + s6;   // String temp = new String()（运行期在堆中新建对象）\n        String s8 = \"abcd\";\n        System.out.println(\"str7 = str8 : \" + (s7 == s8));                // false\n        System.out.println(\"str7.equals(str8) : \" + (s7.equals(s8)));     // true\n    }\n}",
        "output": "s1 == s2 : true\ns1.equals(s2) : true\ns3 == s4 : false\ns3.equals(s4) : true\ns1 == s3 : false\ns1.equals(s3) : true\ns7 == s8 : false\ns7.equals(s8) : true",
        "deterministic": true,
        "modNote": "将字符串池示例改为独立程序，补充引用比较与内容比较的输出。",
        "lineNotes": [
          {
            "from": 4,
            "to": 7,
            "text": "s1 和 s2 使用相同的字符串字面量，引用同一对象，故 == 为 true。"
          },
          {
            "from": 10,
            "to": 15,
            "text": "new String(\"abc\") 每次都在堆中创建新对象，所以 s3 == s4 和 s1 == s3 都是 false。"
          },
          {
            "from": 18,
            "to": 23,
            "text": "变量拼接 s5 + s6 底层在运行期会生成新的 String 对象，不在常量池同一位置，所以 s7 == s8 为 false，但 equals 为 true！"
          }
        ],
        "relatedIds": [
          "ch02-string-ctor",
          "ch03-equals",
          "ch03-equals-hashcode"
        ]
      },
      {
        "id": "ch03-data-type-primitive",
        "section": "3.3 · P24-26",
        "title": "基本类型按值传递（DataType_Primitive）",
        "path": "PPT示例/ch03_3_p25_primitive/src/cn/sdu/java/classObject/passByValue/DataType_Primitive.java",
        "tags": [
          "值传递",
          "基本类型",
          "形参"
        ],
        "summary": "观察 int 实参传给方法后，形参再次赋值是否改变调用方变量。",
        "points": [
          "包名和类名组成全限定类名。文件按包名放在 src 的子目录中。",
          "方法接收实参的值，j = 123 只改变方法内的副本。",
          "main 中 i 是 12。调用 testPassInt(i) 后再打印，i 仍为 12。"
        ],
        "pitfall": "被改写的是形参 j，不是调用者的 i。",
        "relatedFiles": [],
        "kind": "runnable",
        "sourceNote": "3.3、面向对象应用扩展.pdf · P24-26",
        "original": "package cn.sdu.java.classObject.passByValue;\n\npublic class DataType_Primitive {\n\n    public void testPassInt(int j) {\n        j = 123;\n    }\n    public static void main(String[] args) {\n        int i = 12;\n        DataType_Primitive dtp = new DataType_Primitive();\n        dtp.testPassInt(i);\n        System.out.println(i);\n    }\n\n}",
        "output": "12",
        "deterministic": true,
        "lineNotes": [
          {
            "from": 1,
            "to": 3,
            "text": "包名和类名组成全限定类名。文件按包名放在 src 的子目录中。"
          },
          {
            "from": 5,
            "to": 7,
            "text": "方法接收实参的值，j = 123 只改变方法内的副本。"
          },
          {
            "from": 9,
            "to": 12,
            "text": "main 中 i 是 12。调用 testPassInt(i) 后再打印，i 仍为 12。"
          }
        ],
        "relatedIds": [
          "ch02-passbyvalue",
          "ch03-run-process",
          "ch03-ref-pass"
        ]
      },
      {
        "id": "ch03-ref-pass",
        "lessonTitle": "对象传参：修改属性与重新赋值",
        "section": "3.3 · P28, P31",
        "title": "传递引用值：修改对象与重新赋值",
        "path": "PPT示例/ch03_面向对象扩展/ReferencePassDemo.java",
        "tags": [
          "值传递",
          "引用值",
          "对象状态"
        ],
        "summary": "两个方法都接收 ClassRoom 引用的副本，对照赋值发生在变量还是字段上。",
        "points": [
          "jackGoWrongRoom 给局部形参赋新值，不改变 room105。",
          "tomWriteOnBoard 修改原教室的 blackBoard，调用方可以观察到变化。"
        ],
        "pitfall": "两个方法都是值传递，区别在于是否修改了同一个对象。",
        "relatedFiles": [],
        "kind": "runnable",
        "modified": true,
        "modNote": "合并：将 P28 图东黑板修改与 P31 重定向新教室两个 PPT 示例合并对照",
        "sourceNote": "3.3、面向对象应用扩展.pdf · P28, P31",
        "original": "// 原 PPT 第 28 页（参考包路径：cn.sdu.java.classObject.passByValue.DataType_Reference_Modified）\nclass ClassRoom {\n    String blackBoard;\n}\n\npublic class WithoutPrint_DataType_Reference_Modified {\n\n    public static void main(String[] args) {\n        WithoutPrint_DataType_Reference_Modified dtr = new WithoutPrint_DataType_Reference_Modified();\n        ClassRoom room_105_TuDong = new ClassRoom();\n        room_105_TuDong.blackBoard = \"高等数学考试信息\";\n        System.out.println(room_105_TuDong.blackBoard);\n        dtr.writeOnBlackBoard(\"student Tom\", room_105_TuDong, \"Java考试信息\");\n        System.out.println(room_105_TuDong.blackBoard);\n    }\n\n    public void writeOnBlackBoard(String stu, ClassRoom room_ToWrite, String newBlackBoardContent) {\n        room_ToWrite.blackBoard = newBlackBoardContent;\n        System.out.println(room_ToWrite.blackBoard);\n    }\n}\n// 输出结果：\n// 高等数学考试信息\n// Java考试信息\n// Java考试信息\n\n// 原 PPT 第 31 页（参考包路径：cn.sdu.java.classObject.passByValue.DataType_Reference_NotModified）\n// （ClassRoom 类定义同上：class ClassRoom { String blackBoard; }）\npublic class WithoutPrint_DataType_Reference_NotModified {\n\n    public static void main(String[] args) {\n        WithoutPrint_DataType_Reference_NotModified dtr = new WithoutPrint_DataType_Reference_NotModified();\n        ClassRoom room_105_TuDong = new ClassRoom();\n        room_105_TuDong.blackBoard = \"高等数学考试信息\";\n        ClassRoom room_105_TuXi = new ClassRoom();\n        // ==========预设条件==========\n        // Print room_105_TuDong directly 相当于用 room_105_TuDong.toString() 先转换为字符串，\n        // 会打印对象所属类名@hashCode(十六进制)      // 用 .hashCode() 转换为十进制\n        // 用 hashCode 模拟内存地址，此处 hashCode 为十进制\n        System.out.println(\"print    原始 -->\" + room_105_TuDong + \"(十六进制)\");\n        System.out.println(\"hashCode()转换 -->\" + room_105_TuDong.hashCode() + \"(十进制)\");\n        // ==========预设条件验证==========不同对象 hashCode(十进制)不同\n        System.out.println(\"对象 room_105_TuDong 的hashCode是\" + room_105_TuDong.hashCode());\n        System.out.println(\"对象 room_105_TuXi   的hashCode是\" + room_105_TuXi.hashCode());\n\n        System.out.println(\"对象 room_105_TuDong 的黑板内容是*****\" + room_105_TuDong.blackBoard + \"*****\");\n        // ref1.writeOnBlackBoard(\"student Jack\", room_105_TuDong, \"Java考试信息\");\n        dtr.writeOnBlackBoard(\"student Jack\", room_105_TuXi, \"Java考试信息\"); // 走错到图西\n\n        System.out.println(\"对象 room_105_TuDong 的hashCode是\" + room_105_TuDong.hashCode());\n        System.out.println(\"对象 room_105_TuXi   的hashCode是\" + room_105_TuXi.hashCode());\n        System.out.println(\"对象 room_105_TuDong 的黑板内容是*****\" + room_105_TuDong.blackBoard + \"*****\");\n        System.out.println(\"对象 room_105_TuXi   的黑板内容是*****\" + room_105_TuXi.blackBoard + \"*****\");\n    }\n\n    public void writeOnBlackBoard(String stu, ClassRoom room_ToWrite, String newBlackBoardContent) {\n        System.out.println(\"对象 room_ToWrite 的hashCode是\" + room_ToWrite.hashCode());\n        room_ToWrite.blackBoard = newBlackBoardContent;\n        System.out.println(\"对象 room_ToWrite 的黑板内容已修改为*****\" + newBlackBoardContent + \"*****\");\n    }\n}",
        "output": "初始状态：图东105 黑板 = （空白黑板）\n  [Jack 走错了] 他写在了：图西105 -> 周五 7-8 节 Java 考试\nJack 返回后：图东105 黑板 = （空白黑板）\nTom 返回后：图东105 黑板 = 周五 7-8 节 Java 考试",
        "deterministic": true,
        "lineNotes": [
          {
            "from": 13,
            "to": 15,
            "text": "tomWriteOnBoard 修改原教室的 blackBoard，调用方可以观察到变化。"
          },
          {
            "from": 18,
            "to": 21,
            "text": "jackGoWrongRoom 给局部形参赋新值，不改变 room105。"
          }
        ],
        "relatedIds": [
          "ch02-passbyvalue",
          "ch03-run-process",
          "ch03-ref-address-trace",
          "ch03-data-type-primitive"
        ]
      },
      {
        "id": "ch03-ref-address-trace",
        "partOf": "ch03-ref-pass",
        "section": "3.3 · P31",
        "kind": "runnable",
        "title": "默认 toString、hashCode 与交换引用的陷阱",
        "path": "PPT示例/ch03_面向对象扩展/ReferenceAddressTraceDemo.java",
        "tags": [
          "hashCode",
          "默认字符串",
          "交换引用"
        ],
        "summary": "用 TraceRoom 观察默认字符串的组成，再尝试交换两个局部引用。",
        "points": [
          "默认 toString 使用类名、@ 和 hashCode 的十六进制形式；哈希值不代表对象地址，也不保证唯一。",
          "swapFailed 仅交换局部形参，调用方的 tuDong 与 tuXi 仍保持原来的引用。"
        ],
        "pitfall": "不要用哈希值判断两个引用是否指向同一个对象；用 ==。",
        "relatedFiles": [],
        "modified": true,
        "modNote": "扩充：在 P31 地址/hashCode 对照基础上扩充了经典 swapFailed 陷阱",
        "sourceNote": "3.3、面向对象应用扩展.pdf · P31",
        "original": "// 原 PPT 第 31 页（参考包路径：cn.sdu.java.classObject.passByValue.DataType_Reference_NotModified）\n// （ClassRoom 类定义同上：class ClassRoom { String blackBoard; }）\npublic class WithoutPrint_DataType_Reference_NotModified {\n\n    public static void main(String[] args) {\n        WithoutPrint_DataType_Reference_NotModified dtr = new WithoutPrint_DataType_Reference_NotModified();\n        ClassRoom room_105_TuDong = new ClassRoom();\n        room_105_TuDong.blackBoard = \"高等数学考试信息\";\n        ClassRoom room_105_TuXi = new ClassRoom();\n        // ==========预设条件==========\n        // Print room_105_TuDong directly 相当于用 room_105_TuDong.toString() 先转换为字符串，\n        // 会打印对象所属类名@hashCode(十六进制)      // 用 .hashCode() 转换为十进制\n        // 用 hashCode 模拟内存地址，此处 hashCode 为十进制\n        System.out.println(\"print    原始 -->\" + room_105_TuDong + \"(十六进制)\");\n        System.out.println(\"hashCode()转换 -->\" + room_105_TuDong.hashCode() + \"(十进制)\");\n        // ==========预设条件验证==========不同对象 hashCode(十进制)不同\n        System.out.println(\"对象 room_105_TuDong 的hashCode是\" + room_105_TuDong.hashCode());\n        System.out.println(\"对象 room_105_TuXi   的hashCode是\" + room_105_TuXi.hashCode());\n\n        System.out.println(\"对象 room_105_TuDong 的黑板内容是*****\" + room_105_TuDong.blackBoard + \"*****\");\n        // ref1.writeOnBlackBoard(\"student Jack\", room_105_TuDong, \"Java考试信息\");\n        dtr.writeOnBlackBoard(\"student Jack\", room_105_TuXi, \"Java考试信息\"); // 走错到图西\n\n        System.out.println(\"对象 room_105_TuDong 的hashCode是\" + room_105_TuDong.hashCode());\n        System.out.println(\"对象 room_105_TuXi   的hashCode是\" + room_105_TuXi.hashCode());\n        System.out.println(\"对象 room_105_TuDong 的黑板内容是*****\" + room_105_TuDong.blackBoard + \"*****\");\n        System.out.println(\"对象 room_105_TuXi   的黑板内容是*****\" + room_105_TuXi.blackBoard + \"*****\");\n    }\n\n    public void writeOnBlackBoard(String stu, ClassRoom room_ToWrite, String newBlackBoardContent) {\n        System.out.println(\"对象 room_ToWrite 的hashCode是\" + room_ToWrite.hashCode());\n        room_ToWrite.blackBoard = newBlackBoardContent;\n        System.out.println(\"对象 room_ToWrite 的黑板内容已修改为*****\" + newBlackBoardContent + \"*****\");\n    }\n}",
        "output": "=== 1. toString() 十六进制与 hashCode() 十进制完全对应 ===\n  调用前 tuDong.toString()   = TraceRoom@〈十六进制哈希〉 | hashCode十进制=〈随对象变化〉 | 十六进制=〈随对象变化〉\n  方法内部新 room.toString() = TraceRoom@〈十六进制哈希〉 | hashCode十进制=〈随对象变化〉 | 十六进制=〈随对象变化〉\n  调用后 tuDong.name=图东 105, board=空白黑板\n\n=== 2. 经典陷阱：swapFailed 无法交换调用方引用 ===\n  swapFailed 后：tuDong 仍是 图东 105，tuXi 仍是 图西 201",
        "deterministic": false,
        "outputNote": "对象哈希值随运行变化，已用占位符替代。",
        "lineNotes": [
          {
            "from": 13,
            "to": 15,
            "text": "默认 toString 使用类名、@ 和 hashCode 的十六进制形式；哈希值不代表对象地址，也不保证唯一。"
          },
          {
            "from": 19,
            "to": 22,
            "text": "swapFailed 仅交换局部形参，调用方的 tuDong 与 tuXi 仍保持原来的引用。"
          }
        ],
        "relatedIds": [
          "ch02-passbyvalue",
          "ch03-run-process",
          "ch03-ref-pass"
        ]
      },
      {
        "id": "ch03-equals",
        "lessonTitle": "引用相等与 equals 的实现",
        "lessonPages": "P35, P38–40",
        "section": "3.3 · P35, P38",
        "title": "对象引用共享陷阱与重写 equals()",
        "path": "PPT示例/ch03_面向对象扩展/EqualsOverrideDemo.java",
        "tags": [
          "equals 重写",
          "引用相等",
          "Object"
        ],
        "summary": "比较复制引用和创建两个内容相同的 PersonEq 实例。",
        "points": [
          "alias 与 xiaoGang 指向同一对象，通过其中一个修改性别，另一个也能看到。",
          "p1 和 p2 是不同对象，== 为 false；按三个字段比较，equals 为 true。"
        ],
        "pitfall": "本例假设 name 非空，仅演示 equals。应用于哈希集合时还需同步重写 hashCode。",
        "relatedFiles": [],
        "kind": "runnable",
        "modified": true,
        "modNote": "合并引用共享与 equals 示例，修正 @override、geName 及括号错误，改用 PersonEq。",
        "sourceNote": "3.3、面向对象应用扩展.pdf · P35, P38",
        "original": "public class Human {\n    private String name;\n    private char gender;\n    private int height;\n\n    public String getName() {\n        return this.name;\n    }\n    // ……\n}\n\n// 创建两个不同对象的错误用法（示意置于 Human 类内可访问 gender，或改用 setter）：\nHuman xiaoGang = new Human();\nHuman xiaoFang = xiaoGang; // ✖ 对象复制？错！只是多了一个指向同一对象的引用\nxiaoGang.gender = 'M';\nxiaoFang.gender = 'F';     // 同一个堆对象的 gender 被改为 'F'！\n\n// 调用方式如下：\nif (xiaoFang == xiaoGang) {\n    // true\n} else {\n    // false\n}\n\npublic class Human {\n    private String name;\n    private char gender;\n    private int height;\n\n    public String getName() {\n        return this.name;\n    }\n\n    @override\n    public boolean equals(Object obj) {\n        if (obj == null) {\n            return false;\n        } else {\n            if (this == obj)\n                return true;\n            if (this.getClass() == obj.getClass()) {\n                // 属于同一类型\n                Human u = (Human) obj; // 因为 obj 默认是 Object 类型\n\n                if (this.geName().equals(u.getName() && this.gender == u.gender && this.height == u.height) {\n                    return true;\n                } else {\n                    return false;\n                }\n            } else {\n                return false;\n            } // end of else\n        } // end of outer else\n    } // end of equals\n} // end of class",
        "output": "修改 alias 后，xiaoGang.gender 也变成了：F\np1 == p2（是否同一对象）：false\np1.equals(p2)（比内容）：true",
        "deterministic": true,
        "lineNotes": [
          {
            "from": 33,
            "to": 36,
            "text": "alias 与 xiaoGang 指向同一对象，通过其中一个修改性别，另一个也能看到。"
          },
          {
            "from": 39,
            "to": 42,
            "text": "p1 和 p2 是不同对象，== 为 false；按三个字段比较，equals 为 true。"
          }
        ],
        "relatedIds": [
          "ch03-equals-hashcode",
          "ch03-string-pool"
        ]
      },
      {
        "id": "ch03-equals-hashcode",
        "partOf": "ch03-equals",
        "section": "3.3 · P38-40",
        "kind": "runnable",
        "title": "String.equals 逐字符比较与散列表约定",
        "path": "PPT示例/ch03_面向对象扩展/EqualsHashCodeContractDemo.java",
        "tags": [
          "Objects.equals",
          "hashCode 契约",
          "HashSet 去重"
        ],
        "summary": "P39 先比较引用，再检查类型、长度和每个字符。P40 提出相等对象的 hashCode 约定；运行版后面的集合实验是补充。",
        "points": [
          "若 equals 为 true，hashCode 必须相同，反向不成立。",
          "只重写 equals 可能使两个相等对象进入不同的桶，导致去重失败。",
          "参数为具体类的 equals 是重载，无法替代 equals(Object)。",
          "模拟循环先比较长度，再逐个比较字符。"
        ],
        "pitfall": "P40 将 hashCode 误拼为 hasCode。集合反例的大小不是语言保证，不要把某次运行的结果当作固定值。",
        "relatedFiles": [],
        "modified": true,
        "modNote": "在课堂源码基础上补上集合对照；用可运行循环模拟旧版 String.equals 的逐字符比较。",
        "sourceNote": "3.3、面向对象应用扩展.pdf · P38-40",
        "original": "@Override\npublic boolean equals(Object obj) {\n    if (this == obj) return true;\n    if (obj == null || this.getClass() != obj.getClass()) return false;\n    Human other = (Human) obj;\n    return this.gender == other.gender\n            && this.height == other.height\n            && java.util.Objects.equals(this.name, other.name);\n}\n\n@Override\npublic int hashCode() {\n    return java.util.Objects.hash(name, gender, height);\n}\n\n// 忠实还原原 PPT 第 39 页（早期 JDK 6 源码风格，含 count 与 offset）\npublic boolean equals(Object anObject) {\n    if (this == anObject) {\n        return true;\n    }\n    if (anObject instanceof String) {\n        String anotherString = (String) anObject;\n        int n = count;\n        if (n == anotherString.count) {\n            char v1[] = value;\n            char v2[] = anotherString.value;\n            int i = offset;\n            int j = anotherString.offset;\n            while (n– != 0) {\n                if (v1[i++] != v2[j++])\n                    return false;\n            } // end while\n            return true;\n        } // end if\n\n    return false;\n} // end equals",
        "output": "1) Objects.equals(null安全): p1.equals(p2) = true\n   契约验证 hashCode 相等: true\n2) [陷阱] 仅重写 equals 放入 HashSet，size = 2（本应为 1！）\n   [规范] 同时重写 equals+hashCode，size = 1（成功去重）\n3) [陷阱] 重载 equals(Person) 而非重写 equals(Object)：\n   list.contains(new PersonOverloadEquals(\"小刚\")) = false（仍走 Object.equals，返回 false！）\n   向上转型为 Object 调用 equals(objRef) = false（返回 false！务必加 @Override 防写错签名！）\n4) 模拟 String.equals(\"Java\", \"Java\") = true\n   模拟 String.equals(\"Java\", \"Javb\") = false",
        "deterministic": false,
        "outputNote": "反例依赖对象哈希，集合大小并非固定。",
        "lineNotes": [
          {
            "from": 29,
            "to": 42,
            "text": "若 equals 为 true，hashCode 必须相同，反向不成立。"
          },
          {
            "from": 56,
            "to": 74,
            "text": "模拟循环先比较长度，再逐个比较字符。"
          },
          {
            "from": 84,
            "to": 92,
            "text": "只重写 equals 可能使两个相等对象进入不同的桶，导致去重失败。"
          },
          {
            "from": 94,
            "to": 102,
            "text": "参数为具体类的 equals 是重载，无法替代 equals(Object)。"
          }
        ],
        "relatedIds": [
          "ch03-equals",
          "ch03-string-pool"
        ]
      },
      {
        "id": "ch03-applet-qualified",
        "section": "3.4 · P10-11",
        "title": "全限定类名与两种 import 写法",
        "path": "PPT示例/ch03_4_p10_qualified/AppletEx.java",
        "tags": [
          "全限定类名",
          "import",
          "包"
        ],
        "summary": "对照直接写包名、导入一个类和按需导入同包类型三种写法。",
        "points": [
          "第一行明确导入 Date，第二行允许按需引用 java.util 里的其他公开类型。两种 import 可以分别尝试。",
          "父类写作 java.applet.Applet，不需要再导入 Applet。",
          "today 使用全限定名；copy 用简单类名。二者的运行时类型相同。"
        ],
        "pitfall": "import java.util.* 不会递归导入子包。示例沿用 JDK 8 的 Applet 类型，只运行静态入口，不创建图形组件。",
        "relatedFiles": [],
        "kind": "runnable",
        "sourceNote": "3.4、包.pdf · P10-11",
        "original": "// 示例 (1)：继承指定包中的类（直接写全限定类名）\npublic class AppletEx extends java.applet.Applet {\n    // ...\n}\n\n// 示例 (2)：直接通过全限定名声明并创建对象\njava.util.Date today = new java.util.Date();\n\nimport java.util.Date; // import可以引入某个特定的类\nimport java.util.*;    // import也可以引入包中的所有类",
        "output": "java.util.Date\ntrue",
        "deterministic": true,
        "lineNotes": [
          {
            "from": 1,
            "to": 2,
            "text": "第一行明确导入 Date，第二行允许按需引用 java.util 里的其他公开类型。两种 import 可以分别尝试。"
          },
          {
            "from": 4,
            "to": 4,
            "text": "父类写作 java.applet.Applet，不需要再导入 Applet。"
          },
          {
            "from": 6,
            "to": 9,
            "text": "today 使用全限定名；copy 用简单类名。二者的运行时类型相同。"
          }
        ],
        "relatedIds": [
          "ch03-err12-two-date",
          "ch03-pkg-date"
        ],
        "modified": true,
        "modNote": "合并 P10 的两个片段与 P11 的两条导入语句，补上 main 并比较两个 Date 实例的类型。"
      },
      {
        "id": "ch03-err12-two-date",
        "partOf": "ch03-pkg-date",
        "section": "3.4 · P13",
        "kind": "error",
        "title": "[挑错] PPT TwoDate：双通配符导入 Date 歧义报错",
        "path": "PPT示例/挑错练习/err12_two_date_ambiguous/TwoDateAmbiguousError.java",
        "tags": [
          "编译报错",
          "ambiguous",
          "同名冲突"
        ],
        "summary": "检查两个通配符导入与未限定类名 Date 的关系。",
        "points": [
          "两个包中都存在名为 Date 的类，编译器无法决定采用哪一个。",
          "两种修复法：① 补写显式单类导入 import java.util.Date; ② 代码中写全限定名 java.util.Date。"
        ],
        "pitfall": "按提示加上单类导入或全限定名后即可立刻编译运行！",
        "relatedFiles": [],
        "modified": true,
        "sourceNote": "3.4、包.pdf · P13",
        "original": "// 原 PPT 示例（见 TwoDate.java，第 13 页）\nimport java.util.*;\nimport java.sql.*;\n\nDate today; // ✖ 编译错误：reference to Date is ambiguous（对 Date 的引用不明确）",
        "challenge": "import java.util.*;\nimport java.sql.*;\n\npublic class TwoDateAmbiguousError {\n    public static void main(String[] args) {\n        Date today = new Date();\n        System.out.println(today.getClass().getName());\n    }\n}\n",
        "solution": "import java.util.*;\nimport java.sql.*;\n\npublic class TwoDateAmbiguousError {\n    public static void main(String[] args) {\n        java.util.Date today = new java.util.Date();\n        System.out.println(today.getClass().getName());\n    }\n}\n",
        "solutionOutput": "java.util.Date",
        "deterministic": false,
        "output": "TwoDateAmbiguousError.java:12: 错误: 对Date的引用不明确\nTwoDateAmbiguousError.java:12: 错误: 对Date的引用不明确",
        "modNote": "在 P13 的 import 和 Date 声明外补上入口、实例化及输出。",
        "lineNotes": [
          {
            "from": 3,
            "to": 4,
            "text": "两个包中都存在名为 Date 的类，编译器无法决定采用哪一个。"
          },
          {
            "from": 12,
            "to": 12,
            "text": "两种修复法：① 补写显式单类导入 import java.util.Date; ② 代码中写全限定名 java.util.Date。"
          }
        ],
        "relatedIds": [
          "ch03-pkg-date",
          "ch03-static-import-utils",
          "ch03-applet-qualified"
        ],
        "conceptCount": 1,
        "hints": [
          "两个包里有没有同名的 Date？",
          "指定一个完整类名，注意无参构造器所属的包。"
        ],
        "outputNote": "原例首次编译的诊断摘要。javac 可能先报告语法问题，修复后才会继续检查其他错误。"
      },
      {
        "id": "ch03-pkg-date",
        "lessonTitle": "同名 Date 的冲突与消歧",
        "section": "3.4 · P13-17",
        "title": "同名类冲突解决与静态导入",
        "path": "PPT示例/ch03_包/TwoDateAndStaticImportDemo.java",
        "tags": [
          "import",
          "同名类冲突",
          "import static"
        ],
        "summary": "解决 java.util.Date 与 java.sql.Date 同名问题，再用静态导入简化 Math.sqrt 调用。",
        "points": [
          "当两个通配符包（java.util.* 和 java.sql.*）都有 Date 时，直接写 Date 会因歧义编译失败。",
          "解法 1：补一条精确导入 import java.util.Date;；解法 2：同时用到两个 Date 时直接写全限定名。",
          "静态导入 Math.sqrt 后可以直接调用 sqrt(25)；这里的 twice 是当前类定义的方法。"
        ],
        "pitfall": "import java.util.* 只会导入 util 这一层的类，不会递归导入子包！",
        "relatedFiles": [],
        "kind": "runnable",
        "modified": true,
        "modNote": "合并：合并 P13-15 TwoDate 两种消歧方案与 Math.sqrt 静态导入",
        "sourceNote": "3.4、包.pdf · P13-17",
        "original": "import java.util.*;\nimport java.sql.*;\nimport java.util.Date; // 显式指明使用 java.util.Date\n\nDate today; // ✔ 编译通过\n\njava.util.Date utilDate = new java.util.Date();\njava.sql.Date sqlDate = new java.sql.Date(utilDate.getTime());\n\n// 原 PPT 简记语法：import static packagename;\n// 标准完整写法：\nimport static 包名.类名.静态成员名;\nimport static 包名.类名.*;",
        "output": "java.util.Date：Sat Dec 12 21:13:31 GMT+08:00 2026\njava.sql.Date ：2026-12-12\n静态导入 sqrt(25) = 5.0\ntwice(\"pizza\") = pizzapizza",
        "deterministic": false,
        "outputNote": "日期时间和时区以实际运行环境为准。",
        "lineNotes": [
          {
            "from": 1,
            "to": 2,
            "text": "当两个通配符包（java.util.* 和 java.sql.*）都有 Date 时，直接写 Date 会因歧义编译失败。"
          },
          {
            "from": 3,
            "to": 4,
            "text": "解法 1：补一条精确导入 import java.util.Date;；解法 2：同时用到两个 Date 时直接写全限定名。"
          },
          {
            "from": 17,
            "to": 17,
            "text": "静态导入 Math.sqrt 后可以直接调用 sqrt(25)；这里的 twice 是当前类定义的方法。"
          }
        ],
        "relatedIds": [
          "ch03-err12-two-date",
          "ch03-static-import-utils",
          "ch03-applet-qualified"
        ]
      },
      {
        "id": "ch03-static-import-utils",
        "section": "3.4 · P17",
        "kind": "runnable",
        "title": "真实跨包静态导入（utils.Repetition.twice）",
        "path": "PPT示例/ch03_包/src/demo/StaticImportExample.java",
        "tags": [
          "import static",
          "跨包工具类",
          "PPT 真题"
        ],
        "summary": "通过 import static utils.Repetition.twice; 跨包静态导入，直接调用 twice(\"pizza\")。",
        "points": [
          "Repetition.java 位于 utils 包下，StaticImportExample.java 位于 demo 包下。",
          "使用 import static 导入静态方法后，调用处无需写类名前缀。"
        ],
        "pitfall": "静态导入需要先写类型名，再写成员名或 *。直接写 import static utils.*; 不能导入包内所有静态方法。",
        "relatedFiles": [
          "PPT示例/ch03_包/src/utils/Repetition.java"
        ],
        "modified": true,
        "sourceNote": "3.4、包.pdf · P17",
        "original": "// 文件 1: utils/Repetition.java\npackage utils;\npublic class Repetition{\n    public static String twice(String s){\n        return s+s;\n    }\n}\n\n// 文件 2: Example.java（原 PPT 题目代码）\n//insert code here\npublic class Example{\n    public static void main(String[] args)\n        System.out.println(twice(\"pizza\"));\n    }\n}",
        "output": "import static utils.Repetition.twice -> pizzapizza",
        "deterministic": true,
        "modNote": "补上原题缺失的左花括号和静态导入，增加 demo 包并更改主类名。",
        "lineNotes": [
          {
            "from": 1,
            "to": 4,
            "text": "Repetition.java 位于 utils 包下，StaticImportExample.java 位于 demo 包下。"
          },
          {
            "from": 7,
            "to": 9,
            "text": "使用 import static 导入静态方法后，调用处无需写类名前缀。"
          }
        ],
        "relatedIds": [
          "ch03-err12-two-date",
          "ch03-pkg-date"
        ]
      },
      {
        "id": "ch03-cake-standalone",
        "partOf": "ch03-pkg-cake",
        "section": "3.4 · P25",
        "kind": "runnable",
        "title": "带包独立类的全限定类名运行（mycake.CakeStandalone）",
        "path": "PPT示例/ch03_包/src/mycake/CakeStandalone.java",
        "tags": [
          "package",
          "包权限类",
          "全限定名"
        ],
        "summary": "演示不加 public 的带包类也能独立包含 main()，运行时必须使用全限定类名 mycake.CakeStandalone。",
        "points": [
          "源码按包名放在 src/mycake 下，方便工具查找。",
          "运行时让类路径指向 mycake 目录的上一级，使用全限定类名 mycake.CakeStandalone；不要求从固定工作目录启动。"
        ],
        "pitfall": "本工作台已自动识别 src/ 根目录与 package，直接点运行即可成功。",
        "relatedFiles": [],
        "modified": true,
        "sourceNote": "3.4、包.pdf · P25",
        "original": "package mycake;\nclass Cake{\n    void f(){\n        System.out.println(\"Cake.f()\");\n    }\n    public static void main(String[] args){\n        Cake c=new Cake();\n        c.f();\n    }\n}",
        "output": "mycake.CakeStandalone：带包类必须以全限定类名运行！",
        "deterministic": true,
        "modNote": "把 Cake 改名为 CakeStandalone，保留 mycake 包和独立入口，避免同包类名冲突。",
        "lineNotes": [
          {
            "from": 1,
            "to": 5,
            "text": "源码按包名放在 src/mycake 下，方便工具查找。"
          },
          {
            "from": 5,
            "to": 8,
            "text": "运行时让类路径指向 mycake 目录的上一级，使用全限定类名 mycake.CakeStandalone；不要求从固定工作目录启动。"
          }
        ],
        "relatedIds": [
          "ch03-pkg-cake"
        ]
      },
      {
        "id": "ch03-pkg-cake",
        "lessonTitle": "带包运行与跨包调用：Cake 和 Pie",
        "section": "3.4 · P25, P28",
        "title": "跨包调用：mycake 调用 mypie.Pie",
        "path": "PPT示例/ch03_包/src/mycake/CakeAndPie.java",
        "tags": [
          "package",
          "跨包 import",
          "访问权限"
        ],
        "summary": "对应 PPT 3.4 P25 & P28：在 mycake 包中导入并调用另一个包 mypie 里的 public class Pie。",
        "points": [
          "package 声明应在 import 和类型声明之前，允许文件开头有注释或空行。",
          "跨包访问类时，目标类 Pie 及其方法 f() 必须是 public 修饰，否则包外不可见。",
          "点击运行会自动通过 -sourcepath 跨包找到并联合编译 mypie/Pie.java！"
        ],
        "pitfall": "去掉 Pie 的 public 后，该类只有包内访问权限，mycake 无法导入。",
        "relatedFiles": [
          "PPT示例/ch03_包/src/mypie/Pie.java"
        ],
        "kind": "runnable",
        "modified": true,
        "sourceNote": "3.4、包.pdf · P25, P28",
        "original": "// Cake 相关定义（位于 mycake 包，注意 Cake 与 f() 均为缺省权限！）\npackage mycake;\nimport mypie.Pie;\nclass Cake{\n    void f(){\n        System.out.println(\"Cake.f()\");\n    }\n}\n\n// Pie.java（位于 mypie 包，public 权限跨包可见）\npackage mypie;\npublic class Pie{\n    public void f(){\n        System.out.println(\"Pie.f()\");\n    }\n}\n\n// CakeAndPie.java（原 PPT 给出主类代码）\npublic class CakeAndPie{\n    public static void main(String[] args){\n        Cake c=new Cake();\n        c.f();\n        Pie p=new Pie();\n        p.f();\n    }\n}",
        "output": "Cake.f() 来自 mycake 包\nPie.f() 来自 mypie 包（public 跨包可见）",
        "deterministic": true,
        "modNote": "将课件中的包示例组织为 mycake、mypie 下的源文件，补齐导入和包声明。",
        "lineNotes": [
          {
            "from": 1,
            "to": 3,
            "text": "package 声明应在 import 和类型声明之前，允许文件开头有注释或空行。"
          },
          {
            "from": 13,
            "to": 17,
            "text": "点击运行会自动通过 -sourcepath 跨包找到并联合编译 mypie/Pie.java！"
          },
          {
            "from": 16,
            "to": 17,
            "text": "跨包访问类时，目标类 Pie 及其方法 f() 必须是 public 修饰，否则包外不可见。"
          }
        ],
        "relatedIds": [
          "ch03-cake-standalone"
        ]
      }
    ]
  },
  {
    "id": "ch04",
    "title": "第 4 章 · 抽象类与接口",
    "subtitle": "4.1 - 4.2 abstract、interface 与多态设计",
    "examples": [
      {
        "id": "ch04-err14-void-tostring",
        "lessonTitle": "Animal：抽象方法与 toString 签名",
        "section": "4.1 · P12, P17",
        "kind": "error",
        "title": "[挑错] Animal 的 toString 声明",
        "path": "PPT示例/挑错练习/err14_animal_void_tostring/AnimalVoidToStringError.java",
        "tags": [
          "编译报错",
          "PPT 勘误",
          "Object.toString"
        ],
        "summary": "检查 BrokenAnimal 的无参 toString 与继承自 Object 的方法是否兼容。",
        "points": [
          "所有类默认继承 java.lang.Object，Object 已定义 public String toString()。",
          "子类中定义同签名但返回 void 的 toString() 既不是合法重写也不是合法重载，必然编译报错！"
        ],
        "pitfall": "修复方式 1：改为 public String toString()；修复方式 2：改名为 showInfo()。",
        "relatedFiles": [],
        "modified": true,
        "sourceNote": "4.1、抽象类和接口-抽象类.pdf · P12, P17",
        "original": "abstract class Animal {\n    private String name;                        // 成员变量定义\n    private int age;\n    public Animal() {   }\n    public Animal(String name, int age) {\n        this.name = name;\n        this.age = age;\n    }                                           // 构造方法定义\n    public abstract void makeSound();           // 抽象方法定义\n    public void toString()                      // 实例方法定义（⚠️ 注意：原 PPT 此处会编译报错，见下方勘误！）\n    { System.out.println(name + \"now age is\" + age); }\n}\n\nabstract class Animal{\n    abstract void makeSound();\n    public void toString(){ /* ..信息... */ } // 注：同 p12，合法编译需改为 public String toString()\n}\nclass Cat extends Animal{\n    void makeSound()\n    { /* ........ */ }\n}\nclass Dog extends Animal{\n    void makeSound()\n    { /* ........ */ }\n}",
        "challenge": "abstract class BrokenAnimal {\n    protected String name;\n    public BrokenAnimal(String name) { this.name = name; }\n    public abstract void makeSound();\n\n    public void toString() {\n        System.out.println(\"name = \" + name);\n    }\n}\n\nclass BrokenCat extends BrokenAnimal {\n    public BrokenCat(String name) { super(name); }\n    @Override\n    public void makeSound() { System.out.println(\"喵喵\"); }\n}\n\npublic class AnimalVoidToStringError {\n    public static void main(String[] args) {\n        BrokenAnimal c = new BrokenCat(\"小橘\");\n        c.makeSound();\n    }\n}\n",
        "solution": "abstract class BrokenAnimal {\n    protected String name;\n    public BrokenAnimal(String name) { this.name = name; }\n    public abstract void makeSound();\n\n    @Override\n    public String toString() {\n        return \"name = \" + name;\n    }\n}\n\nclass BrokenCat extends BrokenAnimal {\n    public BrokenCat(String name) { super(name); }\n    @Override\n    public void makeSound() { System.out.println(\"喵喵\"); }\n}\n\npublic class AnimalVoidToStringError {\n    public static void main(String[] args) {\n        BrokenAnimal c = new BrokenCat(\"小橘\");\n        System.out.println(c);\n        c.makeSound();\n    }\n}\n",
        "solutionOutput": "name = 小橘\n喵喵",
        "deterministic": false,
        "output": "AnimalVoidToStringError.java:11: 错误: BrokenAnimal中的toString()无法覆盖Object中的toString()",
        "modNote": "沿用课件错误签名，改名为 BrokenAnimal、BrokenCat，补上实现与入口。",
        "lineNotes": [
          {
            "from": 3,
            "to": 3,
            "text": "所有类默认继承 java.lang.Object，Object 已定义 public String toString()。"
          },
          {
            "from": 11,
            "to": 13,
            "text": "子类中定义同签名但返回 void 的 toString() 既不是合法重写也不是合法重载，必然编译报错！"
          }
        ],
        "relatedIds": [
          "ch04-animal-fixed"
        ],
        "conceptCount": 1,
        "hints": [
          "查看 Object 中同名无参方法的返回类型。",
          "若要保留 toString 名字，返回一个字符串，在调用处打印。"
        ],
        "outputNote": "原例首次编译的诊断摘要。javac 可能先报告语法问题，修复后才会继续检查其他错误。"
      },
      {
        "id": "ch04-animal-fixed",
        "partOf": "ch04-err14-void-tostring",
        "section": "4.1 · P12-17",
        "kind": "runnable",
        "title": "抽象类 Animal 勘误修复版与三大进阶特性",
        "path": "PPT示例/ch04_抽象类与接口/AnimalAbstractFixedDemo.java",
        "tags": [
          "abstract",
          "toString 勘误",
          "匿名内部类"
        ],
        "summary": "比较返回字符串与直接打印信息两种做法，观察抽象类如何继承具体类，以及匿名子类如何实例化。",
        "points": [
          "修正原 PPT 的 void toString() 冲突：要么返回 String 重写 Object.toString()，要么改名为 showInfo()。",
          "抽象类可以继承普通具体类（LivingBeing），也可以一个抽象方法都不含（仅禁止直接 new）。",
          "new ZeroAbstractMethodBase() {} 本质是现场创建匿名子类并实例化，并非直接 new 抽象类！"
        ],
        "pitfall": "匿名子类的实例不是抽象类本身的直接实例。",
        "relatedFiles": [],
        "modified": true,
        "modNote": "勘误与扩充：修正原 PPT void toString()，并扩充零抽象方法抽象类、继承普通类与匿名内部类实例化",
        "sourceNote": "4.1、抽象类和接口-抽象类.pdf · P12-17",
        "original": "abstract class Animal {\n    private String name;                        // 成员变量定义\n    private int age;\n    public Animal() {   }\n    public Animal(String name, int age) {\n        this.name = name;\n        this.age = age;\n    }                                           // 构造方法定义\n    public abstract void makeSound();           // 抽象方法定义\n    public void toString()                      // 实例方法定义（⚠️ 注意：原 PPT 此处会编译报错，见下方勘误！）\n    { System.out.println(name + \"now age is\" + age); }\n}\n\nabstract class Animal{\n    abstract void makeSound();\n    public void toString(){ /* ..信息... */ } // 注：同 p12，合法编译需改为 public String toString()\n}\nclass Cat extends Animal{\n    void makeSound()\n    { /* ........ */ }\n}\nclass Dog extends Animal{\n    void makeSound()\n    { /* ........ */ }\n}\n\nabstract class Animal {\n    public abstract void makeSound();\n\n    @Override\n    public String toString() {\n        return \"我是一只动物\";\n    }\n}\n\nclass Cat extends Animal {\n    @Override\n    public void makeSound() {\n        System.out.println(\"喵喵喵~\");\n    }\n}\n\nclass Dog extends Animal {\n    @Override\n    public void makeSound() {\n        System.out.println(\"汪汪汪!\");\n    }\n}",
        "output": "  LivingBeing: 呼吸氧气\n  showInfo -> Animal{name='橘猫'}\n  橘猫：喵喵喵\n  LivingBeing: 呼吸氧气\n  showInfo -> Animal{name='柴犬'}\n  柴犬：汪汪汪\n  我是含 0 个抽象方法的抽象类（需子类或匿名内部类实例化）",
        "deterministic": true,
        "lineNotes": [
          {
            "from": 9,
            "to": 12,
            "text": "抽象类可以继承普通具体类（LivingBeing），也可以一个抽象方法都不含（仅禁止直接 new）。"
          },
          {
            "from": 15,
            "to": 22,
            "text": "修正原 PPT 的 void toString() 冲突：要么返回 String 重写 Object.toString()，要么改名为 showInfo()。"
          },
          {
            "from": 52,
            "to": 54,
            "text": "new ZeroAbstractMethodBase() {} 本质是现场创建匿名子类并实例化，并非直接 new 抽象类！"
          }
        ],
        "relatedIds": [
          "ch04-err14-void-tostring"
        ]
      },
      {
        "id": "ch04-abstract-figure",
        "lessonTitle": "Figure：面积计算与新增周长要求",
        "section": "4.1 · P19-22",
        "title": "抽象类：Figure / Circle / Triangle",
        "path": "PPT示例/ch04_抽象类与接口/FigureAbstractDemo.java",
        "tags": [
          "abstract",
          "模板方法",
          "海伦公式"
        ],
        "summary": "对应 PPT 4.1 P19-21 AbstractDemo：抽象父类 Figure 约定抽象方法 area() 并封装公共 print()，由圆形与三角形各自实现面积计算。",
        "points": [
          "abstract class Figure 不能被直接 new，但可以有构造器（供子类 super(...) 调用）和普通成员方法 print()。",
          "print() 里调用了 this.area()：具体执行哪个面积公式，在运行时根据子类对象（Circle/Triangle）动态决定！",
          "所有非抽象子类必须实现父类的全部抽象方法，否则编译报错（起到强制规范作用）。"
        ],
        "pitfall": "P21 的字段写作 boo，却在构造器中写 return bool；即使统一拼写，构造器仍不能返回值。area 最后的 return 0 也不可达。 P22 变更：在 Figure 中加入 abstract double perimeter(); 后，Circle 和 Triangle 如果仍是具体类，就都要实现 perimeter()。Animal 新增 followme() 也是同一条规则。",
        "relatedFiles": [],
        "kind": "runnable",
        "modified": true,
        "sourceNote": "4.1、抽象类和接口-抽象类.pdf · P19-22",
        "original": "abstract class Figure{\n    abstract double area();\n    public void print(){ /* ..输出面积... */ }\n}\nclass Circle extends Figure{\n    double area()\n    { /* ........ */ }\n}\nclass Triangle extends Figure{\n    double area()\n    { /* ........ */ }\n}\n\nabstract class Figure\n{\n    private String shape;\n    public Figure(String shape)\n    { this.shape=shape; }\n    public abstract double area();\n    public void print()\n    {   System.out.println(this.shape+\"面积为:\"+this.area());\n    }\n}\n\nclass Circle extends Figure\n{\n    double r;\n    Circle(double r)\n    {   super(\"圆形\");\n        this.r=r;\n    }\n    public double area()\n    {   return(3.14*r*r);\n    }\n}\n\nclass Triangle extends Figure {\n    double sideA,sideB,sideC;\n    boolean boo;\n    Triangle(double a,double b,double c)\n    {   super(\"三角形\");\n        sideA=a;    sideB=b;    sideC=c;\n        if(a+b>c&&a+c>b&&c+b>a)   {\n            System.out.println(\"我是一个三角形\");\n            boo=true;\n        }\n        else {\n            System.out.println(\"我不是一个三角形\");\n            boo=false;\n        }\n        return bool;\n    }\n    public double area() {\n        if(boo){\n            double p=(sideA+sideB+sideC)/2.0;\n            double area=Math.sqrt(p*(p-sideA)*(p-sideB)*(p-sideC)) ;\n            return area;\n        }\n        else {\n            System.out.println(\"不是一个三角形,不能计算面积\");\n            return 0;\n        }\n        return 0;\n    }\n}//end of class Triangle\n\nclass AbstractDemo\n{\n    public static void main(String[ ] args)\n    {\n        Figure mycircle=new Circle(2);\n        mycircle.print();\n        Figure mytriangle=new Triangle(3,4,5);\n        mytriangle.print();\n    }\n}",
        "output": "圆形 面积为：12.56\n三边构成合法三角形\n三角形 面积为：6.00",
        "deterministic": true,
        "modNote": "合并 P19–21 示例，去掉构造器的 return bool 及 area 尾部不可达的 return，补齐演示程序。",
        "lineNotes": [
          {
            "from": 1,
            "to": 8,
            "text": "abstract class Figure 不能被直接 new，但可以有构造器（供子类 super(...) 调用）和普通成员方法 print()。"
          },
          {
            "from": 10,
            "to": 12,
            "text": "print() 里调用了 this.area()：具体执行哪个面积公式，在运行时根据子类对象（Circle/Triangle）动态决定！"
          },
          {
            "from": 15,
            "to": 55,
            "text": "所有非抽象子类必须实现父类的全部抽象方法，否则编译报错（起到强制规范作用）。"
          }
        ],
        "relatedIds": [
          "ch04-err15-triangle-bugs"
        ]
      },
      {
        "id": "ch04-err15-triangle-bugs",
        "partOf": "ch04-abstract-figure",
        "section": "4.1 · P21",
        "kind": "error",
        "title": "[挑错] Triangle 构造器与面积计算",
        "path": "PPT示例/挑错练习/err15_triangle_ppt_bugs/TrianglePptBugsError.java",
        "tags": [
          "编译报错",
          "构造器 return",
          "unreachable"
        ],
        "summary": "检查构造方法和面积方法的返回语句。修复后用边长 3、4、5 验证。",
        "points": [
          "课件的字段是 boo，返回处却写 bool；练习先统一拼写，突出构造器不能带值返回。",
          "area 的两个分支都已返回，后续 return 0 不可达。"
        ],
        "pitfall": "先修构造器再编译，才可能看到下一条不可达语句的诊断。",
        "relatedFiles": [],
        "modified": true,
        "sourceNote": "4.1、抽象类和接口-抽象类.pdf · P21",
        "original": "class Triangle extends Figure {\n    double sideA,sideB,sideC;\n    boolean boo;\n    Triangle(double a,double b,double c)\n    {   super(\"三角形\");\n        sideA=a;    sideB=b;    sideC=c;\n        if(a+b>c&&a+c>b&&c+b>a)   {\n            System.out.println(\"我是一个三角形\");\n            boo=true;\n        }\n        else {\n            System.out.println(\"我不是一个三角形\");\n            boo=false;\n        }\n        return bool;\n    }\n    public double area() {\n        if(boo){\n            double p=(sideA+sideB+sideC)/2.0;\n            double area=Math.sqrt(p*(p-sideA)*(p-sideB)*(p-sideC)) ;\n            return area;\n        }\n        else {\n            System.out.println(\"不是一个三角形,不能计算面积\");\n            return 0;\n        }\n        return 0;\n    }\n}//end of class Triangle",
        "challenge": "public class TrianglePptBugsError {\n    double a, b, c;\n\n    public TrianglePptBugsError(double a, double b, double c) {\n        boolean bool = (a + b > c && a + c > b && b + c > a);\n        this.a = a;\n        this.b = b;\n        this.c = c;\n        return bool;\n    }\n\n    public double area() {\n        if (a + b > c && a + c > b && b + c > a) {\n            double p = (a + b + c) / 2.0;\n            return Math.sqrt(p * (p - a) * (p - b) * (p - c));\n        } else {\n            return -1;\n        }\n        return 0;\n    }\n\n    public static void main(String[] args) {\n        TrianglePptBugsError t = new TrianglePptBugsError(3, 4, 5);\n        System.out.println(\"面积 = \" + t.area());\n    }\n}\n",
        "solution": "public class TrianglePptBugsError {\n    double a, b, c;\n\n    public TrianglePptBugsError(double a, double b, double c) {\n        this.a = a;\n        this.b = b;\n        this.c = c;\n    }\n\n    public double area() {\n        if (a + b > c && a + c > b && b + c > a) {\n            double p = (a + b + c) / 2.0;\n            return Math.sqrt(p * (p - a) * (p - b) * (p - c));\n        } else {\n            return -1;\n        }\n    }\n\n    public static void main(String[] args) {\n        TrianglePptBugsError t = new TrianglePptBugsError(3, 4, 5);\n        System.out.println(\"面积 = \" + t.area());\n    }\n}\n",
        "solutionOutput": "面积 = 6.0",
        "deterministic": false,
        "output": "TrianglePptBugsError.java:12: 错误: 不兼容的类型: 意外的返回值",
        "modNote": "把 Triangle 拆成独立题目，统一 boo/bool 拼写，保留两处 return 错误；无效三角形返回值改为 -1。",
        "lineNotes": [
          {
            "from": 7,
            "to": 12,
            "text": "课件的字段是 boo，返回处却写 bool；练习先统一拼写，突出构造器不能带值返回。"
          },
          {
            "from": 16,
            "to": 23,
            "text": "area 的两个分支都已返回，后续 return 0 不可达。"
          }
        ],
        "relatedIds": [
          "ch04-abstract-figure"
        ],
        "conceptCount": 2,
        "hints": [
          "比较构造器与普通方法的返回规则。",
          "构造器不能返回值；area 的两个分支都返回后，末行还有机会执行吗？"
        ],
        "outputNote": "原例首次编译的诊断摘要。javac 可能先报告语法问题，修复后才会继续检查其他错误。"
      },
      {
        "id": "ch04-programmer-computer",
        "section": "4.1 · P23",
        "kind": "runnable",
        "title": "面向抽象父类编程（WorkComputer）",
        "path": "PPT示例/ch04_抽象类与接口/ProgrammerComputerDemo.java",
        "tags": [
          "面向抽象编程",
          "需求升级",
          "解耦"
        ],
        "summary": "Programmer 持抽象父类 WorkComputer 引用，新增 print() 契约后 PC 与 Server 各自实现，调用方零改动。",
        "points": [
          "Programmer.operateComputer() 只需调用 c.compute() 与 c.print()，无需关心传入的是 PC 还是 Server。",
          "抽象类把“必须实现的新需求”提升到编译期强制校验，防止遗漏。"
        ],
        "pitfall": "WorkPC 是 WorkComputer 的子类；Programmer 持有一个 WorkComputer 字段。后者才是对象持有关系。",
        "relatedFiles": [],
        "modified": true,
        "sourceNote": "4.1、抽象类和接口-抽象类.pdf · P23",
        "original": "public void operateComputer()\n{\n    c.compute();\n    c.print();\n}",
        "output": "前端/实验同学 开始工作：\n  PC 正在本地运行 IntelliJ / Java Playground...\n  PC 正在通过桌面打印机输出实验报告...\n后端运维工程师 开始工作：\n  Server 正在集群节点上高并发计算...\n  Server 正在输出系统审计日志...",
        "deterministic": true,
        "modNote": "由课件类图与 operateComputer 片段补齐实现，使用 WorkComputer、WorkPC 和 WorkServer。",
        "lineNotes": [
          {
            "from": 2,
            "to": 5,
            "text": "抽象类把“必须实现的新需求”提升到编译期强制校验，防止遗漏。"
          },
          {
            "from": 30,
            "to": 33,
            "text": "Programmer.operateComputer() 只需调用 c.compute() 与 c.print()，无需关心传入的是 PC 还是 Server。"
          }
        ],
        "relatedIds": [
          "ch04-computer-combo"
        ]
      },
      {
        "id": "ch04-sellable",
        "section": "4.2 · P18, P22",
        "title": "接口定义与实现（Sellable / JavaBook）",
        "path": "PPT示例/ch04_抽象类与接口/SellableBookDemo.java",
        "tags": [
          "interface",
          "implements",
          "契约规范"
        ],
        "summary": "对应 PPT 4.2 P18 & P22：定义商品可出售标准接口 Sellable，并用 JavaBook 类实现全部规范方法。",
        "points": [
          "接口中的抽象方法默认就是 public abstract，可以省略修饰符。",
          "实现类 JavaBook 通过 implements Sellable 承诺实现全部方法，且实现方法必须显式写 public（权限不能比接口更小）。",
          "Sellable book = new JavaBook() 让调用方通过接口访问商品信息。"
        ],
        "pitfall": "忘记给实现类里的方法加 public 是最常见的接口实现编译报错！ P17 的问题：接口不能声明构造器。P46 的问题：类实现接口用 implements，接口继承接口才用 extends。",
        "relatedFiles": [],
        "kind": "runnable",
        "modified": true,
        "sourceNote": "4.2、抽象类和接口-接口.pdf · P18, P22",
        "original": "// Sellable.java---------产品可出售标准的接口\npublic interface Sellable\n{\n    String getUnits();\n    double getPriceUnit();\n    int getAmount();\n    double getWeight();\n}\n\n// JavaBook.java----编程语言书类\npublic class JavaBook implements Sellable{\n    public String getUnits()\n    {    return \"Each\";}\n    public double getPriceUnit()\n    {   return 39.95;}\n    public int getAmount()\n    {    return 30;  }\n    public double getWeight()\n    {   return 4.5;}\n}",
        "output": "计价单位：本\n单价：39.95 元\n库存：30，总重：4.5 kg\n库存总价：1198.50 元",
        "deterministic": true,
        "modNote": "合并两个文件并增加 main；将计价单位 Each 改为“本”，增加库存总价计算。",
        "lineNotes": [
          {
            "from": 1,
            "to": 6,
            "text": "接口中的抽象方法默认就是 public abstract，可以省略修饰符。"
          },
          {
            "from": 8,
            "to": 19,
            "text": "实现类 JavaBook 通过 implements Sellable 承诺实现全部方法，且实现方法必须显式写 public（权限不能比接口更小）。"
          },
          {
            "from": 24,
            "to": 27,
            "text": "Sellable book = new JavaBook() 让调用方通过接口访问商品信息。"
          }
        ],
        "relatedIds": [
          "ch04-usb-default"
        ]
      },
      {
        "id": "ch04-usb-default",
        "section": "4.2 · P26, P29-30",
        "title": "接口多态（USB）与 Java 8 默认方法",
        "path": "PPT示例/ch04_抽象类与接口/UsbPolymorphismDemo.java",
        "tags": [
          "接口多态",
          "USB",
          "Java 8 default"
        ],
        "summary": "对应 PPT 4.2 P26 & P29-30：用 USB 接口连接 U 盘和打印机展示接口多态，并演示 Java 8 接口的 default 与 static 方法。",
        "points": [
          "接口多态三要素：接口实现 + 方法实现 + 接口引用指向实现类对象（USB u = new USBDisk()）。",
          "Java 8 起接口允许写 default 默认方法（实现类可直接继承使用，也可按需重写）和 static 静态工具方法。",
          "电脑主机只依赖 USB 接口，插 U 盘还是打印机完全无感切换！"
        ],
        "pitfall": "Java 8 接口的 static 方法只能通过“接口名.方法名()”调用，不能通过实现类对象调用。",
        "relatedFiles": [],
        "kind": "runnable",
        "modified": true,
        "modNote": "合并：合并 P26 USB 接口多态与 P29-30 Java 8 default/static 方法",
        "sourceNote": "4.2、抽象类和接口-接口.pdf · P26, P29-30",
        "original": "// ==================== 2. 接口多态 ====================\npublic interface USB {\n    public void connect() ;\n    public void disconnect() ;\n}\npublic class USBdisk implements USB {\n    public void connect(){ /* …… */ }    // 注：实现接口方法必须加 public\n    public void disconnect(){ /* …… */ }\n}\npublic class USBPrinter implements USB {\n    public void connect(){ /* …… */ }\n    public void disconnect(){ /* …… */ }\n}\n// 调用（接口引用指向实现类对象）：\nUSBdisk ud = new USBdisk();\nUSBPrinter up = new USBPrinter();\nUSB u = ud;\nu.connect();\nu.disconnect();\n\n// 文件 1：Test.java\npublic interface Test{\n    //常量\n    // 抽象方法\n    // 非抽象方法\n    default void mymethod(){ /* …… */ }\n    //静态方法\n    public static void staticMethod(){ /* …… */ }\n}\n\n// 文件 2：A.java\npublic class A implements Test{\n    //可以不重写实现mymethod\n}\n\n// 文件 3：MainTest.java\npublic class MainTest{\n    public static void main(String[] s){\n        A a=new A();\n        a.mymethod();\n        // 补充：接口静态方法只能通过接口名调用，不能通过实现类或对象调用！\n        Test.staticMethod(); // ✔ 合法（a.staticMethod() 和 A.staticMethod() 均编译报错！）\n    }\n}",
        "output": "=== USB 通用接口协议 3.0 ===\nU 盘已接入，开始读取数据...\n  [USB 规范] 支持即插即用（default 方法）\nU 盘安全弹出。\nUSB 打印机已连接，准备打印文档...\n  [USB 规范] 支持即插即用（default 方法）\nUSB 打印机已断开。",
        "deterministic": true,
        "lineNotes": [
          {
            "from": 6,
            "to": 13,
            "text": "Java 8 起接口允许写 default 默认方法（实现类可直接继承使用，也可按需重写）和 static 静态工具方法。"
          },
          {
            "from": 33,
            "to": 36,
            "text": "电脑主机只依赖 USB 接口，插 U 盘还是打印机完全无感切换！"
          },
          {
            "from": 41,
            "to": 44,
            "text": "接口多态三要素：接口实现 + 方法实现 + 接口引用指向实现类对象（USB u = new USBDisk()）。"
          }
        ],
        "relatedIds": [
          "ch04-sellable",
          "ch04-usb-stage2",
          "ch04-computer-combo",
          "ch04-type-interface-polymorphism"
        ]
      },
      {
        "id": "ch04-type-interface-polymorphism",
        "section": "4.2 · P26",
        "title": "对照类型多态与接口多态（Animal / USB）",
        "path": "PPT示例/ch04_2_p26_compare/PolymorphismComparison.java",
        "tags": [
          "继承",
          "接口",
          "多态"
        ],
        "summary": "课件左侧用 Animal 引用 Dog 和 Cat，右侧用 USB 引用两种设备。对照两边如何选择实际调用的方法。",
        "points": [
          "Dog 和 Cat 继承 Animal，各自实现 makeSound。",
          "USBdisk 和 USBPrinter 实现同一接口，都要公开实现 connect 和 disconnect。",
          "a 先引用 Dog 再引用 Cat。同一句 a.makeSound() 分别调用不同实现。",
          "u 先引用 USBdisk 再引用 USBPrinter；同一组连接和断开操作交给不同设备。"
        ],
        "pitfall": "左侧用 extends 继承类，右侧用 implements 实现接口，两种引用都可指向满足约定的具体对象。",
        "relatedFiles": [],
        "kind": "runnable",
        "sourceNote": "4.2、抽象类和接口-接口.pdf · P26",
        "original": "// ==================== 1. 类型多态（继承多态） ====================\npublic abstract class Animal {\n    public abstract void makeSound();\n}\npublic class Dog extends Animal {\n    public void makeSound(){ /* …… */ }\n}\npublic class Cat extends Animal {\n    public void makeSound(){ /* …… */ }\n}\n// 调用（父类引用指向子类对象）：\nDog d = new Dog();\nCat c = new Cat();\nAnimal a = d;\na.makeSound();\n\n// ==================== 2. 接口多态 ====================\npublic interface USB {\n    public void connect() ;\n    public void disconnect() ;\n}\npublic class USBdisk implements USB {\n    public void connect(){ /* …… */ }    // 注：实现接口方法必须加 public\n    public void disconnect(){ /* …… */ }\n}\npublic class USBPrinter implements USB {\n    public void connect(){ /* …… */ }\n    public void disconnect(){ /* …… */ }\n}\n// 调用（接口引用指向实现类对象）：\nUSBdisk ud = new USBdisk();\nUSBPrinter up = new USBPrinter();\nUSB u = ud;\nu.connect();\nu.disconnect();",
        "output": "小狗：汪汪\n小猫：喵喵\nU 盘连接\nU 盘断开\n打印机连接\n打印机断开",
        "deterministic": true,
        "lineNotes": [
          {
            "from": 1,
            "to": 9,
            "text": "Dog 和 Cat 继承 Animal，各自实现 makeSound。"
          },
          {
            "from": 11,
            "to": 22,
            "text": "USBdisk 和 USBPrinter 实现同一接口，都要公开实现 connect 和 disconnect。"
          },
          {
            "from": 26,
            "to": 31,
            "text": "a 先引用 Dog 再引用 Cat。同一句 a.makeSound() 分别调用不同实现。"
          },
          {
            "from": 33,
            "to": 40,
            "text": "u 先引用 USBdisk 再引用 USBPrinter；同一组连接和断开操作交给不同设备。"
          }
        ],
        "relatedIds": [
          "ch03-polymorphism",
          "ch04-usb-default"
        ],
        "modified": true,
        "modNote": "合并 P26 左右两组片段，仅保留入口类 public；补全方法体并增加 Cat 和 USBPrinter 的调用。"
      },
      {
        "id": "ch04-usb-stage2",
        "section": "4.2 · P27-28",
        "kind": "runnable",
        "title": "抽象类实现接口：主机和外设分别调用 connect",
        "path": "PPT示例/ch04_抽象类与接口/UsbComputerStage2Demo.java",
        "tags": [
          "抽象类 implements 接口",
          "双重多态",
          "getSimpleName"
        ],
        "summary": "主机和外设都遵循 Stage2USB，各自响应连接和断开操作。",
        "points": [
          "抽象类 Stage2Computer 可把接口方法留给具体子类 Stage2PC。",
          "plugin 先让主机连接，再连接和断开外设，最后断开主机。"
        ],
        "pitfall": "this 与 usbDevice 分别指向主机和外设，两个 connect 调用的接收者不同。",
        "relatedFiles": [],
        "modified": true,
        "sourceNote": "4.2、抽象类和接口-接口.pdf · P27-28",
        "original": "// 电脑可以插入USB接口类设备（向上转型）\n// 只有符合USB接口的标准的对象才可以plugin，即只有实现这个接口的类所创建的对象才能作为参数传入。\npublic void plugin(USB usbDevice){\n    String usbDeviceType = usbDevice.getClass().getSimpleName();\n    usbDevice.connect() ;\n    System.out.println(\"...............\"+usbDeviceType+\"已就绪，进行功能操作......\") ;\n    usbDevice.disconnect() ;\n    System.out.println();\n}\n\npublic static void main(String[] args) {\n    Computer computer1 = new Computer_PC();\n    USB usb1 = new USBdisk();\n    computer1.plugin(usb1);\n    computer1.plugin(new USBPrinter());\n}\n\n// 1. USB.java —— 定义 USB 标准接口\npublic interface USB {\n    public void connect() ;    // USB设备连接母机\n    public void disconnect() ; // USB设备断连母机\n}\n\n// 2. Computer.java —— 抽象类实现 USB 接口（抽象类实现接口时可以不实现接口的方法！）\npublic abstract class Computer implements USB {\n    // 电脑可以插入USB接口类设备（向上转型）\n    // 只有符合USB接口的标准的类的对象（即只有实现这个接口的类的对象），才能作为参数传入\n    public void plugin(USB usbDevice){\n        String usbDeviceType = usbDevice.getClass().getSimpleName();\n        System.out.println();\n        this.connect();            // 主机（母口）识别设备\n        usbDevice.connect() ;      // 外设（公口）接入：接口多态！\n        System.out.println(usbDeviceType+\"已就绪，进行功能操作...\");\n        usbDevice.disconnect() ;   // 外设断开：接口多态！\n        this.disconnect();         // 主机弹出设备\n        System.out.println();\n    }\n}\n\n// 3. Computer_PC.java —— 具体子类实现来自抽象父类未完成的 USB 方法\npublic class Computer_PC extends Computer {\n    @Override\n    public void connect() {\n        System.out.println(\"===== 识别到USB设备插入，开始对接 =====\");\n    }\n\n    @Override\n    public void disconnect() {\n        System.out.println(\"===== USB设备已弹出，等待拔出 =====\");\n    }\n}\n\n// 4. USBdisk.java —— 外设实现类\npublic class USBdisk implements USB {\n    public void connect(){\n        System.out.println(\"----- U盘对接成功......转入待命......\");\n    }\n\n    public void disconnect(){\n        System.out.println(\"----- U盘对接断开......通知Computer......\");\n    }\n}\n\n// 5. USBPrinter.java —— 外设实现类\npublic class USBPrinter implements USB {\n    public void connect(){\n        System.out.println(\"----- 打印机对接成功......转入待命......\");\n    }\n\n    public void disconnect(){\n        System.out.println(\"----- 打印机对接断开......通知Computer......\");\n    }\n}\n\n// 6. Test.java —— 测试类\npublic class Test {\n    public static void main(String[] args) {\n        Computer computer1 = new Computer_PC();\n        computer1.plugin(new USBdisk());\n        computer1.plugin(new USBPrinter());\n    }\n}",
        "output": ">>> 检测到外设类型：Stage2USBDisk\n  [PC 主机] USB 接口供电并建立通道\n    [U盘] 挂载盘符，准备读写实验资料\n    [U盘] 安全弹出，数据同步完成\n  [PC 主机] 释放 USB 通道并断电\n\n>>> 检测到外设类型：Stage2USBPrinter\n  [PC 主机] USB 接口供电并建立通道\n    [打印机] 联机就绪，开始打印试卷\n    [打印机] 打印结束，断开连接\n  [PC 主机] 释放 USB 通道并断电",
        "deterministic": true,
        "modNote": "把课件各文件合并并使用 Stage2 前缀，补全设备连接与断开过程。",
        "lineNotes": [
          {
            "from": 9,
            "to": 10,
            "text": "抽象类 Stage2Computer 可把接口方法留给具体子类 Stage2PC。"
          },
          {
            "from": 13,
            "to": 17,
            "text": "plugin 先让主机连接，再连接和断开外设，最后断开主机。"
          }
        ],
        "relatedIds": [
          "ch04-usb-default",
          "ch04-computer-combo"
        ]
      },
      {
        "id": "ch04-interface-chain",
        "section": "4.2 · P35",
        "kind": "runnable",
        "title": "接口继承链（ChainA 到 ChainD）",
        "path": "PPT示例/ch04_抽象类与接口/InterfaceChainDemo.java",
        "tags": [
          "接口继承链",
          "implements",
          "向上转型"
        ],
        "summary": "ChainE 实现 ChainD，需满足从 ChainA 到 ChainD 的所有抽象方法要求。",
        "points": [
          "接口继承使用 extends 关键字，子接口会累积继承整条祖先链上的所有抽象方法与常量。",
          "实现类对象 E 可以向上转型为链上任意一层父接口（如 ChainA refA = e;）。"
        ],
        "pitfall": "不要混淆：接口与接口之间用 extends，类与接口之间才用 implements。",
        "relatedFiles": [],
        "modified": true,
        "sourceNote": "4.2、抽象类和接口-接口.pdf · P35",
        "original": "interface A{\n    int a=1;\n    void showA( );\n}\ninterface B extends A{\n    int b=2;\n    void showB( );\n}\ninterface C extends B{\n    int c=3;\n    void showC( );\n}\ninterface D extends C{\n    int d=4;\n    void showD( );\n}\nclass E implements D{\n    int e=0;\n    public void showA(){System.out.println(\"a=\"+a);}\n    public void showB(){System.out.println(\"b=\"+b);}\n    public void showC(){System.out.println(\"c=\"+c);}\n    public void showD(){System.out.println(\"d=\"+d);}\n    public void showE(){System.out.println(\"e=\"+e);}\n}\nclass Test{\n    public static void main(String args[ ]) {\n        E e=new E();\n        e.showA( );\n        e.showB( );\n        e.showC( );\n        e.showD( );\n        e.showE( );\n    }\n}",
        "output": "实现顶层接口 ChainA.showA()\n实现第二层接口 ChainB.showB()\n实现第三层接口 ChainC.showC()\n实现底层接口 ChainD.showD()\n向上转型为顶层接口 ChainA 调用：\n实现顶层接口 ChainA.showA()",
        "deterministic": true,
        "modNote": "使用 Chain 前缀，调整字段及输出，加入向上转型示例。",
        "lineNotes": [
          {
            "from": 2,
            "to": 5,
            "text": "接口继承使用 extends 关键字，子接口会累积继承整条祖先链上的所有抽象方法与常量。"
          },
          {
            "from": 24,
            "to": 26,
            "text": "实现类对象 E 可以向上转型为链上任意一层父接口（如 ChainA refA = e;）。"
          }
        ],
        "relatedIds": [
          "ch04-multi-inherit"
        ]
      },
      {
        "id": "ch04-multi-inherit",
        "section": "4.2 · P38",
        "title": "接口多继承与类多实现（IA、IB、IC、ID 与 ImplE）",
        "path": "PPT示例/ch04_抽象类与接口/InterfaceMultiInheritDemo.java",
        "tags": [
          "接口多继承",
          "多实现",
          "接口常量"
        ],
        "summary": "对应 PPT 4.2 P35 & P38：演示 Java 类虽只能单继承，但接口支持多继承（interface C extends A, B），类也支持多实现（class E implements C, D）。",
        "points": [
          "接口里定义的字段默认自带 public static final 修饰符（即全局常量，如 a=1, b=2）。",
          "interface IC extends IA, IB 一次性聚合多个父接口的全部方法约定。",
          "class ImplE implements IC, ID 必须把 IA、IB、IC、ID 四个接口的方法全部实现完毕。"
        ],
        "pitfall": "区分关键词：类继承类用 extends（单继承）；接口继承接口也用 extends（可多继承）；类实现接口用 implements（可多实现）。",
        "relatedFiles": [],
        "kind": "runnable",
        "modified": true,
        "sourceNote": "4.2、抽象类和接口-接口.pdf · P38",
        "original": "interface A{\n    int a=1;\n    void showA( );\n}\ninterface B{\n    int b=2;\n    void showB( );\n}\ninterface C extends A,B{\n    int c=3;\n    void showC( );\n}\ninterface D{\n    int d=4;\n    void showD( );\n}\nclass E implements C,D{\n    int e=0;\n    public void showA(){System.out.println(\"a=\"+a);}\n    public void showB(){System.out.println(\"b=\"+b);}\n    public void showC(){System.out.println(\"c=\"+c);}\n    public void showD(){System.out.println(\"d=\"+d);}\n    public void showE(){System.out.println(\"e=\"+e);}\n}\nclass Test{\n    public static void main(String args[ ]) {\n        E e=new E();\n        e.showA( );\n        e.showB( );\n        e.showC( );\n        e.showD( );\n        e.showE( );\n    }\n}",
        "output": "a = 1\nb = 2\nc = 3\nd = 4\ne = 5",
        "deterministic": true,
        "modNote": "将 A 等接口改名为 IA 等，类 E 改名为 ImplE，补齐入口和输出。",
        "lineNotes": [
          {
            "from": 1,
            "to": 8,
            "text": "接口里定义的字段默认自带 public static final 修饰符（即全局常量，如 a=1, b=2）。"
          },
          {
            "from": 12,
            "to": 14,
            "text": "interface IC extends IA, IB 一次性聚合多个父接口的全部方法约定。"
          },
          {
            "from": 23,
            "to": 28,
            "text": "class ImplE implements IC, ID 必须把 IA、IB、IC、ID 四个接口的方法全部实现完毕。"
          }
        ],
        "relatedIds": [
          "ch04-interface-chain"
        ]
      },
      {
        "id": "ch04-computer-combo",
        "section": "4.2 · P45",
        "title": "继承抽象类并实现接口（ComputerPC / RackServer）",
        "path": "PPT示例/ch04_抽象类与接口/ComputerUsbComboDemo.java",
        "tags": [
          "extends + implements",
          "架构设计",
          "按需扩展"
        ],
        "summary": "ComputerPC 和 RackServer 都继承 AbstractComputer，只有前者实现 UsbCapable。",
        "points": [
          "继承父类复用 model 字段，两类分别重写 compute。",
          "实现接口使 ComputerPC 也属于 UsbCapable 类型，可用该接口调用 plugUsb。"
        ],
        "pitfall": "同时声明父类和接口时，extends 在 implements 之前。",
        "relatedFiles": [],
        "kind": "runnable",
        "modified": true,
        "sourceNote": "4.2、抽象类和接口-接口.pdf · P45",
        "original": "// ---类声明（可选部分全有的语法格式）：\n// [<修饰符>] class <类名> [extends <超类名>] [implements <接口名>]\n\npublic class Computer_PC extends Computer implements USB {\n    //可选部分全有的类声明结构\n}",
        "output": "ThinkCentre（台式 PC）正在运行日常办公与编程任务\nThinkCentre 已通过 USB 接入外设：机械键盘\nPowerEdge R750（机架服务器）正在处理高并发云端请求",
        "deterministic": true,
        "modNote": "由课件的类图和 Computer_PC 声明补齐抽象类、接口、两种机型和测试入口。",
        "lineNotes": [
          {
            "from": 1,
            "to": 8,
            "text": "继承父类复用 model 字段，两类分别重写 compute。"
          },
          {
            "from": 16,
            "to": 29,
            "text": "实现接口使 ComputerPC 也属于 UsbCapable 类型，可用该接口调用 plugUsb。"
          }
        ],
        "relatedIds": [
          "ch04-programmer-computer",
          "ch04-usb-stage2",
          "ch04-usb-default"
        ]
      }
    ]
  }
];
})();
