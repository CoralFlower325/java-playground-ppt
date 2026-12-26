import java.awt.*;
import java.awt.event.*;
class TextDemo extends Frame
{ TextDemo(String title)
    {  super(title);
        TextField t=new TextField("enter the name .",20);
        t.setBackground(Color.cyan);
        TextField password=new TextField(20);
        password.setEchoChar('*');
        add(t,BorderLayout.NORTH);
        add(password,BorderLayout.CENTER);
        TextArea ta=new TextArea(5,5);
        ta.setText("Initial text");
        add(ta,BorderLayout.SOUTH);
        setSize(400,400);
        setVisible(true);
        PopupMenu file=new PopupMenu();
        MenuItem mi=new MenuItem("open..");
        file.add(mi);
        mi=new MenuItem("Save…");
        file.add(mi);
        file.addSeparator();
        mi=new MenuItem("Exit");
        file.add(mi);
        add(file);
        file.show(t,20,20); //演示临时添加
    }
    public static void main(String[] args)
    { TextDemo txd=new TextDemo("Menu");}}
