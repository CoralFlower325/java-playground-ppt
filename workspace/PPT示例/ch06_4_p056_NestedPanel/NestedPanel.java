import java.awt.*;
import java.awt.event.*;

public class NestedPanel {
    public static void main(String[] args) {
        Container parent = new Panel();
        parent.setLayout(new BorderLayout());
        Component child = parent.add(new Panel());
        System.out.println(child instanceof Container);
        System.out.println(parent.getComponentCount());
        System.out.println(child.getParent() == parent);
    }
}
