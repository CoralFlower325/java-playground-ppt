public class GcdDoWhileDemo {
    public static void main(String[] args) {
        int a = 12;
        int b = 18;
        int k = 0;

        System.out.print("gcd(" + a + ", " + b + ") = ");
        do {
            k = a % b;
            a = b;
            b = k;
        } while (k != 0); // 先做运算，判断在后

        System.out.println(a);
    }
}
