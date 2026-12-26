// 【挑错练习 15 · 第 4.1 章】PPT 4.1 P21 改编自 Triangle，集中检查两条 return 语句！
// 来源：PPT 4.1 · P21
public class TrianglePptBugsError {
    double a, b, c;

    // ❌ 错误 1：构造器不能有返回值（return bool; 报错 unexpected return value）
    public TrianglePptBugsError(double a, double b, double c) {
        boolean bool = (a + b > c && a + c > b && b + c > a);
        this.a = a;
        this.b = b;
        this.c = c;
        return bool; // ❌ 删除此行即可修复错误 1
    }

    // ❌ 错误 2：if 和 else 分支均已 return，末尾的 return 0; 成为不可达语句（unreachable statement）
    public double area() {
        if (a + b > c && a + c > b && b + c > a) {
            double p = (a + b + c) / 2.0;
            return Math.sqrt(p * (p - a) * (p - b) * (p - c));
        } else {
            return -1;
        }
        return 0; // ❌ 删除此行即可修复错误 2
    }

    public static void main(String[] args) {
        TrianglePptBugsError t = new TrianglePptBugsError(3, 4, 5);
        System.out.println("面积 = " + t.area());
    }
}
