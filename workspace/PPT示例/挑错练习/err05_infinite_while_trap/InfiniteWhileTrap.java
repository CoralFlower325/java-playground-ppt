// 【运行时陷阱 05 · 第 2.2 章】PPT 2.2 P28：忘记更新循环变量导致 while 死循环！
// 来源：PPT 2.2 · P28
// 提示：点击「运行」会真实触发死循环；请点击顶部红色「停止」按钮终止，或补上 i++ 修复！
public class InfiniteWhileTrap {
    public static void main(String[] args) {
        int i = 1, n = 10, s = 0;
        System.out.println("即将进入 PPT 2.2 P28 经典死循环（未更新 i，请点顶栏「停止」或修复代码加 i++）...");
        long count = 0;
        while (i < n) {
            s = s + i;
            // ❌ 缺少 i++; 导致 i 永远是 1，条件 i < 10 永远为 true！
            count++;
            if (count % 50_000_000L == 0) {
                System.out.println("仍在死循环中... 已空转 " + count + " 次，i 仍等于 " + i);
            }
        }
        System.out.println("循环结束（修复后才会到达这里）：s = " + s);
    }
}
