class StudentInfo {
    private long id;
    private char gender;
    private int classID;

    public long getID() {
        return id;
    }

    public boolean setID(long aID) {
        if (aID >= 0) {
            id = aID;
            return true;
        }
        return false;
    }

    public void setGender(char gender) {
        this.gender = gender;
    }

    public void setClassID(int classID) {
        this.classID = classID;
    }

    public String getInfo() {
        return "学号：" + id + "，性别：" + gender + "，班级：" + classID;
    }
}

public class EncapsulationStudentDemo {
    public static void main(String[] args) {
        StudentInfo stu = new StudentInfo();
        System.out.println("设置负数 -5 是否成功：" + stu.setID(-5));
        System.out.println("设置正常学号 2024001 是否成功：" + stu.setID(2024001));
        stu.setGender('男');
        stu.setClassID(1);
        System.out.println(stu.getInfo());
    }
}
