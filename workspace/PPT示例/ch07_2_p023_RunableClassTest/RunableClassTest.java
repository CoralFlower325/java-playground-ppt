class RunableClass implements Runnable {
    private String name ;       // 表示线程的名称
    public RunableClass(String name){
        this.name = name ;
    }

    public void run(){  // 覆写run()方法，作为线程的操作主体
        for(int i=0;i<10;i++){
            System.out.println(name + "运行，i = " + i) ;
        }
    }
}

public class RunableClassTest {
    public static void main(String args[]) {
        RunableClass rc1 = new RunableClass("线程一");
        RunableClass rc2 = new RunableClass("线程二");
        Thread t1 = new Thread(rc1);
        Thread t2 = new Thread(rc2);
        t1.start(); // 启动多线程
        t2.start(); // 启动多线程
    }
}
