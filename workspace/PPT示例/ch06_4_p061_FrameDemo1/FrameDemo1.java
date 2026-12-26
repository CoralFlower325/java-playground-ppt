import java.awt.*;
class FrameDemo1 extends Frame
{
    FrameDemo1(String title)
    {  super(title);
        Button b=new Button("Hello");
        add(b,BorderLayout.WEST);
        Button b=new Button("GoodBye");
        add(b,BorderLayout.EAST);
        pack();
        //调整按钮,使他们达到首选的大小
        setResizable(false);
        //让框架窗口不可调整大小
        setVisible(true);
    }
    public static void main(String[] args)
    { new FrameDemo1("Frame Demo");
    }
}
