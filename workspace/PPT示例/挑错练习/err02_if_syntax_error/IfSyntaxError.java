// 【挑错练习 02 · 第 2.2 章】PPT 2.2 P13 原题：找出 if-else 代码中的 3 处语法错误并改正
// 来源：PPT 2.2 · P13
public class IfSyntaxError {
    public static void main(String[] args) {
        int i = 2, j = 6, m = 10;

        // ❌ 下面这行有 3 处经典错误：
        //   1) i = 3 是赋值而不是相等判断 i == 3（且 = 优先级低导致 int 与 boolean 做 ||）
        //   2) if(...) 后面缺语句体就直接写 else
        //   3) else 后面不能直接跟条件 (i < 4)，必须写成 else if (i < 4)
        if (i = 3 || 5 >= j) else (i < 4) {
            m = m + 3;
        }

        // ✅ 修复参考：
        // if (i == 3 || 5 >= j) {
        //     System.out.println("命中第一分支");
        // } else if (i < 4) {
        //     m = m + 3;
        // }
        System.out.println("m = " + m);
    }
}
