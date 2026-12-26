import java.awt.*;
import java.awt.event.*;

public class MagazineList extends Frame {
    public MagazineList() {
        super("MagazineList");
        setLayout(new FlowLayout());
        List magazines=new List();
        magazines.add("bytes");
        magazines.add("Dr.Dobbs");
        magazines.add("JavaWorld");
        System.out.println(magazines.getItemCount());
        magazines.setMultipleMode(true);
        add(magazines);
        addWindowListener(new WindowAdapter() {
            public void windowClosing(WindowEvent e) {
                e.getWindow().dispose();
            }
        });
        setSize(420, 155);
        setVisible(true);
    }

    public static void main(String[] args) {
        new MagazineList();
    }
}
