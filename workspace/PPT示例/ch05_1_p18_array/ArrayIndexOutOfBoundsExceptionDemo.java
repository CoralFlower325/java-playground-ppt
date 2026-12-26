public class ArrayIndexOutOfBoundsExceptionDemo {
    public static void main(String[] args) {
        try {
            int[] a=new int[3]; int b=a[3];
            System.out.println("正常结束");
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println(e);
        }
    }
}
