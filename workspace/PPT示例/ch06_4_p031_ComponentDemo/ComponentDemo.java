import java.awt.*;
import java.awt.event.*;

public class ComponentDemo {
    public static void main(String[] args) {
        Component c = new Canvas();
        c.setLocation(12, 24);
        c.setSize(100, 50);
        c.setVisible(false);
        System.out.println(c.getX() + "," + c.getY());
        System.out.println(c.getWidth() + "x" + c.getHeight());
        System.out.println(c.isVisible());
    }
}
