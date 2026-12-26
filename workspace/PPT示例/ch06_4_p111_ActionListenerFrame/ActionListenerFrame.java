import java.awt.*;
import java.awt.event.*;

public class ActionListenerFrame extends Frame
implements ActionListener
{    Label l;
    public ActionListenerFrame(String title) {
        super(title);
        setLayout(new BorderLayout());
        l=new Label("0",Label.RIGHT);
        add(l,  BorderLayout.NORTH);
        Panel p=new Panel();
        p.setLayout(new GridLayout(4,4));
        String[ ] btnNames={"7","8","9","/","4","5","6","X","1","2","3","-","0",".","C","+"};
        for (int i=0;i<btnNames.length;i++) {
            Button b=new Button(btnNames[i]);
            b.setActionCommand(" "+i);
            //思考
            p.add(b);
            b.addActionListener(this); }
        add(p,"Center");
        setSize(300, 320);
        addWindowListener(new WindowAdapter() {
            public void windowClosing(WindowEvent e) {
                e.getWindow().dispose();
            }
        });
        setVisible(true);
    }
    public void actionPerformed(ActionEvent e)
    { String id=e.getActionCommand();
        l.setText(id);
        //        Button b = (Button)e.getSource();
        //        l.setText(b.getLabel());//获取按钮属性
    }
    public static void main(String[] args) {
        ActionListenerFrame alf = new ActionListenerFrame("ActionListenerFrame");
    }
}
