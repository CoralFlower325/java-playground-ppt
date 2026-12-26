import java.awt.*;
import java.awt.event.*;

public class SouthButton extends Frame {
    public SouthButton() {
        super("SouthButton");
        add(new Button("ok"),BorderLayout.SOUTH);
        addWindowListener(new WindowAdapter() {
            public void windowClosing(WindowEvent e) {
                e.getWindow().dispose();
            }
        });
        setSize(420, 155);
        setVisible(true);
    }

    public static void main(String[] args) {
        new SouthButton();
    }
}
