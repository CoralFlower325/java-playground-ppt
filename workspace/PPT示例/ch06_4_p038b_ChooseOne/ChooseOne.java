import java.awt.*;
import java.awt.event.*;

public class ChooseOne extends Frame {
    public ChooseOne() {
        super("ChooseOne");
        setLayout(new FlowLayout());
        CheckboxGroup cbg=new
        CheckboxGroup();
        Checkbox cb1=new Checkbox("Left Justify",true,cbg);
        Checkbox cb2=new Checkbox("Center Justify",false,cbg);
        Checkbox cb3=new Checkbox("Right Justify",false,cbg);
        if(cbg.getSelectedCheckbox()==cb1)
        cbg.setSelectedCheckbox(cb2);
        add(cb1);
        add(cb2);
        add(cb3);
        addWindowListener(new WindowAdapter() {
            public void windowClosing(WindowEvent e) {
                e.getWindow().dispose();
            }
        });
        setSize(420, 155);
        setVisible(true);
    }

    public static void main(String[] args) {
        new ChooseOne();
    }
}
