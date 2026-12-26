// PPT 2.1 P48：课堂魔鬼运算符优先级与自增/移位推演（原 PPT 类名 Language）
public class OperatorPrecedenceDemo {
    public static void main(String[] args) {
        // 上半题 1：经典的 i = i++ 陷阱
        // 后置 ++ 先将旧值 5 压入操作数栈，再把局部变量表中的 i 增为 6，最后赋值操作又把栈顶的 5 写回 i！
        int i = 5;
        i = i++;
        System.out.println("1) i = 5; i = i++; 结果 i = " + i); // 5

        // 上半题 2：从左到右依次求值操作数
        // (x++) 取 5 后 x=6；(++x) 先 x=7 后取 7；(x*10) 为 7*10=70；5 + 7 + 70 = 82
        int x = 5;
        int y = (x++) + (++x) + (x * 10);
        System.out.println("2) y = (x++) + (++x) + (x*10) -> y = " + y + ", 最终 x = " + x); // 82, 7

        // 下半题：多运算符优先级（单目 > 乘除取余 > 加减 > 移位）+ 从左到右求值
        // 步骤拆解（a=5, b=4）：
        //   a++  取 5 (a->6)
        //   --b  b->3 取 3
        //   ++a  a->7 取 7
        //   b--  取 3 (b->2)
        //   a--  取 7 (a->6)
        // 表达式等价于：(5 - (3 * 7 / 3)) >> (2 % 7) = (5 - 7) >> 2 = (-2) >> 2 = -1
        int a = 5, b = 4;
        int c = a++ - --b * ++a / b-- >> 2 % a--;
        System.out.println("3) c = a++ - --b * ++a / b-- >> 2 % a--");
        System.out.println("   结果 c = " + c + ", 最终 a = " + a + ", b = " + b); // -1, 6, 2
    }
}
