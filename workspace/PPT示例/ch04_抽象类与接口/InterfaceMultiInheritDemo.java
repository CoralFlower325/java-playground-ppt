interface IA {
    int a = 1; // 默认 public static final
    void showA();
}

interface IB {
    int b = 2;
    void showB();
}

// 接口支持多继承
interface IC extends IA, IB {
    int c = 3;
    void showC();
}

interface ID {
    int d = 4;
    void showD();
}

// 类支持同时实现多个接口
class ImplE implements IC, ID {
    int e = 5;

    @Override public void showA() { System.out.println("a = " + a); }
    @Override public void showB() { System.out.println("b = " + b); }
    @Override public void showC() { System.out.println("c = " + c); }
    @Override public void showD() { System.out.println("d = " + d); }
    public void showE() { System.out.println("e = " + e); }
}

public class InterfaceMultiInheritDemo {
    public static void main(String[] args) {
        ImplE e = new ImplE();
        e.showA();
        e.showB();
        e.showC();
        e.showD();
        e.showE();
    }
}
