public class PassByValueDemo {
    private void test1(int a) {
        a = 5;
        System.out.println("test1 方法中的 a = " + a);
    }

    // 补充对照：String 虽然是引用类型，但因其不可变性，
    // 方法内重新赋值 s = "modified" 只改变形参指向，调用方原字符串不会变化！
    private void testString(String s) {
        s = "modified";
        System.out.println("testString 方法中的 s = " + s);
    }

    public static void main(String[] args) {
        PassByValueDemo t = new PassByValueDemo();
        int a = 3;
        t.test1(a);
        System.out.println("main 方法中的 a = " + a);

        String text = "original";
        t.testString(text);
        System.out.println("main 方法中的 text 仍为 = " + text);
    }
}
