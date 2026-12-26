// 【挑错练习 10 · 第 3.2 章】PPT 3.2 原题 TestStatic：static 禁止修饰局部变量 + 静态方法禁访实例成员
// 来源：PPT 3.2 · P12
public class TestStaticError {
    String instanceName = "我是实例变量";

    public void show() {
        // ❌ 错误 1：Java 不允许在方法内声明 static 局部变量（与 C/C++ 不同！）
        static int myinner = 125;
        System.out.println(myinner);
    }

    public static void main(String[] args) {
        // ❌ 错误 2：静态方法内不能直接访问非静态成员变量（也不存在 this 引用）
        System.out.println(instanceName);
    }
}
