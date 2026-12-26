// PPT 3.2：《Thinking in Java》Cartoon 三层继承构造链 + 无显式父构造变体
class Art {
    Art() { System.out.println("  1. Art constructor（顶层祖父类）"); }
}

class Drawing extends Art {
    Drawing() { System.out.println("  2. Drawing constructor（中间父类）"); }
}

class Cartoon extends Drawing {
    Cartoon() { System.out.println("  3. Cartoon constructor（最底层子类）"); }
}

// 变体演示：父类 AnimalNoCtor 没有手写构造器（仅隐式空构造）时，共输出 3 行
class AnimalNoCtor {
    static { System.out.println("  [1] AnimalNoCtor static block"); }
    void eat() { System.out.println("  Animal eat"); }
}

class DogVariant extends AnimalNoCtor {
    static { System.out.println("  [2] DogVariant static block"); }
    DogVariant() { System.out.println("  [3] DogVariant constructor"); }
}

public class InheritVariantsAndCartoonDemo {
    public static void main(String[] args) {
        System.out.println("=== 示例 1：Cartoon 三层继承构造链（自顶向下构造） ===");
        new Cartoon();

        System.out.println("\n=== 示例 2：父类无显式构造器变体（静态块 -> 子构造，共 3 行） ===");
        DogVariant d = new DogVariant();
        d.eat();
    }
}
