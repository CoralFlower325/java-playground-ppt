class SyncThread implements Runnable {
    private static int count;

    public SyncThread() {
        count = 0;
    }

    public void run() {
        synchronized(this) {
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

    public int getCount() {
        return count;
    }
}

public class SyncThreadTest {
    public static void main(String[] args) {
        SyncThread task = new SyncThread();
        Thread a = new Thread(task, "甲");
        Thread b = new Thread(task, "乙");
        a.start();
        b.start();
    }
}
