// PPT 3.2 P15：改编自 StaticMember 的静态变量与静态方法演示
class StaticMember {
    // 实例变量：每个对象在堆中各占一份独立空间
    String name;
    int age;
    // 静态变量（类变量）：同一个类的所有对象共享这一个字段
    static String country = "中国";

    public StaticMember(String name, int age) {
        this.name = name;
        this.age = age;
    }

    public void showInfo() {
        System.out.println("姓名=" + name + ", 年龄=" + age + ", 国籍=" + country);
    }

    // 静态方法：属于类本身，不能使用 this，也不能直接访问非静态成员 name/age
    public static void staticFunction() {
        System.out.println("[staticFunction] 当前共享国籍 country = " + country);
    }
}

public class StaticMemberDemo {
    public static void main(String[] args) {
        // 尚未创建任何对象，就能通过「类名.静态成员」直接访问
        StaticMember.staticFunction();

        StaticMember a = new StaticMember("张三", 20);
        StaticMember b = new StaticMember("李四", 21);
        a.showInfo();
        b.showInfo();

        // 通过对象 a 修改静态变量（语法允许但不推荐，推荐用类名 StaticMember.country）
        a.country = "China";
        System.out.println("\n修改 a.country = \"China\" 后，对象 b 同步受影响：");
        a.showInfo();
        b.showInfo();

        // 规范写法：通过类名修改静态变量
        StaticMember.country = "中华人民共和国";
        StaticMember.staticFunction();
        b.showInfo();
    }
}
