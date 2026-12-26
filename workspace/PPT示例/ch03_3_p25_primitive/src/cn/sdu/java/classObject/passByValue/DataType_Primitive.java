package cn.sdu.java.classObject.passByValue;

public class DataType_Primitive {

    public void testPassInt(int j) {
        j = 123;
    }
    public static void main(String[] args) {
        int i = 12;
        DataType_Primitive dtp = new DataType_Primitive();
        dtp.testPassInt(i);
        System.out.println(i);
    }

}
