import java.awt.*;
import java.awt.event.*;

public class BarValues extends Frame {
    public BarValues() {
        super("BarValues");
        Scrollbar sb=new Scrollbar(Scrollbar.HORIZONTAL,0,1,0,50);
        //sb.setPreferredSize(new Dimension(200, 20));
        System.out.println(sb.getOrientation());
        System.out.println(sb.getValue());
        System.out.println(sb.getVisibleAmount());
        System.out.println(sb.getMinimum());
        System.out.println(sb.getMaximum());
        Scrollbar sb2=new Scrollbar(Scrollbar.VERTICAL);
        //sb2.setPreferredSize(new Dimension(20, 200));
        sb2.setValues(0,1,0,50);
        //sb2.setValues(20,1,0,50);
        add(sb, BorderLayout.NORTH);
        add(sb2, BorderLayout.EAST);
        addWindowListener(new WindowAdapter() {
            public void windowClosing(WindowEvent e) {
                e.getWindow().dispose();
            }
        });
        setSize(420, 155);
        setVisible(true);
    }

    public static void main(String[] args) {
        new BarValues();
    }
}
