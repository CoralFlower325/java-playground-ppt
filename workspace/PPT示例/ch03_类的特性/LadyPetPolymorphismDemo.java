// PPT 3.2：Lady 养宠物构造注入多态 + 无多态 if-else 反例 + 字段/静态方法无多态
abstract class PetAnimal {
    String tag = "父类字段 PetAnimal";
    PetAnimal() {
        System.out.println("  [PetAnimal 抽象父类构造器被子类 super() 调用]");
    }
    abstract void enjoy();
    static void staticTag() { System.out.println("  [静态方法] PetAnimal.staticTag()"); }
}

class PetDog extends PetAnimal {
    String tag = "子类隐藏字段 PetDog";
    @Override
    void enjoy() { System.out.println("  小狗汪汪叫着摇尾巴！"); }
    static void staticTag() { System.out.println("  [静态方法] PetDog.staticTag()"); }
}

class PetCat extends PetAnimal {
    @Override
    void enjoy() { System.out.println("  小猫喵喵叫着蹭裤脚！"); }
}

class Lady {
    private String name;
    private PetAnimal pet; // 面向抽象父类编程，无需为每种宠物写重载

    public Lady(String name, PetAnimal pet) {
        this.name = name;
        this.pet = pet;
    }

    public void myPetEnjoy() {
        System.out.print(name + " 逗宠物 -> ");
        pet.enjoy(); // 动态绑定：运行时决定调用哪个子类的 enjoy()
    }
}

public class LadyPetPolymorphismDemo {
    // 反例（PPT P65）：不用多态时的 if-else 类型判断地狱，每加一种动物就得改这里
    static void badIfElseStyle(String animalType) {
        if ("dog".equals(animalType)) {
            System.out.println("  [反例 if-else] 汪汪");
        } else if ("cat".equals(animalType)) {
            System.out.println("  [反例 if-else] 喵喵");
        } else {
            System.out.println("  [反例 if-else] 未知动物，必须回来修改旧代码！");
        }
    }

    public static void main(String[] args) {
        System.out.println("=== 1. Lady 构造器注入 + 向上转型多态 ===");
        Lady l1 = new Lady("小红", new PetDog());
        Lady l2 = new Lady("小丽", new PetCat());
        l1.myPetEnjoy();
        l2.myPetEnjoy();

        System.out.println("\n=== 2. 对比反例：if-else 硬编码扩展性差 ===");
        badIfElseStyle("dog");
        badIfElseStyle("bird");

        System.out.println("\n=== 3. 考点陷阱：成员变量与 static 方法没有多态（编译看左边） ===");
        PetAnimal ref = new PetDog();
        System.out.println("  ref.tag = " + ref.tag + "（取父类字段，不是子类！）");
        ref.staticTag(); // 编译期静态绑定到 PetAnimal.staticTag()
    }
}
