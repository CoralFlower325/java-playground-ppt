import javax.swing.*;

public class SwingTypes {
    public static void main(String[] args) {
        System.out.println(JLabel.class.getSuperclass().getName());
        System.out.println(JComponent.class.getSuperclass().getName());
        System.out.println(JComponent.class.isAssignableFrom(JFrame.class));
    }
}
