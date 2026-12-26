import javax.swing.*;
import java.awt.event.*;
import java.awt.*;
public class JDialogDemo extends JFrame implements ActionListener
{
    public JDialogDemo(String s)
    {   super("User Login");
        JButton jb=new JButton("click me");
        JPanel jp=new JPanel();
        jp.add(jb);
        add(jp);
        jb.addActionListener(this);
        this.setSize(400,100);                        //设置框架尺寸
        this.setBackground(java.awt.Color.lightGray);
        //设置框架背景颜色
        this.setLocation(300,240);                    //框架显示在屏幕位置
        this.setVisible(true); //显示框架
    }
    public void actionPerformed(ActionEvent e)
    {
        JDialog jd=new JDialog(this,"are you sure",false);
        jd.setSize(100,100);
        jd.setVisible(true);
        jd.setDefaultCloseOperation(EXIT_ON_CLOSE);
        //缺省值为HIDE_ON_CLOSE
    }
    public static void main(String[] args)
    {
        new JDialogDemo();
    }
}
