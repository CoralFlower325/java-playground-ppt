class TicketWindow implements Runnable {
    private int tickets = 10;

    public void run() {
        while (true) {
            synchronized (this) {
                if (tickets == 0) {
                    return;
                }
                System.out.println(Thread.currentThread().getName() + " 卖出 " + tickets);
                tickets--;
            }
        }
    }
}

class ThreadWindow extends Thread {
    private TicketWindow window;

    public ThreadWindow(TicketWindow window, String name) {
        super(name);
        this.window = window;
    }

    public void run() {
        window.run();
    }
}

public class TrainTicketSync {
    public static void main(String[] args) throws InterruptedException {
        System.out.println("继承 Thread，共用一份余票");
        TicketWindow first = new TicketWindow();
        ThreadWindow a = new ThreadWindow(first, "窗口一");
        ThreadWindow b = new ThreadWindow(first, "窗口二");
        a.start();
        b.start();
        a.join();
        b.join();

        System.out.println("实现 Runnable，共用一份余票");
        TicketWindow second = new TicketWindow();
        new Thread(second, "窗口一").start();
        new Thread(second, "窗口二").start();
    }
}
