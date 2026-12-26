class BasicCar {
    int speed = 60;

    // 重载 1：无参急刹
    void pushBreak() {
        speed = 0;
        System.out.println("普通汽车急刹，当前速度 = " + speed);
    }

    // 重载 2：带参减速（同名不同参数列表）
    void pushBreak(int deltaSpeed) {
        speed = Math.max(0, speed - deltaSpeed);
        System.out.println("普通汽车减速 " + deltaSpeed + "，当前速度 = " + speed);
    }
}

class TrashCar extends BasicCar {
    // 重写父类的无参 pushBreak()
    @Override
    void pushBreak() {
        speed = Math.max(0, speed - 10);
        System.out.println("环卫车缓慢刹车（重写），当前速度 = " + speed);
    }
}

public class OverloadOverrideDemo {
    public static void main(String[] args) {
        BasicCar car = new BasicCar();
        car.pushBreak(15); // 调用带参重载
        car.pushBreak();   // 调用无参重载

        TrashCar tc = new TrashCar();
        tc.pushBreak();    // 调用子类重写的方法
    }
}
