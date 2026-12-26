import java.awt.*;
import java.awt.event.*;

public class CardDemo {
    public static void main(String[] args) {
        Frame f=new Frame();
        f.setLayout(new CardLayout());
        f.add(new Button("OK"), "card1");
        f.add(new Button("Cancel"), "card2");
        CardLayout cards = (CardLayout) f.getLayout();
        cards.show(f, "card2");
        cards.show(f, "card1");
        f.addWindowListener(new WindowAdapter() {
            public void windowClosing(WindowEvent e) {
                e.getWindow().dispose();
            }
        });
        f.setSize(300, 120);
        f.setVisible(true);
    }
}
