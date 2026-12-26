import java.io.*;
public class FileInput
{
    public static void main(String[] args) throws IOException //异常
    {
        FileInputStream in = new FileInputStream("FileTest.java");          //创建流
        int length = in.available();   //获得流中字节数(文件长度)
        char c;
        for(int i = 0; i < length; i++)
        {
            c = (char)in.read(); //读取一个字节(实验一下汉字)
            System.out.print(c);
        }
        in.close();           //关闭流
    }
}
