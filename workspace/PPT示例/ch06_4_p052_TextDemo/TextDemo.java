import java.awt.*;
import java.awt.event.*;
class TextDemo extends Frame
{ TextDemo(String title)
    {  super(title);
        TextField t=new TextField("enter the   name .",20);
        t.setBackground(Color.cyan);
        TextField password=new TextField(20);
        password.setEchoChar('*');
        add(t,BorderLayout.NORTH);
        add(password,BorderLayout.CENTER);
        TextArea ta=new TextArea(5,5);
        ta.setText("Initial text");
        add(ta,BorderLayout.SOUTH);
        //the following code is about menu
        Menu file=new Menu("File");
        MenuItem mi=new MenuItem("open..",new MenuShortcut(KeyEvent.VK_O));
        file.add(mi);
        mi=new MenuItem("Save…",new MenuShortcut(KeyEvent.VK_S));
        file.add(mi);
        file.addSeparator();
        mi=new MenuItem("Exit");
        file.add(mi);
        MenuBar mb=new MenuBar();
        mb.add(file);
        setMenuBar(mb);
        setSize(300,300);
        addWindowListener(new WindowAdapter() {
            public void windowClosing(WindowEvent e) {
                e.getWindow().dispose();
            }
        });
        setVisible(true);
    }
    public static void main(String[] args)
    { TextDemo txd=new TextDemo("Menu");
    }
}
