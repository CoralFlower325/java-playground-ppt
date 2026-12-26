import java.awt.event.*;
import java.awt.*;
class TextDemo extends Frame
{ TextDemo(String title)
    {  super(title);
        TextField t=new TextField("enter the name .",20);
        t.setBackground(Color.cyan);
        System.out.println(t.getText());
        TextField password=new TextField(20);
        password.setEchoChar('*');
        add(t,BorderLayout.NORTH);
        add(password,BorderLayout.CENTER);
        TextArea ta=new TextArea(5,5);
        //TextArea ta=new TextArea(5,20);
        ta.setText("Initial text");
        ta.insert("ized",7);
        ta.setSelectionStart(4);
        ta.setSelectionEnd(6);
        add(ta,BorderLayout.SOUTH);
        setSize(300,300);
        addWindowListener(new WindowAdapter() {
            public void windowClosing(WindowEvent e) {
                e.getWindow().dispose();
            }
        });
        setVisible(true);
    }
    public static void main(String[] args)
    { TextDemo txd=new TextDemo("text");
    }
}
