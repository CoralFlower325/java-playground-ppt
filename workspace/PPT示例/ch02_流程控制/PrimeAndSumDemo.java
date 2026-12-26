public class PrimeAndSumDemo {
    public static void main(String[] args) {
        int sum = 0;
        int i;
        int j;

        // 1. 计算 1+3+5+7+9
        for (i = 1; i <= 10; i++) {
            if (i % 2 == 0) {
                continue;
            }
            sum = sum + i;
        }
        System.out.println("1~10 奇数和 sum = " + sum);

        // 2. 求 50 以内的素数
        for (j = 2; j <= 50; j++) {
            for (i = 2; i <= j / 2; i++) {
                if (j % i == 0) {
                    break; // 存在真因数，不是素数，提前结束试除
                }
            }
            if (i > j / 2) { // 内层循环未被 break，说明没有因数
                System.out.println(j + " 是素数");
            }
        }
    }
}
