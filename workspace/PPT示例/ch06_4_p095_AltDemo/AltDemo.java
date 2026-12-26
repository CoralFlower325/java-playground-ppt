import java.awt.event.*;

public class AltDemo {
    public static void main(String[] args) {
        ActionEvent e = new ActionEvent("按钮", ActionEvent.ACTION_PERFORMED,
                "保存", ActionEvent.ALT_MASK | ActionEvent.SHIFT_MASK);
        if ((e.getModifiers() & ActionEvent.ALT_MASK) != 0) {
            System.out.println("Alt");
        }
    }
}
