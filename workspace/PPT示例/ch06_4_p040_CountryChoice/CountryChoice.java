import java.awt.*;
import java.awt.event.*;

public class CountryChoice extends Frame {
    public CountryChoice() {
        super("CountryChoice");
        setLayout(new FlowLayout());
        Choice countries=new Choice();
        countries.add("Albania");
        countries.add("Algeria");
        countries.add("Bahrain");
        countries.add("China");
        System.out.println(countries.getItemCount());
        countries.insert("Canada",2);
        add(countries);
        addWindowListener(new WindowAdapter() {
            public void windowClosing(WindowEvent e) {
                e.getWindow().dispose();
            }
        });
        setSize(420, 155);
        setVisible(true);
    }

    public static void main(String[] args) {
        new CountryChoice();
    }
}
