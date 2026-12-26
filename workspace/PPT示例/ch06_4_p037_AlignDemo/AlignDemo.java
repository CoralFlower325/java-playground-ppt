import java.awt.*;
import java.awt.event.*;

public class AlignDemo extends Frame {
    public AlignDemo() {
        super("AlignDemo");
        setLayout(new GridLayout(2, 1));
        Label l1=new Label();
        Label l2=new Label("center aligned",Label.CENTER);
        l1.setText("Right aligned");
        l1.setAlignment(Label.RIGHT);
        System.out.println(l1.getAlignment());
        System.out.println(l2.getText());
        add(l1);
        add(l2);
        addWindowListener(new WindowAdapter() {
            public void windowClosing(WindowEvent e) {
                e.getWindow().dispose();
            }
        });
        setSize(420, 155);
        setVisible(true);
    }

    public static void main(String[] args) {
        new AlignDemo();
    }
}
