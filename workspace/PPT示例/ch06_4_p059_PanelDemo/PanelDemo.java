import java.awt.event.*;
import java.awt.*;
public class PanelDemo extends Frame {
    public PanelDemo(String title) {
        super(title);
        Panel Panel11111=new Panel();
        Panel Panel22222=new Panel();
        Panel Panel33333=new Panel();
        Panel11111.setLayout(new CardLayout());
        Panel22222.setLayout(new FlowLayout());
        Panel33333.setLayout(new GridLayout());
        for (int i = 0; i < 5; i++)
        Panel11111.add(new Button("Button1-" + i));
        for (int i = 0; i < 5; i++)
        Panel22222.add(new Button("Button2-" + i));
        for (int i = 0; i < 5; i++)
        Panel33333.add(new Button("Button3-" + i));
        this.add(Panel11111,BorderLayout.NORTH);
        this.add(Panel22222,BorderLayout.CENTER);
        this.add(Panel33333,BorderLayout.SOUTH);
        setSize(250, 250);
        addWindowListener(new WindowAdapter() {
            public void windowClosing(WindowEvent e) {
                e.getWindow().dispose();
            }
        });
        setVisible(true);
    }
    public static void main(String[] args) {
        PanelDemo pd = new PanelDemo("PanelDemo");}}
