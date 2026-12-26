// PPT 2.2 P17-P18：Example2_5 switch 多路分支 + 漏写 break 穿透（fall-through）对比
public class SwitchDemo {
    static void demoSwitch(int x, int y) {
        switch (x + y) {
            case 1:
                System.out.println("x+y=" + (x + y) + " -> 命中 case 1");
                break;
            case 2:
                System.out.println("x+y=" + (x + y) + " -> 命中 case 2");
                break;
            case 3:
                System.out.println("x+y=" + (x + y) + " -> 命中 case 3");
                break;
            default:
                System.out.println("x+y=" + (x + y) + " -> 未命中 1~3，进入 default");
        }
    }

    static void demoFallThrough(int level) {
        System.out.println("\n--- 漏写 break 的穿透现象 (level=" + level + ") ---");
        switch (level) {
            case 1:
                System.out.println("执行 case 1（无 break，继续向下穿透！）");
            case 2:
                System.out.println("执行 case 2（无 break，继续向下穿透！）");
            case 3:
                System.out.println("执行 case 3（遇到 break 才停止）");
                break;
            default:
                System.out.println("执行 default");
        }
    }

    public static void main(String[] args) {
        demoSwitch(1, 0);
        demoSwitch(1, 1);
        demoSwitch(2, 1);
        demoSwitch(5, 5);
        demoFallThrough(1);
    }
}
