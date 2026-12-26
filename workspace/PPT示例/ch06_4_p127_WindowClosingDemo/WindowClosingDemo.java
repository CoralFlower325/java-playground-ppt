import java.awt.*;
import java.awt.event.*;

public class WindowClosingDemo {
    public static void main(String[] args) {
        Frame f = new Frame("Close");
        f.addWindowListener(new WindowAdapter() {
            public void windowClosing(WindowEvent e) {
                System.out.println(" window Closing.");

                System.exit(0);             //关闭窗口——完全退出程序

                e.getWindow().dispose();    //关闭窗口——仅释放窗口的原生资源
            }
        });
        f.setSize(300, 130);
        f.setVisible(true);
    }
}
