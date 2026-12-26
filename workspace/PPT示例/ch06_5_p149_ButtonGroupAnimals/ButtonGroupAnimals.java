import javax.swing.*;
import java.awt.event.*;
import java.awt.*;
public class ButtonGroupAnimals extends JFrame
implements ActionListener {
    static String goatString = "goat";
    static String catString = "cat";
    static String dogString = "dog";
    static String parrotString = "parrot";
    static String pigString = "pig";
    JLabel picture;
    public ButtonGroupAnimals()
    {   super("显示动物举例");
        //Create the radio buttons.
        JRadioButton goatButton = new JRadioButton("山羊");
        goatButton.setActionCommand(goatString);
        goatButton.setSelected(true);
        JRadioButton catButton = new JRadioButton("小猫");
        catButton.setActionCommand(catString);
        JRadioButton dogButton = new JRadioButton("小狗");
        dogButton.setActionCommand(dogString);
        JRadioButton parrotButton = new JRadioButton("鹦鹉");
        parrotButton.setActionCommand(parrotString);
        JRadioButton pigButton = new JRadioButton("小猪");
        pigButton.setActionCommand(pigString);
        ButtonGroup group = new ButtonGroup();
        group.add(goatButton);
        group.add(catButton);
        group.add(dogButton);
        group.add(parrotButton);
        group.add(pigButton);
        goatButton.addActionListener(this);
        catButton.addActionListener(this);
        dogButton.addActionListener(this);
        parrotButton.addActionListener(this);
        pigButton.addActionListener(this);
        ImageIcon icon=new ImageIcon("images/"+ goatString+".jpg");
        picture = new JLabel(icon);
        if (icon.getIconWidth() < 0) {
            picture.setText(goatButton.getText() + " · " + goatString + ".jpg");
        }
        JPanel radioPanel = new JPanel(new GridLayout(0, 1));
        radioPanel.add(goatButton);
        radioPanel.add(catButton);
        radioPanel.add(dogButton);
        radioPanel.add(parrotButton);
        radioPanel.add(pigButton);
        add(radioPanel, BorderLayout.LINE_START);
        add(picture, BorderLayout.CENTER);
        this.setSize(600,600);
        setDefaultCloseOperation(DISPOSE_ON_CLOSE);
        this.setVisible(true);
    }
    public void actionPerformed(ActionEvent e) {
        ImageIcon icon=new ImageIcon("images/"+
        e.getActionCommand()+".jpg");
        picture.setIcon(icon);
        if (icon.getIconWidth() < 0) {
            JRadioButton button = (JRadioButton) e.getSource();
            picture.setText(button.getText() + " · " + e.getActionCommand() + ".jpg");
        } else {
            picture.setText("");
        }
    }
    public static void main(String[] args) {
        new ButtonGroupAnimals();
    }
}
