public class FactorialForDemo {
    public static void main(String[] args) {
        long jiecheng = 1;
        for (int i = 10; i >= 1; i--) {
            jiecheng = jiecheng * i;
        }
        System.out.println("10 的阶乘是：" + jiecheng);
    }
}
