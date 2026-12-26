import java.awt.event.*;
import  java.awt.*;
class ListDemo extends Frame
{  ListDemo(String title)
    {  super(title);
        List ls=new List();
        ls.add("java语言");
        ls.add("C 语言");
        ls.add("操作系统");
        ls.add("编译原理");
        ls.add("系统结构");
        ls.add("数据结构");
        ls.add(" C#");
        ls.add("数值分析");
        ls.add("网络");
        //记录较多时，会根据大小自动添加滚动条
        ls.setMultipleMode(true);
        add(ls,BorderLayout.CENTER);
        setSize(400,400);
        addWindowListener(new WindowAdapter() {
            public void windowClosing(WindowEvent e) {
                e.getWindow().dispose();
            }
        });
        setVisible(true);
    }
    public static void main(String[] args)
    {   ListDemo lsd=new     ListDemo("List");
    }
}
