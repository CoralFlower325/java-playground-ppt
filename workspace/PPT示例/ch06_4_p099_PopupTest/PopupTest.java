import java.awt.*;
import java.awt.event.*;

public class PopupTest extends Frame {
    public PopupTest() {
        super("PopupTest");
        setLayout(new FlowLayout());
        final PopupMenu popup = new PopupMenu();
        popup.add(new MenuItem("Open"));
        add(popup);
        addMouseListener(new MouseAdapter() {
            public void mousePressed(MouseEvent e) {
                check(e);
            }
            public void mouseReleased(MouseEvent e) {
                check(e);
            }
            private void check(MouseEvent e) {
                if(e.isPopupTrigger()) {
                    popup.show(e.getComponent(),e.getX(),e.getY());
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
        new PopupTest();
    }
}
