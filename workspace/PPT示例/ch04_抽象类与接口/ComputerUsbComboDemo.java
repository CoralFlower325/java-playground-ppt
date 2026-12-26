abstract class AbstractComputer {
    protected String model;

    public AbstractComputer(String model) {
        this.model = model;
    }

    public abstract void compute();
}

interface UsbCapable {
    void plugUsb(String deviceName);
}

// 继承父类共性特征 + 按需实现接口能力
class ComputerPC extends AbstractComputer implements UsbCapable {
    public ComputerPC(String model) {
        super(model);
    }

    @Override
    public void compute() {
        System.out.println(model + "（台式 PC）正在运行日常办公与编程任务");
    }

    @Override
    public void plugUsb(String deviceName) {
        System.out.println(model + " 已通过 USB 接入外设：" + deviceName);
    }
}

// 服务器不需要 USB 接口，仅继承抽象父类
class RackServer extends AbstractComputer {
    public RackServer(String model) {
        super(model);
    }

    @Override
    public void compute() {
        System.out.println(model + "（机架服务器）正在处理高并发云端请求");
    }
}

public class ComputerUsbComboDemo {
    public static void main(String[] args) {
        ComputerPC pc = new ComputerPC("ThinkCentre");
        pc.compute();
        pc.plugUsb("机械键盘");

        AbstractComputer server = new RackServer("PowerEdge R750");
        server.compute();
    }
}
