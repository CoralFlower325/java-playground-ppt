// PPT 3.4：带 package 声明的独立包权限类命令行运行演示
// 命令行编译需加 -d，运行必须写全限定类名：java mycake.CakeStandalone
package mycake;

class CakeStandalone {
    public static void main(String[] args) {
        System.out.println("mycake.CakeStandalone：带包类必须以全限定类名运行！");
    }
}
