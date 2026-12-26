class Car {
    String destination;      // 目的地
    int currentSpeed;        // 当前速度（默认 0）
    int cruisingSpeed;       // 巡航速度
    int remainingBattery;    // 剩余电量

    public void accelerate() {
        currentSpeed = cruisingSpeed;
        System.out.println("目的地：" + destination + "，已加速至 " + cruisingSpeed + " 公里/小时的巡航速度");
    }

    public void switchLanes() {
        System.out.println("车道变更结束");
    }
}

public class CarDemo {
    public static void main(String[] args) {
        Car car = new Car();
        car.destination = "天安门";
        car.remainingBattery = 85;
        int speed = car.currentSpeed;
        car.cruisingSpeed = speed + 60;
        car.accelerate();
        car.switchLanes();
    }
}
