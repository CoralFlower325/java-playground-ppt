public class NullPointerExceptionDemo {
    public static void main(String[] args) {
        try {
            String s=null;
            boolean eq=s.equals("");
            System.out.println("正常结束");
        } catch (NullPointerException e) {
            System.out.println(e);
        }
    }
}
