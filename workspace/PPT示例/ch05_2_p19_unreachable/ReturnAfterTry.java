import java.io.*;
import java.util.*;

public class ReturnAfterTry {
    public int add(int a, int b) {
        int result;
        try {
            result = a + b;

            System.out.println("try开头");
            String filePath = "Students.txt";
            File f = new File(filePath);
            Scanner scanner = new Scanner(f);

            return result;
        } catch (Exception e) {
            System.out.println("catch语句块");
            return 5;    //let's have a test
        } finally {
            System.out.println("finally语句块");
            result = 5; //let's have a test
        }
        return 0;
    }

    public static void main(String[] args) {
        System.out.println(new ReturnAfterTry().add(1, 2));
    }
}
