import java.awt.*;
import java.awt.event.*;

public class Action_Listener implements ActionListener {
    //加下划线
    @Override
    public void actionPerformed(ActionEvent e) {
        System.out.println("ActionEvent的响应操作");
    }
    public static void main(String[] args) {
        Frame f = new Frame("Listener");
        Action_Listener al = new Action_Listener();
        Button b = new Button();
        b.addActionListener(al);
        b.setLabel("单击");
        f.add(b);
        f.addWindowListener(new WindowAdapter() {
            public void windowClosing(WindowEvent e) {
                e.getWindow().dispose();
            }
        });
        f.setSize(300, 130);
        f.setVisible(true);
    }
}
