import java.io.*;
import java.util.*;

public class CheckedReader {
    public static void readfile(String filename) {
        // try {
            ArrayList<String> lineList=new ArrayList<>();
            Scanner scanner = new Scanner(new File(filename));
            scanner.useDelimiter(System.getProperty("line.separator"));
            while (scanner.hasNext()) {
                String line = scanner.next();
                System.out.println(line);
                lineList.add(line);
            }
            scanner.close();
        // } catch (FileNotFoundException e) {
        //     System.out.println(e);
        // }
    }

    public static void main(String[] args) {
        readfile("Students.txt");
    }
}
