public class TryCatchReturnWithFinally {
    public int add(int a, int b) {
        int result;
        try {
            result = a + b;
            return result;
        } catch (Exception e) {
            System.out.println("catch语句块");
        } finally {
            System.out.println("finally语句块");
            result = 5; //let's have a test
        }
        return 0;
    }
    public static void main(String[] args) {
        TryCatchReturnWithFinally test = new TryCatchReturnWithFinally();
        System.out.println("和是" + test.add(1, 2));
    }
}
