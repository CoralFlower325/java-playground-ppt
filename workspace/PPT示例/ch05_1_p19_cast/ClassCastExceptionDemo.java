public class ClassCastExceptionDemo {
    public static void main(String[] args) {
        try {
            Object obj=new Object(); String s=(String)obj;
            System.out.println("正常结束");
        } catch (ClassCastException e) {
            System.out.println(e);
        }
    }
}
