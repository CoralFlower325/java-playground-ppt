package mycake;

import mypie.Pie;

class Cake {
    void f() {
        System.out.println("Cake.f() 来自 mycake 包");
    }
}

public class CakeAndPie {
    public static void main(String[] args) {
        Cake c = new Cake();
        c.f();

        Pie p = new Pie();
        p.f();
    }
}
