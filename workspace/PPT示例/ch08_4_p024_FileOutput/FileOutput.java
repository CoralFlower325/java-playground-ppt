import java.io.*;
public class FileOutput
{
    public static void main(String[] args) throws IOException
    //异常
    {
        FileOutputStream out = new FileOutputStream("abc.txt");
        //创建流
        for(int i = 'a'; i <= 'z'; i++)
        {
            out.write(i);       //写入一个字节
        }
        out.close();        //关闭流
    }
}
