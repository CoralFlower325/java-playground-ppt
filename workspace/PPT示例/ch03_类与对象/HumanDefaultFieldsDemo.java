// PPT 3.1 P15–P25：无构造器默认初始化值 + 伪构造器陷阱演示
class BareHuman {
    // 未显式写构造器时，编译器自动赠送默认无参构造器 BareHuman()
    // 成员变量自动获得 JVM 默认值：引用类型 null，数值 0，boolean false
    String name;
    String gender;
    int height;
    int weight;

    // ⚠️ 经典陷阱：加上 void 就不再是构造器，而是与类同名的普通方法！
    public void BareHuman() {
        System.out.println("注意：public void BareHuman() 是普通方法，new 时不会自动执行！");
    }
}

public class HumanDefaultFieldsDemo {
    public static void main(String[] args) {
        // 对象的声明、创建与赋值三步曲
        BareHuman human = new BareHuman();
        System.out.println("默认成员变量值：name=" + human.name
                + ", gender=" + human.gender
                + ", height=" + human.height
                + ", weight=" + human.weight);

        // 只有手动像普通方法一样调用时，带 void 的 BareHuman() 才会执行
        human.BareHuman();
    }
}
