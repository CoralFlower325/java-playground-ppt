import java.awt.*;
import java.awt.event.*;

public class ThreeChoices extends Frame {
    public ThreeChoices() {
        super("Dialog owner");
        setSize(300, 150);
        addWindowListener(new WindowAdapter() {
            public void windowClosing(WindowEvent e) {
                e.getWindow().dispose();
            }
        });
        setVisible(true);
        Dialog d=new Dialog(this, "are you sure? ",true);//假设是Frame容器中创建
        d.add(new Button("yes"),"West");
        d.add(new Button("No"));     //默认是center
        d.add(new Button("Don’t know"),"East");
        d.addWindowListener(new WindowAdapter() {
            public void windowClosing(WindowEvent e) {
                e.getWindow().dispose();
            }
        });
        d.pack();
        d.setLocationRelativeTo(this);
        d.setVisible(true);
    }
    public static void main(String[] args) {
        new ThreeChoices();
    }
}
