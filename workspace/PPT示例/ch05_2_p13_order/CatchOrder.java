public class CatchOrder {
    public void testTry(int age){
        try{
            if(age<0)
            throw new ArithmeticException ("Age must be larger than 0");
            //创建一个异常类对象，并抛出
        }catch(Exception ex){
            System.out.println("父类Exception");
        }catch(ArithmeticException ex){
            System.out.println("子类ArithmeticException");
        }
    }

    public static void main(String[] args) {
        new CatchOrder().testTry(-1);
    }
}
