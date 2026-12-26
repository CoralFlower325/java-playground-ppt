abstract class PolyAnimal {
    public abstract void makeSound();
}

class PolyDog extends PolyAnimal {
    @Override
    public void makeSound() {
        System.out.println("小狗：汪汪汪！");
    }
}

class PolyCat extends PolyAnimal {
    @Override
    public void makeSound() {
        System.out.println("小猫：喵喵喵~");
    }
}

public class PolymorphismAnimalDemo {
    // 依赖抽象父类，不写 if-else 类型判断
    public static void triggerSound(PolyAnimal animal) {
        animal.makeSound();
    }

    public static void main(String[] args) {
        PolyAnimal a;
        PolyDog d = new PolyDog();
        PolyCat c = new PolyCat();

        a = d;
        triggerSound(a);

        a = c;
        triggerSound(a);
    }
}
