class SyncThread implements Runnable {
    private static int count;

    public SyncThread() {
        count = 0;
    }

    public static void method() {
        synchronized(SyncThread.class) {
            for (int i = 0; i < 5; i ++) {
                try {
                    System.out.println(Thread.currentThread().getName() + ":" + (count++));
                    Thread.sleep(100);
                } catch (InterruptedException e) {
                    e.printStackTrace();
                }
            }
        }
    }

    public void run() {
        method();
    }
}

public class SyncThreadTest {
    public static void main(String[] args) {
        Thread a = new Thread(new SyncThread(), "甲");
        Thread b = new Thread(new SyncThread(), "乙");
        a.start();
        b.start();
    }
}
