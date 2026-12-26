// 【挑错练习 07 · 第 2.2 章】PPT 2.2 P39–P40 SCJP 数组声明 7 题原题（逐字还原）！
// 来源：PPT 2.2 · P39-40
// 观察左侧实时红线：7 条声明里哪 3 条报错、哪 4 条合法？把错误的 3 条修好再运行！
public class ScjpArrayDeclError {
    public static void main(String[] args) {
        int iArray1[10];                     // ❌ 错误 1：声明数组变量时禁止在 [] 中写长度！
        int iArray2[];                       // ✅ 合法（仅声明数组引用）
        int iArray3[] = new int[10];         // ✅ 合法
        int iArray4[10] = new int[10];       // ❌ 错误 2：左侧声明的 [10] 非法！
        int[] iArray5 = new int[10];         // ✅ 合法
        int iArray6[] = new int[];           // ❌ 错误 3：new int[] 既没指定长度也没给初始元素！
        int iArray7[] = null;                // ✅ 合法（数组是引用类型，可赋 null！）

        iArray2 = new int[]{1, 2};
        System.out.println("全部 7 条声明均已修复：iArray2=" + iArray2.length
                + ", iArray3=" + iArray3.length
                + ", iArray5=" + iArray5.length
                + ", iArray7=" + iArray7);
    }
}
