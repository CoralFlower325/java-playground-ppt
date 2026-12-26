// 【挑错练习 14 · 第 4.1 章】PPT 4.1 P12 & P17 原 PPT 勘误：public void toString() 编译报错！
// 来源：PPT 4.1 · P12, P17
abstract class BrokenAnimal {
    protected String name;
    public BrokenAnimal(String name) { this.name = name; }
    public abstract void makeSound();

    // ❌ 原 PPT 代码直接报错：返回类型 void 与父类 java.lang.Object.toString() 的 String 不兼容！
    // ✅ 修复方式 1：改为 public String toString() { return "name=" + name; }
    // ✅ 修复方式 2：改方法名为 public void showInfo() { System.out.println(name); }
    public void toString() {
        System.out.println("name = " + name);
    }
}

class BrokenCat extends BrokenAnimal {
    public BrokenCat(String name) { super(name); }
    @Override
    public void makeSound() { System.out.println("喵喵"); }
}

public class AnimalVoidToStringError {
    public static void main(String[] args) {
        BrokenAnimal c = new BrokenCat("小橘");
        c.makeSound();
    }
}
