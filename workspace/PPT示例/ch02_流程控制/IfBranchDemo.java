public class IfBranchDemo {
    public static void main(String[] args) {
        // 1. 对应 PPT Example2_4：独立条件判断
        int math = 65;
        int english = 85;
        if (math > 60) {
            System.out.println("数学及格了");
        } else {
            System.out.println("数学不及格");
        }

        if (english > 90) {
            System.out.println("英语是优");
        } else {
            System.out.println("英语不是优");
        }

        if (math > 60 && english > 90) {
            System.out.println("英语是优，数学也及格了");
        }
        System.out.println("我在学习控制语句");

        // 2. 对应 PPT P14：互斥分数段应使用 else if
        int score = 85;
        System.out.print("分数 " + score + " 的等级：");
        if (score >= 90) {
            System.out.println("优");
        } else if (score >= 80) {
            System.out.println("良");
        } else if (score >= 70) {
            System.out.println("中");
        } else if (score >= 60) {
            System.out.println("及格");
        } else {
            System.out.println("不及格");
        }
    }
}
