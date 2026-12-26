// PPT 4.1：
// 1) 原 PPT Animal 勘误修复版（@Override String toString() + showInfo()）
// 2) 抽象类高级特性：零抽象方法的抽象类、抽象类继承普通类、匿名内部类实例化抽象类
class LivingBeing {
    void breathe() { System.out.println("  LivingBeing: 呼吸氧气"); }
}

// 抽象类完全可以继承一个普通具体类
abstract class AbstractAnimal extends LivingBeing {
    protected String name;
    public AbstractAnimal(String name) { this.name = name; }
    public abstract void makeSound();

    // 修正方式 1：严格遵守 Object.toString() 返回 String 的签名
    @Override
    public String toString() {
        return "Animal{name='" + name + "'}";
    }

    // 修正方式 2：若确实想直接打印无返回值，改用新方法名 showInfo()
    public void showInfo() {
        System.out.println("  showInfo -> " + this.toString());
    }
}

class FixedCat extends AbstractAnimal {
    public FixedCat(String name) { super(name); }
    @Override
    public void makeSound() { System.out.println("  " + name + "：喵喵喵"); }
}

class FixedDog extends AbstractAnimal {
    public FixedDog(String name) { super(name); }
    @Override
    public void makeSound() { System.out.println("  " + name + "：汪汪汪"); }
}

// 合法但常被考：抽象类里可以一个抽象方法都没有（仅用于禁止直接 new）
abstract class ZeroAbstractMethodBase {
    void hello() { System.out.println("  我是含 0 个抽象方法的抽象类（需子类或匿名内部类实例化）"); }
}

public class AnimalAbstractFixedDemo {
    public static void main(String[] args) {
        AbstractAnimal[] pets = { new FixedCat("橘猫"), new FixedDog("柴犬") };
        for (AbstractAnimal p : pets) {
            p.breathe();
            p.showInfo();
            p.makeSound();
        }

        // 匿名内部类可以现场实现抽象类并实例化（注意：本质是创建了一个匿名子类）
        ZeroAbstractMethodBase anon = new ZeroAbstractMethodBase() {};
        anon.hello();
    }
}
