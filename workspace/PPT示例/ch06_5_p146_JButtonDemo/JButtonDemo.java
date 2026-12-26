import java.awt.*;
import javax.swing.*;
public class JButtonDemo
{   public JButtonDemo()
    {
        JFrame jf=new JFrame("这是我的一个实例");
        ImageIcon icon=new ImageIcon("picture.jpg");
        JButton jb=new JButton("图标按钮",icon);
        if (icon.getIconWidth() < 0) {
            jb.setIcon(UIManager.getIcon("OptionPane.informationIcon"));
        }
        JPanel jp=new JPanel();
        jp.add(jb);
        jf.add(jp);
        jf.pack();
        jf.setDefaultCloseOperation(JFrame.DISPOSE_ON_CLOSE);
        jf.setVisible(true);
    }
    public static void main(String[] args)
    {  new JButtonDemo();    }
}
