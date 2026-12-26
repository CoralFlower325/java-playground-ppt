// 【挑错练习 08 · 第 3.1 章】PPT 3.1 课堂思考题：顶层类不能使用 private 修饰！
// 来源：PPT 3.1 · P28
// 规则：顶层类（外部类）只允许 public 或缺省（包访问权限），只有内部类才能用 private/protected
private class PrivateTopClassError { // ❌ 修复参考：将 private 改为 public 或去掉修饰符
    public static void main(String[] args) {
        System.out.println("将 private 改为 public 后即可编译运行！");
    }
}
