// 【挑错练习 04 · 第 2.2 章】PPT 2.2 P22 原题：for 循环多余分号与变量未声明错误
// 来源：PPT 2.2 · P22
public class ForSemicolonError {
    public static void main(String[] args) {
        // ❌ 错误 1：i 未声明类型
        // ❌ 错误 2：for(...) 末尾多写了分号 ; 导致循环体变成空语句，后面的 i += 2 根本不在循环内！
        for (i = 2; i <= 100; i++);
            i += 2;

        // ✅ 修复参考：
        // int sum = 0;
        // for (int i = 2; i <= 100; i += 2) {
        //     sum += i;
        // }
        // System.out.println("2~100 偶数和 = " + sum);
    }
}
