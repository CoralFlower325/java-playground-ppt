final class C1 {
    final void m1() {}
}

class C2 extends C1 {
}

public class FinalClassDemo {
    public static void main(String[] args) {
        C2 child = new C2();
        child.m1();
    }
}
