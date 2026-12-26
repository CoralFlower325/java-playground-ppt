// PPT 3.3：数组默认字符串表示 ([I@...)、默认值 0 与块级局部作用域
public class ArrayMemoryAndScopeDemo {
    public static void main(String[] args) {
        int[] arr = new int[3];
        System.out.println("数组引用变量 arr（[I@十六进制哈希）= " + arr);
        System.out.println("堆中默认元素值：arr[0]=" + arr[0] + ", arr[1]=" + arr[1] + ", arr[2]=" + arr[2]);

        arr[1] = 88;
        System.out.println("修改后 arr[1] = " + arr[1]);

        {
            int a = 100;
            System.out.println("独立代码块内局部变量 a = " + a);
        }
        // 此处代码块结束，变量名 a 已超出作用域，无法再访问
        System.out.println("离开独立代码块后，变量名 a 已超出作用域。");
    }
}
