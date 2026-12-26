// PPT 2.1 P44 (Example2_3) & P45 (P30)：位运算异或 (^) 加密与解密演示
// 原理：同一字符连续两次与相同密钥异或，会精确还原为原文 -> (c ^ key) ^ key == c
public class XorCipherDemo {
    static void runCipher(char secret, String label) {
        char a1 = '十', a2 = '点', a3 = '进', a4 = '攻';
        System.out.println("=== " + label + " (secret = '" + secret + "') ===");
        System.out.println("原文：" + a1 + a2 + a3 + a4);

        a1 = (char) (a1 ^ secret);
        a2 = (char) (a2 ^ secret);
        a3 = (char) (a3 ^ secret);
        a4 = (char) (a4 ^ secret);
        System.out.println("密文：" + a1 + a2 + a3 + a4);

        a1 = (char) (a1 ^ secret);
        a2 = (char) (a2 ^ secret);
        a3 = (char) (a3 ^ secret);
        a4 = (char) (a4 ^ secret);
        System.out.println("解密还原：" + a1 + a2 + a3 + a4);
    }

    public static void main(String[] args) {
        runCipher('8', "PPT 2.1 P44 Example2_3");
        System.out.println();
        runCipher('A', "PPT 2.1 P45 JCreator 变体 P30");
    }
}
