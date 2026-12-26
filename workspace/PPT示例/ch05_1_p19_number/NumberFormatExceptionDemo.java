public class NumberFormatExceptionDemo {
    public static void main(String[] args) {
        try {
            int i= Integer.parseInt("ab3");
            System.out.println("正常结束");
        } catch (NumberFormatException e) {
            System.out.println(e);
        }
    }
}
