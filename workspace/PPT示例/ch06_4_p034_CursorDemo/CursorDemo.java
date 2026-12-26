import java.awt.*;
import java.awt.event.*;

public class CursorDemo extends Frame {
    public CursorDemo() {
        super("CursorDemo");
        setLayout(new FlowLayout());
        Button b=new Button("Hand cursor");
        b.setCursor(Cursor.getPredefinedCursor(Cursor.HAND_CURSOR));
        add(b);
        addWindowListener(new WindowAdapter() {
            public void windowClosing(WindowEvent e) {
                e.getWindow().dispose();
            }
        });
        setSize(420, 155);
        setVisible(true);
    }

    public static void main(String[] args) {
        new CursorDemo();
    }
}
