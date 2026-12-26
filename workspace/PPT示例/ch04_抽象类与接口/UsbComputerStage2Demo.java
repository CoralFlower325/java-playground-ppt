// PPT 4.2 P27–P28：
// 阶段一 getClass().getSimpleName() + 阶段二「抽象类实现接口却不实现抽象方法」与双重嵌套多态
interface Stage2USB {
    void connect();
    void disconnect();
}

// 核心考点：抽象类 implements 接口时，可以不实现接口的抽象方法，留给具体子类实现！
abstract class Stage2Computer implements Stage2USB {
    public void plugin(Stage2USB usbDevice) {
        System.out.println(">>> 检测到外设类型：" + usbDevice.getClass().getSimpleName());
        // 外层：继承多态 this.connect()（动态绑定到具体子类 Stage2PC）
        this.connect();
        // 内层：接口多态 usbDevice.connect()（动态绑定到 U盘/打印机）
        usbDevice.connect();
        usbDevice.disconnect();
        this.disconnect();
    }
}

class Stage2PC extends Stage2Computer {
    @Override
    public void connect() { System.out.println("  [PC 主机] USB 接口供电并建立通道"); }
    @Override
    public void disconnect() { System.out.println("  [PC 主机] 释放 USB 通道并断电"); }
}

class Stage2USBDisk implements Stage2USB {
    @Override
    public void connect() { System.out.println("    [U盘] 挂载盘符，准备读写实验资料"); }
    @Override
    public void disconnect() { System.out.println("    [U盘] 安全弹出，数据同步完成"); }
}

class Stage2USBPrinter implements Stage2USB {
    @Override
    public void connect() { System.out.println("    [打印机] 联机就绪，开始打印试卷"); }
    @Override
    public void disconnect() { System.out.println("    [打印机] 打印结束，断开连接"); }
}

public class UsbComputerStage2Demo {
    public static void main(String[] args) {
        Stage2Computer pc = new Stage2PC();
        Stage2USB usb1 = new Stage2USBDisk();
        pc.plugin(usb1);
        System.out.println();
        pc.plugin(new Stage2USBPrinter());
    }
}
