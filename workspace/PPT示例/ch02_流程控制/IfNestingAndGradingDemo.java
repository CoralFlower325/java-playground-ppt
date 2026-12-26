// PPT 2.2 P12–P16：嵌套 if 与悬空 else 就近配对、常见错误修正、3 档与 5 档字符分级
public class IfNestingAndGradingDemo {
    public static void main(String[] args) {
        // 1. 嵌套 if 与悬空 else 就近配对（PPT 2.2 P12）
        System.out.println("=== 1. 悬空 else 就近配对（1~15） ===");
        for (int n = 1; n <= 15; n++) {
            if (n % 3 == 0)
                if (n % 5 == 0)
                    System.out.println("  " + n + "：同时被 3 和 5 整除");
                else
                    // 此 else 永远与最近的未配对 if(n % 5 == 0) 配对，与缩进无关！
                    System.out.println("  " + n + "：被 3 整除，但不能被 5 整除");
        }

        // 2. PPT 2.2 P13 错题改正后的正确写法
        int i = 2, j = 6, m = 10;
        if (i == 3 || 5 >= j) {
            System.out.println("\n2) 命中第一分支");
        } else if (i < 4) {
            m = m + 3;
            System.out.println("\n2) 命中 else if(i < 4)，m 更新为 " + m);
        }

        // 3. PPT 2.2 P16 引入 switch 的动机：3 档与 5 档 char 分级
        char s = 'C';
        System.out.println("\n=== 3. 3 档与 5 档分级（引出 switch） ===");
        if (s == 'A') System.out.println("  3档评价：优秀");
        else if (s == 'B') System.out.println("  3档评价：良好");
        else System.out.println("  3档评价：其他");

        if (s == 'A') System.out.println("  5档评价：90-100");
        else if (s == 'B') System.out.println("  5档评价：80-89");
        else if (s == 'C') System.out.println("  5档评价：70-79");
        else if (s == 'D') System.out.println("  5档评价：60-69");
        else System.out.println("  5档评价：不及格");
    }
}
