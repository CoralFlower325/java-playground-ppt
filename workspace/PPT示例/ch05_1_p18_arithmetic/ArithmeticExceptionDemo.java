public class ArithmeticExceptionDemo {
    public static void main(String[] args) {
        try {
            System.out.println(5/0);
            System.out.println("正常结束");
        } catch (ArithmeticException e) {
            System.out.println(e);
        }
    }
}
