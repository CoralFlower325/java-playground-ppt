class ThreadClass extends Thread {
    private String name ;       // 表示线程的名称
    public ThreadClass(String name){
        this.name = name ;
    }

    public void run(){  // 覆写run()方法，作为线程的操作主体
        for(int i=0;i<10;i++){
            System.out.println(name + "运行，i = " + i) ;
        }
    }
}

public class ThreadClassTest {
    public static void main(String args[]){
        ThreadClass tc1 = new ThreadClass("线程一");
        ThreadClass tc2 = new ThreadClass("线程二");
        tc1.start() ;   // 调用线程主体
        tc2.start() ;   // 调用线程主体
    }
}
