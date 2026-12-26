import java.io.*;
public class FileInput
{   public static void main(String[] args) throws IOException
    {   FileInputStream in = new FileInputStream("FileInput.java");
        BufferedInputStream bufIn = new BufferedInputStream(in);
        int length = bufIn.available();
        char c;
        for(int i = 0; i < length; i++)
        {
            c = (char)bufIn.read();
            System.out.print(c);
        }
        bufIn.close();
        in.close();
    }
}
