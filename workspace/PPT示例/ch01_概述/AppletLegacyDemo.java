// PPT 1.2 P60：传统 Applet 示例（JDK 8 原生支持；现代 JDK 9+ 已废弃 Applet）
// 原 PPT 配套 HTML（myapplet.html）：
// <applet code="AppletLegacyDemo.class" width="300" height="200"></applet>
// 为方便在本地工作台一键预览效果，此处补加了 main() 将 Applet 嵌入桌面 Frame 窗口展示。
import java.applet.Applet;
import java.awt.Color;
import java.awt.Frame;
import java.awt.Graphics;
import java.awt.event.WindowAdapter;
import java.awt.event.WindowEvent;

public class AppletLegacyDemo extends Applet {
    @Override
    public void paint(Graphics g) {
        g.setColor(Color.red);
        g.drawString("欢迎来到 Java Applet 绘图世界！", 20, 40);
        g.setColor(Color.blue);
        g.drawString("PPT 1.2 P60 经典历史示例（现代开发改用 Swing/JavaFX）", 20, 75);
    }

    public static void main(String[] args) {
        Frame frame = new Frame("PPT 1.2 Applet 经典预览（关闭窗口结束）");
        AppletLegacyDemo applet = new AppletLegacyDemo();
        applet.init();
        applet.start();
        frame.add(applet);
        frame.setSize(420, 160);
        frame.addWindowListener(new WindowAdapter() {
            @Override
            public void windowClosing(WindowEvent e) {
                applet.stop();
                applet.destroy();
                System.exit(0);
            }
        });
        frame.setVisible(true);
        System.out.println("已呼出 Applet 预览窗口，关闭窗口或点击顶栏「停止」可结束。");
    }
}
