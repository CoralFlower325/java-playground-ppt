import java.io.*;
public class FileOutput
{
    public static void main(String[] args) throws IOException
    {
        FileOutputStream out = new FileOutputStream("abc.txt");
        BufferedOutputStream bufOut = new BufferedOutputStream(out);
        for(int i = 'a'; i <= 'z'; i++)
        {
            bufOut.write(i);
        }
        bufOut.close();
        out.close();
    }
}
