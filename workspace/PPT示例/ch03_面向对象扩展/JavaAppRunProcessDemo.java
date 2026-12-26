// PPT 3.3：JavaAppRunProcess 完整栈/堆内存追踪示例
class TraceHuman {
    String name;
    int height;
    int weight;

    TraceHuman(String name, int height, int weight) {
        this.name = name;
        this.height = height;
        this.weight = weight;
    }

    @Override
    public String toString() {
        return name + "(身高=" + height + "cm, 体重=" + weight + "kg)";
    }
}

public class JavaAppRunProcessDemo {
    // 基本类型传值：修改形参不会影响调用方
    static boolean guess(int myGuess, int actualHeight) {
        myGuess = myGuess + 10; // 仅修改方法栈帧内的副本
        return myGuess == actualHeight;
    }

    // 引用类型传值：复制引用值，通过副本修改同一个对象，调用方也能看到变化
    static void setChange(TraceHuman h, int newHeight, int newWeight) {
        h.height = newHeight;
        h.weight = newWeight;
    }

    public static void main(String[] args) {
        TraceHuman yao = new TraceHuman("姚明", 220, 120);
        TraceHuman liu = new TraceHuman("刘翔", 189, 74);
        TraceHuman lin = new TraceHuman("林丹", 178, 70);

        int myGuess = 216;
        boolean hit = guess(myGuess, yao.height);
        System.out.println("1) 调用 guess 后：hit=" + hit + ", 调用方 myGuess 仍为 " + myGuess);

        System.out.println("2) 修改前 yao = " + yao);
        setChange(yao, 226, 128);
        System.out.println("   setChange 修改堆属性后 yao = " + yao);
        System.out.println("3) 其他堆对象互不影响：" + liu + " | " + lin);
    }
}
