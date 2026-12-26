import java.awt.*;
import java.awt.event.*;

public class KeyTest extends Frame {
    public KeyTest() {
        super("KeyTest");
        setLayout(new FlowLayout());
        TextField t = new TextField(20);
        add(t);
        t.addKeyListener(new KeyAdapter() {
            public void keyPressed(KeyEvent e) {
                if (e.getKeyCode() == KeyEvent.VK_ENTER) {
                    System.out.println("Enter");
                }
            }
            public void keyTyped(KeyEvent e) {
                if (e.getKeyChar() == 'A') {
                    System.out.println("A");
                }
            }
        });
        addWindowListener(new WindowAdapter() {
            public void windowClosing(WindowEvent e) {
                e.getWindow().dispose();
            }
        });
        setSize(420, 155);
        setVisible(true);
    }

    public static void main(String[] args) {
        new KeyTest();
    }
}
