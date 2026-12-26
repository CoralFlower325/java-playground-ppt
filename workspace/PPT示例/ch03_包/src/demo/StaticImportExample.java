// PPT 3.4：真实跨包 import static utils.Repetition.twice; 演示
package demo;

import static utils.Repetition.twice;

public class StaticImportExample {
    public static void main(String[] args) {
        // 静态导入后，无需写 Repetition.twice(...)，直接调用 twice(...)
        System.out.println("import static utils.Repetition.twice -> " + twice("pizza"));
    }
}
