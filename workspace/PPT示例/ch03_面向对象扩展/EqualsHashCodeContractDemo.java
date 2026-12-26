// PPT 3.3：Objects.equals 防空指针、equals/hashCode 契约、HashSet 去重陷阱与 String.equals 算法
import java.util.HashSet;
import java.util.Objects;

// 反例：只重写 equals() 不重写 hashCode()，可能导致 HashSet 无法去重！
class PersonNoHashCode {
    String name;
    PersonNoHashCode(String name) { this.name = name; }
    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof PersonNoHashCode)) return false;
        return Objects.equals(name, ((PersonNoHashCode) o).name);
    }
}

// 正例：现代 Java 推荐 Objects.equals + Objects.hash 配套重写
class PersonModern {
    String name;
    String gender;
    int height;

    PersonModern(String name, String gender, int height) {
        this.name = name;
        this.gender = gender;
        this.height = height;
    }

    @Override
    public boolean equals(Object obj) {
        if (this == obj) return true;
        if (obj == null || getClass() != obj.getClass()) return false;
        PersonModern other = (PersonModern) obj;
        return height == other.height
                && Objects.equals(name, other.name)
                && Objects.equals(gender, other.gender);
    }

    @Override
    public int hashCode() {
        return Objects.hash(name, gender, height);
    }
}

// 反例 2：参数写成具体类而非 Object，构成方法重载而非重写 Object.equals(Object)！
class PersonOverloadEquals {
    String name;
    PersonOverloadEquals(String name) { this.name = name; }
    // ⚠️ 注意：这里没有 @Override，因为参数类型不是 Object！List.contains / HashSet 根本不会调用它！
    public boolean equals(PersonOverloadEquals other) {
        return other != null && Objects.equals(this.name, other.name);
    }
}

public class EqualsHashCodeContractDemo {
    // 模拟 JDK 6 String.equals(Object) 逐字符比对核心源码算法
    static boolean simulateStringEquals(String self, Object anObject) {
        if (self == anObject) return true;
        if (anObject instanceof String) {
            String another = (String) anObject;
            int n = self.length();
            if (n == another.length()) {
                char[] v1 = self.toCharArray();
                char[] v2 = another.toCharArray();
                int i = 0;
                while (n-- != 0) {
                    if (v1[i] != v2[i]) return false;
                    i++;
                }
                return true;
            }
        }
        return false;
    }

    public static void main(String[] args) {
        // 1. 现代 Objects.equals 安全处理 name == null，不会抛 NullPointerException
        PersonModern p1 = new PersonModern(null, "女", 168);
        PersonModern p2 = new PersonModern(null, "女", 168);
        System.out.println("1) Objects.equals(null安全): p1.equals(p2) = " + p1.equals(p2));
        System.out.println("   契约验证 hashCode 相等: " + (p1.hashCode() == p2.hashCode()));

        // 2. HashSet 去重对比：缺 hashCode vs 完整 hashCode
        HashSet<PersonNoHashCode> badSet = new HashSet<>();
        badSet.add(new PersonNoHashCode("小芳"));
        badSet.add(new PersonNoHashCode("小芳"));
        System.out.println("2) [陷阱] 仅重写 equals 放入 HashSet，size = " + badSet.size() + "（本应为 1！）");

        HashSet<PersonModern> goodSet = new HashSet<>();
        goodSet.add(new PersonModern("小芳", "女", 168));
        goodSet.add(new PersonModern("小芳", "女", 168));
        System.out.println("   [规范] 同时重写 equals+hashCode，size = " + goodSet.size() + "（成功去重）");

        // 3. 重载陷阱：equals(具体类) 而非 equals(Object)，以 Object 为参数调用时不会选中这个重载！
        java.util.ArrayList<PersonOverloadEquals> list = new java.util.ArrayList<>();
        list.add(new PersonOverloadEquals("小刚"));
        Object objRef = new PersonOverloadEquals("小刚");
        System.out.println("3) [陷阱] 重载 equals(Person) 而非重写 equals(Object)：");
        System.out.println("   list.contains(new PersonOverloadEquals(\"小刚\")) = "
                + list.contains(new PersonOverloadEquals("小刚")) + "（仍走 Object.equals，返回 false！）");
        System.out.println("   向上转型为 Object 调用 equals(objRef) = "
                + list.get(0).equals(objRef) + "（返回 false！务必加 @Override 防写错签名！）");

        // 4. String.equals 底层逐字符比对算法
        System.out.println("4) 模拟 String.equals(\"Java\", \"Java\") = " + simulateStringEquals("Java", "Java"));
        System.out.println("   模拟 String.equals(\"Java\", \"Javb\") = " + simulateStringEquals("Java", "Javb"));
    }
}
