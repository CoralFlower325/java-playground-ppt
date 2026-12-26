public class ManualThrow {
    public void testTry(int age){
        if(age<0)
        throw new Exception("Age must be larger than 0");
        //创建一个异常类对象，并抛出
    }

    public static void main(String[] args) {
        new ManualThrow().testTry(-1);
    }
}
