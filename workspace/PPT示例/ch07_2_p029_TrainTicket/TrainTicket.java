class ThreadWindow extends Thread {
    private int tickets = 10;

    public void run() {
        while (tickets > 0) {
            System.out.println(getName() + " 卖出 " + tickets--);
        }
    }
}

class RunnableWindow implements Runnable {
    private int tickets = 10;

    public void run() {
        while (tickets > 0) {
            System.out.println(Thread.currentThread().getName() + " 卖出 " + tickets--);
        }
    }
}

public class TrainTicket {
    public static void main(String[] args) throws InterruptedException {
        System.out.println("两个 ThreadWindow 对象");
        ThreadWindow a = new ThreadWindow();
        ThreadWindow b = new ThreadWindow();
        a.start();
        b.start();
        a.join();
        b.join();

        System.out.println("共用一个 RunnableWindow 对象");
        RunnableWindow window = new RunnableWindow();
        new Thread(window, "窗口一").start();
        new Thread(window, "窗口二").start();
    }
}
