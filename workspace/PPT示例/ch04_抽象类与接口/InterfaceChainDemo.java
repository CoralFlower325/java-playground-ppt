// PPT 4.2 P35：接口多层单继承链 A <- B <- C <- D，类 E implements D
interface ChainA { void showA(); }
interface ChainB extends ChainA { void showB(); }
interface ChainC extends ChainB { void showC(); }
interface ChainD extends ChainC { void showD(); }

// 具体类 E 实现最底层子接口 D，必须把整条继承链上 A/B/C/D 的方法全部实现！
class ChainE implements ChainD {
    @Override public void showA() { System.out.println("实现顶层接口 ChainA.showA()"); }
    @Override public void showB() { System.out.println("实现第二层接口 ChainB.showB()"); }
    @Override public void showC() { System.out.println("实现第三层接口 ChainC.showC()"); }
    @Override public void showD() { System.out.println("实现底层接口 ChainD.showD()"); }
}

public class InterfaceChainDemo {
    public static void main(String[] args) {
        ChainE e = new ChainE();
        e.showA();
        e.showB();
        e.showC();
        e.showD();

        // 接口向上转型：ChainE 既是 D，也是 A/B/C
        ChainA refA = e;
        System.out.println("向上转型为顶层接口 ChainA 调用：");
        refA.showA();
    }
}
