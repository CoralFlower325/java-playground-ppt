import java.awt.*;
import java.awt.event.*;

public class ButtonSizeDemo extends Frame {
    public ButtonSizeDemo() {
        super("ButtonSizeDemo");
        setLayout(new FlowLayout());
        Button b=new Button();
        Button b1=new Button("OK");
        b.setLabel("Cancel");
        System.out.println(b1.getLabel());
        //b.setPreferredSize(new Dimension(200, 50)); //
        //b.setBounds(10, 10, 100, 50);
        ////b.setSize(new Dimension(50, 20)); // f.setLayout(null);
        ////b.setLocation(20, 20);
        add(b);
        add(b1);
        addWindowListener(new WindowAdapter() {
            public void windowClosing(WindowEvent e) {
                e.getWindow().dispose();
            }
        });
        setSize(420, 155);
        setVisible(true);
    }

    public static void main(String[] args) {
        new ButtonSizeDemo();
    }
}
