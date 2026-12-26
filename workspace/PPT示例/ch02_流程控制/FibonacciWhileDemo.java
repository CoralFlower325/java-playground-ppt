public class FibonacciWhileDemo {
    public static void main(String[] args) {
        final int MAX = 20;
        int i = 0; // F0
        int j = 1; // F1
        int k = 0;

        System.out.println("前 " + MAX + " 项 Fibonacci 序列（每次前进两步）：");
        while (k < MAX) {
            System.out.println(" " + i + " " + j);
            i = i + j; // F2 = F0 + F1
            j = i + j; // F3 = F2 + F1
            k = k + 2;
        }
    }
}
