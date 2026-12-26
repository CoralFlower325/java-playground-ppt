public class BreakContinueDemo {
    public static void main(String[] args) {
        breakAndContinue();
    }

    public static void breakAndContinue() {
        System.out.println("start");
        System.out.println("============");

        for (int i = 1; i <= 8; i++) {
            if (i == 2) {
                System.out.println("不 continue，也不 break");
            }
            if (i == 4) {
                continue; // continue 以下语句本次不执行
            }
            if (i == 6) {
                break; // break 直接退出整个 for 循环
            }
            System.out.println(i);
            System.out.println("============");
        }

        System.out.println("over");
    }
}
