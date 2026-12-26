import java.util.*;
import java.sql.*;
import java.util.Date; // 显式指定默认 Date 使用 java.util.Date
import static java.lang.Math.sqrt; // 静态导入方法（JDK 5+）

public class TwoDateAndStaticImportDemo {
    public static String twice(String s) {
        return s + s;
    }

    public static void main(String[] args) {
        Date utilDate = new Date();
        java.sql.Date sqlDate = new java.sql.Date(utilDate.getTime());

        System.out.println("java.util.Date：" + utilDate);
        System.out.println("java.sql.Date ：" + sqlDate);
        System.out.println("静态导入 sqrt(25) = " + sqrt(25));
        System.out.println("twice(\"pizza\") = " + twice("pizza"));
    }
}
