// PPT 2.1 P30–P33 & 高频陷阱：常量、变量声明初始化、字面量后缀、强转截断与 += 隐式强转
public class ConstantsAndVariablesDemo {
    // 成员变量（类属性）可以使用 public 等访问修饰符，且 JVM 会自动赋予默认值
    public int memberDefaultInt;
    public int memberInit = 0;
    public int m1 = 1, m2 = 2;

    public static void main(String[] args) {
        // 1. 符号常量（PPT 2.1 P30）
        final int MAX = 10;
        final float PI = 3.14f; // 浮点字面量默认 double，赋给 float 必须加 f/F 后缀
        long bigNum = 3000000000L; // 超过 int 范围的整数字面量必须加 L 后缀
        System.out.println("常量：MAX=" + MAX + ", PI=" + PI + ", bigNum=" + bigNum);

        // 2. 局部变量声明与初始化（PPT 2.1 P32-33：局部变量无默认值，使用前必须赋值）
        int i = 0;
        boolean truth = true;
        char c = 'A';
        float x = 3.14f;
        System.out.println("局部变量：i=" + i + ", truth=" + truth + ", c=" + c + ", x=" + x);

        ConstantsAndVariablesDemo obj = new ConstantsAndVariablesDemo();
        System.out.println("成员变量默认值：memberDefaultInt=" + obj.memberDefaultInt
                + ", m1=" + obj.m1 + ", m2=" + obj.m2);

        // 3. 强制类型转换截断、溢出与 byte -> char 显式强转（PPT 2.1 P23 勘误重点）
        int truncated = (int) 3.98;   // 直接截断小数部分，不是四舍五入 -> 3
        byte overflow = (byte) 128;   // 超出 byte[-128,127] 范围发生补码回绕 -> -128
        byte b1 = 65, b2 = 2;
        byte b3 = (byte) (b1 + b2);   // byte/short/char 运算自动提升为 int，需强转回 byte
        char fromByte = (char) b1;    // byte(有符号) 不能自动转 char(无符号)，必须显式强转 -> 'A'
        System.out.println("(int)3.98 = " + truncated + ", (byte)128 = " + overflow
                + ", b3 = " + b3 + ", (char)65 = " + fromByte);

        // 4. 复合赋值 += 自带隐式强转 vs 字符串拼接顺序
        short s = 1;
        s += 1; // 等价于 s = (short)(s + 1)，合法！而 s = s + 1 会编译报错
        System.out.println("short s += 1 -> " + s);
        System.out.println("1 + 2 + \"a\" = " + (1 + 2 + "a"));     // "3a"
        System.out.println("\"a\" + 1 + 2 = " + ("a" + 1 + 2));     // "a12"
    }
}
