import java.awt.*;
import java.awt.event.*;
public class ExceptionDemo extends Frame implements ActionListener
{    Label L1,L2;
    TextField tf1, tf2;
    String answerStr;
    double d1,d2;
    ExceptionDemo(String title){
        L1=new Label("请输入0到100之间的整数");
        Panel p=new Panel();
        p.add(L1,BorderLayout.NORTH);
        tf1 = new TextField(6);
        p.add(tf1,BorderLayout.CENTER);
        tf2 = new TextField(6);
        p.add(tf2,BorderLayout.SOUTH);
        L2=new Label(" 两数相除的结果：  ");
        add(p,BorderLayout.NORTH);
        add(L2,BorderLayout.CENTER);
        Button b=new Button("计算");
        add(b,BorderLayout.SOUTH);
        setSize(400,400);
        addWindowListener(new WindowAdapter() {
            public void windowClosing(WindowEvent e) {
                dispose();
            }
        });
        setVisible(true);
        b.addActionListener(this);
        //addActionListener(this);
    }
    public static void main(String[] args){
        ExceptionDemo ed=
        new ExceptionDemo("Exception");
    }

    class NumberRangeException extends Exception
    {
        NumberRangeException(String msg)
        {super(msg);}
    }
    public double divide (double d1,double d2 ) throws NumberRangeException
    {
        double answer=0;
        if ((d1 < 0) || (d1 > 100) ||(d2 < 0) || (d2 > 100))
        {    NumberRangeException ee = new  NumberRangeException
            ("输入的数字不在指定的范围！请重新输入。");
            throw  ee;
        }
        answer=d1/d2;
        return answer;
    }
    public void actionPerformed(ActionEvent evt)
    {
        try {
            d1=Double.valueOf(tf1.getText( )).doubleValue( );
            d2=Double.valueOf(tf2.getText( )).doubleValue( );
            double r=divide (d1,d2);
            L2.setText(String.valueOf(r));
        } catch(NumberFormatException e){
            answerStr="输入的必须是数字";
            L2.setText(answerStr);
        } catch (NumberRangeException ee){
            answerStr = ee.getMessage( );
            L2.setText(answerStr);
        }
    }
}
