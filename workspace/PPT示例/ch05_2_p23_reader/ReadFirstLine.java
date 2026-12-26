import java.io.*;

public class ReadFirstLine {
    static void read()  throws IOException
    {
        FileReader fin = new FileReader("Students.txt");
        BufferedReader in = new BufferedReader(fin);
        String line = in.readLine();
        System.out.println(line);
        in.close();
        fin.close();
    }
    public static void main(String[] args)
    {
        try{
            read();
        }
        catch(IOException e){
            System.out.println(e);
        }
    }
}
