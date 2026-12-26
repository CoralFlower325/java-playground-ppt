// PPT 3.2 P23：改编自 ClassInitialTrigger：类初始化与静态块触发时机
public class ClassInitialTriggerDemo {
    static {
        System.out.println("1) [static 静态代码块] 执行！（在 main() 第一行之前触发）");
    }

    public ClassInitialTriggerDemo() {
        System.out.println("3) [构造器] new 对象时执行（静态块不会再次触发）");
    }

    public static void main(String[] args) {
        // 即使 main 方法里还没对本类做任何 new 操作，JVM 启动 main 时就已主动初始化本类
        System.out.println("2) [main 方法] 首行执行完成（此时尚未 new 对象）");
        new ClassInitialTriggerDemo();
        new ClassInitialTriggerDemo();
    }
}
