// PPT 3.2：this.方法()、animalDemo（this.eat vs super.eat）与 instanceof
class ThisMethodUser {
    private String name;
    ThisMethodUser(String name) { this.name = name; }
    String getName() { return this.name; }
    void printName() {
        // 使用 this 调用本类其他成员方法与成员变量
        System.out.println("this.getName() -> " + this.getName() + "（this.name=" + this.name + "）");
    }
}

class DemoAnimal {
    static { System.out.println("  [static] DemoAnimal 静态代码块（全生命周期仅 1 次）"); }
    DemoAnimal() { System.out.println("  [ctor] DemoAnimal 构造器"); }
    void eat() { System.out.println("  animal : eat"); }
}

class DemoDog extends DemoAnimal {
    static { System.out.println("  [static] DemoDog 静态代码块（全生命周期仅 1 次）"); }
    DemoDog() { System.out.println("  [ctor] DemoDog 构造器"); }
    @Override
    void eat() { System.out.println("  dog : eat"); }
    void eatTest() {
        System.out.print("  this.eat()  -> ");
        this.eat();   // 调用子类重写后的版本
        System.out.print("  super.eat() -> ");
        super.eat();  // 显式调用父类被覆盖的版本
    }
}

public class ThisAndSuperAnimalDemo {
    public static void main(String[] args) {
        System.out.println("=== 1. this 调用本类方法 ===");
        new ThisMethodUser("小明").printName();

        System.out.println("\n=== 2. 先 new DemoAnimal() 再 new DemoDog()（父静态块不重复执行） ===");
        DemoAnimal a = new DemoAnimal();
        a.eat();
        DemoDog d = new DemoDog();
        d.eatTest();

        System.out.println("\n=== 3. instanceof 运行时类型判断 ===");
        DemoAnimal upcast = d;
        DemoAnimal nullRef = null;
        System.out.println("  d instanceof DemoDog      = " + (d instanceof DemoDog));
        System.out.println("  d instanceof DemoAnimal   = " + (d instanceof DemoAnimal));
        System.out.println("  upcast instanceof DemoDog = " + (upcast instanceof DemoDog));
        System.out.println("  null instanceof DemoAnimal= " + (nullRef instanceof DemoAnimal));
    }
}
