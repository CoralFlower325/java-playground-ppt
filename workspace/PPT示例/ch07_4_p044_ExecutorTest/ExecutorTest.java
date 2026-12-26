import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public class ExecutorTest {
    public static void main(String[] args) {
        ExecutorService pool = Executors.newSingleThreadExecutor();
        pool.execute(new RunableClass("任务一"));
        pool.execute(new RunableClass("任务二"));
        pool.shutdown();
    }
}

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
