import java.awt.*;
import java.awt.event.*;

public class ActionListenerFrame extends Frame implements ActionListener {
    public void ActionListenerDemo() {
        Button b = new Button("ok");
        b.addActionListener(this);
        add(b);
    }
    public void actionPerformed(ActionEvent e) {
        System.out.println(e.getActionCommand());
    }
    public static void main(String[] args) {
        ActionListenerFrame f = new ActionListenerFrame();
        f.ActionListenerDemo();
        f.addWindowListener(new WindowAdapter() {
            public void windowClosing(WindowEvent e) {
                e.getWindow().dispose();
            }
        });
        f.setSize(300, 130);
        f.setVisible(true);
    }
}
