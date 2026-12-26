import java.awt.*;
import java.awt.event.*;
class FocusListenerDemo extends Frame implements FocusListener
{  TextField numField;
    FocusListenerDemo(String title)
    {  super(title);
        Panel p=new Panel();
        p.add(new Label("Please enter a number"));
        numField=new TextField(20);
        numField.addFocusListener(this);
        p.add(numField);
        add(p,"North");
        p=new Panel();
        p.add(new Label("Please enter a name"));
        TextField nameField=new TextField(20);
        nameField.addFocusListener(this);
        p.add(nameField);
        add(p,"South");
        setSize(350,100);
        setVisible(true);
    }
    public void focusGained(FocusEvent e)
    {
        Component c=(Component)e.getSource();
        System.out.println("GAIN:"+c.getName());
    }
    public void focusLost(FocusEvent e)
    {  Component c=(Component)e.getSource();
        System.out.println("LOST:"+c.getName());
        if(e.getSource()==numField)
        try{
            int i=Integer.parseInt(numField.getText());
        }
        catch(NumberFormatException e2)
        {
            numField.requestFocus();                         //让焦点停留在numField上
        }
    }
    public static void main(String[] args)
    {
        new FocusListenerDemo("Focus Listner Demo");
    }
}
