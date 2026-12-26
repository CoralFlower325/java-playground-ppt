import java.awt.*;
import java.awt.event.*;

public class CheckBoxes extends Frame {
    public CheckBoxes() {
        super("CheckBoxes");
        setLayout(new FlowLayout());
        Checkbox cb1=new Checkbox("Married");
        Checkbox cb2=new Checkbox();
        System.out.println(cb1.getState());
        cb2.setLabel("Single");
        cb2.setState(true);
        add(cb1);
        add(cb2);
        addWindowListener(new WindowAdapter() {
            public void windowClosing(WindowEvent e) {
                e.getWindow().dispose();
            }
        });
        setSize(420, 155);
        setVisible(true);
    }

    public static void main(String[] args) {
        new CheckBoxes();
    }
}
