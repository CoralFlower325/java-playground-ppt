import java.awt.*;
import java.awt.event.*;

import java.applet.Applet;
public class Calc extends Applet
{  public void init()
    { setLayout(new BorderLayout());
        //BorderLayout
        add(new Label("0",Label.RIGHT),BorderLayout.NORTH);
        Panel p=new Panel();
        p.setLayout(new GridLayout(4,4)); //GridLayout
        String[ ] btnNames={"7","8","9","/","4","5","6","X","1","2","3","-","0",".","C","+"};
        for (int i=0;i<btnNames.length;i++)
        p.add(new Button(btnNames[i]));
        add(p,"Center");
    }
    public static void main(String[] args) {
        Frame f = new Frame("Calc");
        Calc calc = new Calc();
        calc.init();
        f.add(calc);
        f.addWindowListener(new WindowAdapter() {
            public void windowClosing(WindowEvent e) {
                e.getWindow().dispose();
            }
        });
        f.setSize(320, 340);
        f.setVisible(true);
    }
}
