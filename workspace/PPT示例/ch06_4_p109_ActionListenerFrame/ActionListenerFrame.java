import java.awt.*;
import java.awt.event.*;

public class ActionListenerFrame extends Frame {
    public ActionListenerFrame(String title) {
        super(title);
        Button b = new Button("单击");
        b.addActionListener(
        //并非"实例化接口"，而是定义一个匿名实现类+ 立刻创建该类的对象
        new ActionListener() {
            @Override
            public void actionPerformed(ActionEvent e) {
                System.out.println("打印于匿名类");
            }
        });
        add(b);
        addWindowListener(new WindowAdapter() {
            public void windowClosing(WindowEvent e) {
                e.getWindow().dispose();
            }
        });
        setSize(300, 130);
        setVisible(true);
    }
    public static void main(String[] args) {
        ActionListenerFrame alf = new ActionListenerFrame("ActionListenerFrame");
    }
}
