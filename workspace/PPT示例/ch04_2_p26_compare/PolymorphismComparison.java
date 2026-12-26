abstract class Animal {
    public abstract void makeSound();
}
class Dog extends Animal {
    public void makeSound() { System.out.println("小狗：汪汪"); }
}
class Cat extends Animal {
    public void makeSound() { System.out.println("小猫：喵喵"); }
}

interface USB {
    void connect();
    void disconnect();
}
class USBdisk implements USB {
    public void connect() { System.out.println("U 盘连接"); }
    public void disconnect() { System.out.println("U 盘断开"); }
}
class USBPrinter implements USB {
    public void connect() { System.out.println("打印机连接"); }
    public void disconnect() { System.out.println("打印机断开"); }
}

public class PolymorphismComparison {
    public static void main(String[] args) {
        Dog d = new Dog();
        Cat c = new Cat();
        Animal a = d;
        a.makeSound();
        a = c;
        a.makeSound();

        USBdisk ud = new USBdisk();
        USBPrinter up = new USBPrinter();
        USB u = ud;
        u.connect();
        u.disconnect();
        u = up;
        u.connect();
        u.disconnect();
    }
}
