import java.io.*;

public class ReadFileCatch {
    public static void main(String[] args) {
        try{
            FileReader  fin = new FileReader("Students.txt");
            BufferedReader  in = new BufferedReader(fin);
            String line = in.readLine();
            System.out.println(line);
            in.close();
            fin.close();
        }catch(FileNotFoundException e) {
            // FileReader(“Students.txt”)产生
            System.out.println(e);
        }catch(IOException e) {
            // in.readLine()产生
            System.out.println(e);
        }
    }
}
