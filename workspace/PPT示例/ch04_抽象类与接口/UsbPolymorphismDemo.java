interface USB {
    void connect();
    void disconnect();

    // Java 8 新特性：默认方法（实现类可不重写）
    default void showStandard() {
        System.out.println("  [USB 规范] 支持即插即用（default 方法）");
    }

    // Java 8 新特性：接口静态方法
    static void printSpec() {
        System.out.println("=== USB 通用接口协议 3.0 ===");
    }
}

class USBDisk implements USB {
    @Override
    public void connect() { System.out.println("U 盘已接入，开始读取数据..."); }

    @Override
    public void disconnect() { System.out.println("U 盘安全弹出。"); }
}

class USBPrinter implements USB {
    @Override
    public void connect() { System.out.println("USB 打印机已连接，准备打印文档..."); }

    @Override
    public void disconnect() { System.out.println("USB 打印机已断开。"); }
}

public class UsbPolymorphismDemo {
    static void useDevice(USB device) {
        device.connect();
        device.showStandard();
        device.disconnect();
    }

    public static void main(String[] args) {
        USB.printSpec();
        USB u1 = new USBDisk();
        USB u2 = new USBPrinter();
        useDevice(u1);
        useDevice(u2);
    }
}
