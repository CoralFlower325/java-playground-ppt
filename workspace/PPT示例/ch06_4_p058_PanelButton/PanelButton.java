import java.awt.*;
import java.awt.event.*;

public class PanelButton extends Frame {
    public PanelButton() {
        super("PanelButton");
        Panel p=new Panel();
        p.add(new Button("Cancel"));
        add(p);
        addWindowListener(new WindowAdapter() {
            public void windowClosing(WindowEvent e) {
                e.getWindow().dispose();
            }
        });
        setSize(420, 155);
        setVisible(true);
    }

    public static void main(String[] args) {
        new PanelButton();
    }
}
