public class StringIndexOutOfBoundsExceptionDemo {
    public static void main(String[] args) {
        try {
            String s="hello"; char c=s.charAt(6);
            System.out.println("正常结束");
        } catch (StringIndexOutOfBoundsException e) {
            System.out.println(e);
        }
    }
}
