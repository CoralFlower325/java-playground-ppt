import java.awt.event.*;
import java.awt.*;
class ChoiceDemo extends Frame
{
    public ChoiceDemo(String title) {
        super(title);
        Label xm=new Label("姓名");
        TextField tf=new TextField(10);
        Label sf=new Label("省份");
        Choice c=new Choice();
        c.add("山东省");
        c.add("河北省");
        c.add("山西省");
        c.add("辽宁省");
        c.add("吉林省");
        c.add("黑龙江省");
        c.add("江苏省");
        c.add("浙江省");
        c.add("安徽省");
        c.add("福建省");
        c.add("江西省");
        c.add("河南省");
        c.add("……");
        Panel p1=new Panel();
        p1.add(xm);
        p1.add(tf);
        p1.add(sf);
        p1.add(c);
        add(p1,BorderLayout.CENTER);
        setSize(400,150);
        addWindowListener(new WindowAdapter() {
            public void windowClosing(WindowEvent e) {
                e.getWindow().dispose();
            }
        });
        setVisible(true);
    }
    public static void main (String[] args)
    {
        ChoiceDemo cd=new ChoiceDemo ("ChoiceDemo");
    }
}
