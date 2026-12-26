import java.awt.*;
import java.awt.event.*;

public class SelectionDemo extends Frame {
    public SelectionDemo() {
        super("SelectionDemo");
        TextArea ta=new TextArea(5,5);
        ta.setText("Initial text");
        ta.insert("ized",7);
        ta.setSelectionStart(4);
        ta.setSelectionEnd(6);
        add(ta);
        addWindowListener(new WindowAdapter() {
            public void windowClosing(WindowEvent e) {
                e.getWindow().dispose();
            }
        });
        setSize(420, 155);
        setVisible(true);
    }

    public static void main(String[] args) {
        new SelectionDemo();
    }
}
