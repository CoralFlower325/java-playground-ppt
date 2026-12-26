import java.awt.*;
import java.awt.event.*;

class MyWindowAdapter extends WindowAdapter
{ public void windowClosing(WindowEvent e)
    {System.exit(0);}
}
public class WindowDemo extends Frame
{  WindowDemo(String title)
    { super(title);
        MyWindowAdapter mwa=new MyWindowAdapter();
        addWindowListener(mwa);
        setSize(300, 130);
        setVisible(true);
    }
    public static void main(String[] args) {
        new WindowDemo("Adapter");
    }
}
