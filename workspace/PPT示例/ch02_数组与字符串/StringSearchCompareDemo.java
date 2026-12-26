public class StringSearchCompareDemo {
    public int doSearch(String str, String substr) {
        return str.indexOf(substr);
    }

    public int compareStrings(String str1, String str2) {
        return str1.compareTo(str2);
    }

    public static void main(String[] args) {
        StringSearchCompareDemo example = new StringSearchCompareDemo();

        // 1. 对应 Example3_4：子串查找 indexOf
        String str = args.length >= 2 ? args[0] : "an apple a day";
        String substr = args.length >= 2 ? args[1] : "day";
        System.out.println("在 \"" + str + "\" 中查找 \"" + substr + "\"：");
        int index = example.doSearch(str, substr);
        if (index != -1) {
            System.out.println("找到子串，起始下标位置 = " + index);
        } else {
            System.out.println("未找到该子串");
        }

        System.out.println("--------------------------------");

        // 2. 对应 Example3_5：字符串字典序比较 compareTo
        String s1 = "All good things";
        String s2 = "All good people";
        System.out.println("比较 \"" + s1 + "\" 与 \"" + s2 + "\"：");
        int result = example.compareStrings(s1, s2);
        if (result < 0) {
            System.out.println("String 1 小于 String 2");
        } else if (result > 0) {
            System.out.println("String 1 大于 String 2");
        } else {
            System.out.println("两个字符串相等");
        }
    }
}
