import java.io.*;
import java.util.*;

public class ScoreLoader {
    public static void readfile(String filename) throws FileNotFoundException {    //catch、throws同时用测试
        try {
            ArrayList<String> lineList=new ArrayList<>();
            Scanner scanner = new Scanner(new File(filename));
            scanner.useDelimiter(System.getProperty("line.separator"));
            while (scanner.hasNext()) {
                String line = scanner.next();
                System.out.println(line);
                lineList.add(line);
            }
            scanner.close();
        } catch (FileNotFoundException e) {
            System.out.println("readfile内的catch");
            System.out.println(e);
        } catch (ArithmeticException e) { //只保留ArithmeticException会触发readfile调用方来处理FileNotFoundException
            System.out.println("readfile内的catch");
            System.out.println(e);
        }
    }
}
