import java.awt.*;
class DialogDemo{
    public static void main(String[] args)
    {
        Frame f=new Frame("Dialog Demo");
        f.setSize(200,100);
        f.setVisible(true);
        FileDialog d=new FileDialog(f,"this is a FileDialog",FileDialog.LOAD);
        //d.setDirectory("e:/qmx");
        //System.out.println(d.getDirectory());
        d.setSize(200,100);
        d.setResizable(false);
        d.setVisible(true);
        //f.add(d); //本身就是Window不可添加到容器
    }
}
