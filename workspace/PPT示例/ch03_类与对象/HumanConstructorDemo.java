class HumanNew {
    public String name;
    public int height;
    public int weight;
    public String gender;

    public HumanNew(String name, String gender, int height, int weight) {
        this.name = name;
        this.gender = gender;
        this.height = height;
        this.weight = weight;
    }

    public String getInfo() {
        return "姓名：" + name + "  性别：" + gender + "  身高：" + height + "cm  体重：" + weight + "kg";
    }
}

public class HumanConstructorDemo {
    public static void main(String[] args) {
        HumanNew ym = new HumanNew("张三", "男", 226, 125);
        System.out.println(ym.getInfo());

        HumanNew pcj = new HumanNew("李四", "女", 160, 60);
        System.out.println(pcj.getInfo());
    }
}
