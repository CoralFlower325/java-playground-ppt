// 【挑错练习 12 · 第 3.4 章】PPT 3.4 原题 TwoDate：同时通配符导入引发 Date 同名冲突！
// 来源：PPT 3.4 · P13
import java.util.*;
import java.sql.*;
// 附注：import System.out; 也是非法语法（导入静态成员必须写 import static java.lang.System.out;）

public class TwoDateAmbiguousError {
    public static void main(String[] args) {
        // ❌ 报错：对 Date 的引用不明确（java.util.Date 与 java.sql.Date 冲突）
        // ✅ 修复方案 1：在顶部显式追加单类导入 import java.util.Date;
        // ✅ 修复方案 2：直接使用全限定名 java.util.Date today = new java.util.Date();
        Date today = new Date();
        System.out.println(today);
    }
}
