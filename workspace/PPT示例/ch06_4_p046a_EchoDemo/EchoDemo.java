import java.awt.*;
import java.awt.event.*;

public class EchoDemo extends Frame {
    public EchoDemo() {
        super("EchoDemo");
        setLayout(new GridLayout(2, 1));
        TextField t=new TextField("enter the name . ",20);
        t.setBackground(Color.cyan);
        System.out.println(t.getText());
        TextField password=new TextField(20);
        password.setEchoChar('*');
        add(t);
        add(password);
        addWindowListener(new WindowAdapter() {
            public void windowClosing(WindowEvent e) {
                e.getWindow().dispose();
            }
        });
        setSize(420, 155);
        setVisible(true);
    }

    public static void main(String[] args) {
        new EchoDemo();
    }
}
