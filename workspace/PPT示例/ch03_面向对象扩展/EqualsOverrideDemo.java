class PersonEq {
    private String name;
    private char gender;
    private int height;

    public PersonEq(String name, char gender, int height) {
        this.name = name;
        this.gender = gender;
        this.height = height;
    }

    public String getName() { return name; }
    public char getGender() { return gender; }
    public void setGender(char gender) { this.gender = gender; }

    @Override
    public boolean equals(Object obj) {
        if (obj == null) return false;
        if (this == obj) return true;
        if (this.getClass() == obj.getClass()) {
            PersonEq u = (PersonEq) obj;
            return this.name.equals(u.name)
                && this.gender == u.gender
                && this.height == u.height;
        }
        return false;
    }
}

public class EqualsOverrideDemo {
    public static void main(String[] args) {
        // 1. 演示引用共享（并非复制对象）
        PersonEq xiaoGang = new PersonEq("小刚", 'M', 175);
        PersonEq alias = xiaoGang;
        alias.setGender('F');
        System.out.println("修改 alias 后，xiaoGang.gender 也变成了：" + xiaoGang.getGender());

        // 2. 演示重写 equals 按内容比较两个独立对象
        PersonEq p1 = new PersonEq("小芳", 'F', 165);
        PersonEq p2 = new PersonEq("小芳", 'F', 165);
        System.out.println("p1 == p2（是否同一对象）：" + (p1 == p2));
        System.out.println("p1.equals(p2)（比内容）：" + p1.equals(p2));
    }
}
