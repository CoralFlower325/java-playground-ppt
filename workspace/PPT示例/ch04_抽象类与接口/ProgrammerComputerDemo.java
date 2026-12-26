// PPT 4.1 课堂思考题：面向抽象父类 Computer 编程改造
abstract class WorkComputer {
    public abstract void compute();
    public abstract void print(); // 需求升级新增契约，所有具体子类必须同步实现
}

class WorkPC extends WorkComputer {
    @Override
    public void compute() { System.out.println("  PC 正在本地运行 IntelliJ / Java Playground..."); }
    @Override
    public void print() { System.out.println("  PC 正在通过桌面打印机输出实验报告..."); }
}

class WorkServer extends WorkComputer {
    @Override
    public void compute() { System.out.println("  Server 正在集群节点上高并发计算..."); }
    @Override
    public void print() { System.out.println("  Server 正在输出系统审计日志..."); }
}

class Programmer {
    private String name;
    private WorkComputer c; // 依赖抽象父类而非具体 PC/Server

    public Programmer(String name, WorkComputer c) {
        this.name = name;
        this.c = c;
    }

    public void operateComputer() {
        System.out.println(name + " 开始工作：");
        c.compute();
        c.print();
    }
}

public class ProgrammerComputerDemo {
    public static void main(String[] args) {
        Programmer p1 = new Programmer("前端/实验同学", new WorkPC());
        Programmer p2 = new Programmer("后端运维工程师", new WorkServer());
        p1.operateComputer();
        p2.operateComputer();
    }
}
