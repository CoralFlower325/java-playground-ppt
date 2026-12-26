// PPT 1.2 P57：Java 三种注释规范演示（单行、多行、Javadoc 文档注释）

/**
 * 文档注释（Javadoc）：可用 javadoc 工具自动提取生成 API 网页文档。
 * @author Java 课程示例
 * @version 1.0
 */
public class CommentStylesDemo {
    /**
     * 计算两个整数之和
     * @param a 第一个加数
     * @param b 第二个加数
     * @return 两数之和
     */
    public static int add(int a, int b) {
        return a + b; // 单行注释：从 // 开始直到本行末尾
    }

    public static void main(String[] args) {
        /*
         * 多行注释：可跨越多行。
         * 注意：Java 的多行注释不允许嵌套（/* 内不能再套 /* ... * /）！
         */
        int sum = add(12, 30);
        System.out.println("三种注释均不参与编译执行，add(12, 30) = " + sum);
    }
}
