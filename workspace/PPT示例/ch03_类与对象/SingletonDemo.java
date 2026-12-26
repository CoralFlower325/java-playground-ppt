class Singleton {
    private static Singleton uniqueInstance;

    private Singleton() {
        System.out.println("Singleton 唯一实例已创建！");
    }

    public static Singleton getInstance() {
        if (uniqueInstance == null) {
            uniqueInstance = new Singleton();
        }
        return uniqueInstance;
    }
}

public class SingletonDemo {
    public static void main(String[] args) {
        Singleton s1 = Singleton.getInstance();
        Singleton s2 = Singleton.getInstance();
        System.out.println("s1 == s2 ? " + (s1 == s2));
    }
}
