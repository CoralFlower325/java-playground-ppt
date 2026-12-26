import javax.swing.*;

public class GroupDemo {
    public static void main(String[] args) {
        ButtonGroup group = new ButtonGroup();
        JRadioButton a = new JRadioButton("A", true);
        JRadioButton b = new JRadioButton("B");
        group.add(a);
        group.add(b);
        b.setSelected(true);
        System.out.println(a.isSelected() + "," + b.isSelected());
        group.remove(b);
        System.out.println(group.getButtonCount());
    }
}
