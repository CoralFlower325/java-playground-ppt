class Father {
    int i = 1;

    public Father() {
        System.out.println("Create a Father");
    }

    public void fatherMethod() {
        System.out.println("Father original method");
    }
}

class Son extends Father {
    public Son() {
        super(); // 调用父类无参构造方法
        System.out.println("Create a Son");
    }

    public void updateValue(int i) {
        this.i = 2 * i; // this.i 指向成员变量，i 指向参数
        System.out.println("this.i 更新为：" + this.i);
    }

    @Override
    public void fatherMethod() {
        super.fatherMethod(); // 先复用父类实现
        System.out.println("Son add some code");
    }
}

public class ThisAndSuperDemo {
    public static void main(String[] args) {
        Son son = new Son();
        son.fatherMethod();
        son.updateValue(10);
    }
}
