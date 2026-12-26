public class StaticBlockDemo {
    static {
        System.out.println("① Printing in static block（类初始化时仅执行一次）");
    }

    public StaticBlockDemo() {
        System.out.println("② Printing in StaticBlockDemo constructor（每次 new 都执行）");
    }

    public static void main(String[] args) {
        System.out.println("--- 准备创建 s1 ---");
        StaticBlockDemo s1 = new StaticBlockDemo();
        System.out.println("--- 准备创建 s2 ---");
        StaticBlockDemo s2 = new StaticBlockDemo();
    }
}
