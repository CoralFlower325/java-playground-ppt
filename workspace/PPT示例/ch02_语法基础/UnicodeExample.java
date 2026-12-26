public class UnicodeExample {
    public static void main(String[] args) {
        char chineseWord = '语';
        char englishWord = 'a';
        char russianWord = 'й'; // 俄语字符

        System.out.println("英语 'a' 在 Unicode 表中的顺序位置：" + (int) englishWord);
        System.out.println("俄语 'й' 在 Unicode 表中的顺序位置：" + (int) russianWord);
        System.out.println("汉语 \"语\" 在 Unicode 表中的顺序位置：" + (int) chineseWord);

        int p1 = 97, p2 = 1081, p3 = 35821;
        System.out.println("Unicode 表第 97 位字符：" + (char) p1);
        System.out.println("Unicode 表第 1081 位字符：" + (char) p2);
        System.out.println("Unicode 表第 35821 位字符：" + (char) p3);
    }
}
