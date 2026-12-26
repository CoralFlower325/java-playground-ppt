class ClassRoom {
    String roomName;
    String blackBoard;

    ClassRoom(String roomName, String blackBoard) {
        this.roomName = roomName;
        this.blackBoard = blackBoard;
    }
}

public class ReferencePassDemo {
    // 场景 1：通过复制的引用修改同一间教室的黑板（外层可见）
    static void tomWriteOnBoard(ClassRoom room) {
        room.blackBoard = "周五 7-8 节 Java 考试";
    }

    // 场景 2：形参被重新赋值为另一间新教室（外层原引用不受影响）
    static void jackGoWrongRoom(ClassRoom room) {
        room = new ClassRoom("图西105", "周五 7-8 节 Java 考试");
        System.out.println("  [Jack 走错了] 他写在了：" + room.roomName + " -> " + room.blackBoard);
    }

    public static void main(String[] args) {
        ClassRoom room105 = new ClassRoom("图东105", "（空白黑板）");
        System.out.println("初始状态：" + room105.roomName + " 黑板 = " + room105.blackBoard);

        jackGoWrongRoom(room105);
        System.out.println("Jack 返回后：" + room105.roomName + " 黑板 = " + room105.blackBoard);

        tomWriteOnBoard(room105);
        System.out.println("Tom 返回后：" + room105.roomName + " 黑板 = " + room105.blackBoard);
    }
}
