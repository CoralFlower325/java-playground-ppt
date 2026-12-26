// PPT 2.2 P45–P46：创建字符串的 3 种方式、重载构造方法及 == vs equals() 对比
public class StringCreateAndCtorDemo {
    public static void main(String[] args) {
        // 1. 创建字符串的 3 种方式（PPT 2.2 P45）
        String s1 = "abc";                       // 方式 1：字面量直接赋值（进入常量池）
        String s2 = new String("this is a string"); // 方式 2：new 构造器（堆中新建对象）
        String s3 = null;                        // 方式 3：先声明 null，后续再赋值
        s3 = "this is a string";
        System.out.println("1) 三种创建方式：" + s1 + " | " + s2 + " | " + s3);

        // 2. String 重载构造方法（PPT 2.2 P46）
        char[] data = {'a', 'b', 'c', 'd', 'e'};
        String fromChars = new String(data);
        String fromSubChars = new String(data, 1, 3); // 从下标 1 开始取 3 个 -> "bcd"
        byte[] bytes = {74, 97, 118, 97};             // ASCII: "Java"
        String fromBytes = new String(bytes, 0, 4);
        System.out.println("2) char[] 构造：" + fromChars + "，切片：" + fromSubChars + "，byte[] 构造：" + fromBytes);

        // 3. 高频必考：== 比较是否引用同一个对象 vs equals() 比较内容
        String a = "hello";
        String b = "hello";
        String c = new String("hello");
        System.out.println("3) a == b : " + (a == b));           // true（常量池复用）
        System.out.println("   a == c : " + (a == c));           // false（堆中不同对象）
        System.out.println("   a.equals(c) : " + a.equals(c));   // true（内容完全相同）
    }
}
