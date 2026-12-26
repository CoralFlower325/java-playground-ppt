// PPT 2.2 P37–P40：数组动态/静态/匿名初始化、中括号位置差异与 SCJP 合法写法
import java.util.Arrays;

public class ArrayInitAndDeclDemo {
    static class StudentStub {
        String name;
        StudentStub(String name) { this.name = name; }
        public String toString() { return name; }
    }

    public static void main(String[] args) {
        // 1. 动态初始化（先声明再 new 分配长度，元素取默认值 0）
        int[] dyn = new int[5];
        dyn[0] = 10;
        System.out.println("1) 动态初始化：" + Arrays.toString(dyn));

        // 2. 静态初始化与先声明后匿名数组初始化（PPT 2.2 P37）
        int a[] = {1, 2, 3, 4, 5};
        int[] d;
        d = new int[]{1, 2, 3, 4, 5};
        System.out.println("2) 静态初始化 a = " + Arrays.toString(a));
        System.out.println("   匿名数组   d = " + Arrays.toString(d));

        // 3. 中括号位置对同声明多个变量的影响（PPT 2.2 P38）
        // 推荐写成 Type[] a, b：两者都是数组
        StudentStub[] myStudents = {new StudentStub("张三")}, herStudents = {new StudentStub("李四")};
        // 若写成 Type a[], b：仅 a 是数组，b 是单个对象！
        StudentStub arrOnly[] = {new StudentStub("王五")}, singleObj = new StudentStub("赵六");
        System.out.println("3) Type[] 写法两者均为数组：" + Arrays.toString(myStudents) + " / " + Arrays.toString(herStudents));
        System.out.println("   Type a[], b：arrOnly 为数组 " + Arrays.toString(arrOnly) + "，singleObj 为单个对象 " + singleObj);

        // 4. PPT 2.2 P39-40 SCJP 7 题中全部 4 个原版合法声明（3 个非法题见挑错练习 err07）
        int iArray2[];                    // ✅ 合法（仅声明数组引用，尚未分配内存）
        int iArray3[] = new int[10];      // ✅ 合法
        int[] iArray5 = new int[10];      // ✅ 合法
        int iArray7[] = null;             // ✅ 合法（证明数组属于引用数据类型，可赋 null！）
        iArray2 = new int[]{7, 8};
        System.out.println("4) SCJP 合法数组：iArray2.length=" + iArray2.length
                + ", iArray3.length=" + iArray3.length
                + ", iArray5.length=" + iArray5.length
                + ", iArray7=" + iArray7);
    }
}
