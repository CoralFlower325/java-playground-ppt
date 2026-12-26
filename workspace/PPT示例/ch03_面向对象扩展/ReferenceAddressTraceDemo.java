// PPT 3.3 P31：图东/图西双教室默认字符串中的十六进制哈希值 vs hashCode 十进制 + swap 失败陷阱
class TraceRoom {
    String name;
    String board = "空白黑板";
    TraceRoom(String name) { this.name = name; }
}

public class ReferenceAddressTraceDemo {
    // 尝试重定向形参 room：只改了方法栈帧里局部引用指向，调用方的 tuDong 纹丝不动！
    static void switchRoomInMethod(TraceRoom room) {
        room = new TraceRoom("图西 201");
        room.board = "Tom 写在图西黑板上的字";
        System.out.println("  方法内部新 room.toString() = " + room
                + " | hashCode十进制=" + room.hashCode()
                + " | 十六进制=" + Integer.toHexString(room.hashCode()));
    }

    // 经典面试/期末陷阱：Java 无法通过 swap(a, b) 交换调用方的引用变量！
    static void swapFailed(TraceRoom a, TraceRoom b) {
        TraceRoom tmp = a;
        a = b;
        b = tmp;
    }

    public static void main(String[] args) {
        TraceRoom tuDong = new TraceRoom("图东 105");
        TraceRoom tuXi = new TraceRoom("图西 201");

        System.out.println("=== 1. toString() 十六进制与 hashCode() 十进制完全对应 ===");
        System.out.println("  调用前 tuDong.toString()   = " + tuDong
                + " | hashCode十进制=" + tuDong.hashCode()
                + " | 十六进制=" + Integer.toHexString(tuDong.hashCode()));
        switchRoomInMethod(tuDong);
        System.out.println("  调用后 tuDong.name=" + tuDong.name + ", board=" + tuDong.board);

        System.out.println("\n=== 2. 经典陷阱：swapFailed 无法交换调用方引用 ===");
        swapFailed(tuDong, tuXi);
        System.out.println("  swapFailed 后：tuDong 仍是 " + tuDong.name + "，tuXi 仍是 " + tuXi.name);
    }
}
