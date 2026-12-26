import java.awt.event.*;
import java.awt.*;
class DialogDemo{
    public static void main(String[] args)
    {
        Frame f=new Frame("Dialog Demo");
        f.setSize(200,100);
        f.addWindowListener(new WindowAdapter() {
            public void windowClosing(WindowEvent e) {
                e.getWindow().dispose();
            }
        });
        f.setVisible(true);
        Dialog d=new Dialog(f,"Is the sky blue?",true);
        // --创建一个模态对话框
        Panel p=new Panel();               //--创建一个Panel容器用来存放Button组件
        p.add(new Button("yes"));
        p.add(new Button("No"));
        d.add(p);
        d.setSize(200,100);
        d.setResizable(false);       //---设置d不可调整大小
        d.addWindowListener(new WindowAdapter() {
            public void windowClosing(WindowEvent e) {
                e.getWindow().dispose();
            }
        });
        d.setVisible(true);                         //    ----使Dialog可见
    }
}
