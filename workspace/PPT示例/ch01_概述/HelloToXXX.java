// PPT 1.2 P45：main(String args[]) 命令行参数示例
// 在命令行或 Eclipse Run Configurations -> Arguments 中传入参数时，args 会自动接收它们
public class HelloToXXX {
    public static void main(String args[]) {
        System.out.println("=== 1. 实际命令行 args 调用 ===");
        greet(args);

        System.out.println("\n=== 2. 模拟传入参数 {\"张三\", \"Java\", \"SDU\"} ===");
        String[] demoArgs = {"张三", "Java", "SDU"};
        greet(demoArgs);
    }

    public static void greet(String[] args) {
        if (args.length == 0) {
            System.out.println("Hello!");
        } else {
            for (int i = 0; i < args.length; i++) {
                System.out.println("Hello " + args[i] + "!");
            }
        }
    }
}
