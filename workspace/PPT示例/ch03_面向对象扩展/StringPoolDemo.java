public class StringPoolDemo {
    public static void main(String[] args) {
        // 1. 常量池复用
        String s1 = "abc";
        String s2 = "abc";
        System.out.println("s1 == s2 : " + (s1 == s2));
        System.out.println("s1.equals(s2) : " + s1.equals(s2));

        // 2. new String() 每次在堆上创建新对象
        String s3 = new String("abc");
        String s4 = new String("abc");
        System.out.println("s3 == s4 : " + (s3 == s4));
        System.out.println("s3.equals(s4) : " + s3.equals(s4));
        System.out.println("s1 == s3 : " + (s1 == s3));
        System.out.println("s1.equals(s3) : " + s1.equals(s3));

        // 3. 变量拼接在运行期产生新对象
        String s5 = "ab";
        String s6 = "cd";
        String s7 = s5 + s6;
        String s8 = "abcd";
        System.out.println("s7 == s8 : " + (s7 == s8));
        System.out.println("s7.equals(s8) : " + s7.equals(s8));
    }
}
