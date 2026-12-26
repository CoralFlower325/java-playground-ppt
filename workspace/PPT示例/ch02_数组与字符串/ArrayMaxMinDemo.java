public class ArrayMaxMinDemo {
    public static void main(String[] args) {
        final int SIZE = 10;
        int[] table = new int[SIZE];

        for (int i = 0; i < table.length; i++) {
            table[i] = (int) (Math.random() * 100); // 产生 0~99 随机数
        }

        System.out.print("table:");
        for (int val : table) { // 增强 for-each 遍历（对应 PPT P29）
            System.out.print(" " + val);
        }
        System.out.println();

        int max = table[0];
        int min = table[0];
        for (int i = 1; i < table.length; i++) {
            if (table[i] > max) max = table[i];
            if (table[i] < min) min = table[i];
        }

        System.out.println("Max = " + max);
        System.out.println("Min = " + min);
    }
}
