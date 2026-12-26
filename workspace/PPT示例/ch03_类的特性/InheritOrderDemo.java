class AnimalBase {
    static {
        System.out.println("1. static block in Animal");
    }

    public AnimalBase() {
        System.out.println("3. create an Animal object");
    }
}

class DogSub extends AnimalBase {
    static {
        System.out.println("2. static block in Dog");
    }

    public DogSub() {
        System.out.println("4. create a Dog object");
    }
}

public class InheritOrderDemo {
    public static void main(String[] args) {
        DogSub d = new DogSub();
    }
}
