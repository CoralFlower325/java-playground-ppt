// PPT 2.1 P43：非短路逻辑与 (&) vs 短路逻辑与 (&&) 经典对照
public class ShortCircuitLogicDemo {
    public static void main(String[] args) {
        // 1. 非短路 &：即使左侧 b 为 false，右侧 (i++) > 0 依然会被求值，i 自增为 11
        boolean b1 = false;
        int i1 = 10;
        if (b1 & (i1++) > 0) {
            System.out.println("非短路 & 分支 true");
        } else {
            System.out.println("非短路 &：b1=false 但右侧仍执行，最终 i1 = " + i1); // 11
        }

        // 2. 短路 &&：左侧 b 为 false 时直接短路跳过右侧，i2 保持 10 不变
        boolean b2 = false;
        int i2 = 10;
        if (b2 && (i2++) > 0) {
            System.out.println("短路 && 分支 true");
        } else {
            System.out.println("短路 &&：左侧 false 直接短路跳过右侧，最终 i2 = " + i2); // 10
        }
    }
}
