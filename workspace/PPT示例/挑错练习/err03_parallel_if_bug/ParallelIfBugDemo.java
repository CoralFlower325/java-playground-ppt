// 【逻辑陷阱 03 · 第 2.2 章】PPT 2.2 P14：并列多个 if 导致 95 分同时打印「优/良/中/及格」！
// 来源：PPT 2.2 · P14
public class ParallelIfBugDemo {
    public static void main(String[] args) {
        int score = 95;
        System.out.println("=== ❌ 错误写法：4 个并列 if（score = " + score + "） ===");
        if (score >= 90) System.out.println("优");
        if (score >= 80) System.out.println("良");
        if (score >= 70) System.out.println("中");
        if (score >= 60) System.out.println("及格");
        else System.out.println("不及格"); // 注意：此 else 只与最后一个 if(score>=60) 配对！

        System.out.println("\n=== ✅ 修复写法：使用互斥的 else if 阶梯 ===");
        if (score >= 90) System.out.println("优");
        else if (score >= 80) System.out.println("良");
        else if (score >= 70) System.out.println("中");
        else if (score >= 60) System.out.println("及格");
        else System.out.println("不及格");
    }
}
