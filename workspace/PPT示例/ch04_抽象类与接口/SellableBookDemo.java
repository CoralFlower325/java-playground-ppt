interface Sellable {
    String getUnits();
    double getPriceUnit();
    int getAmount();
    double getWeight();
}

class JavaBook implements Sellable {
    @Override
    public String getUnits() { return "本"; }

    @Override
    public double getPriceUnit() { return 39.95; }

    @Override
    public int getAmount() { return 30; }

    @Override
    public double getWeight() { return 4.5; }
}

public class SellableBookDemo {
    public static void main(String[] args) {
        Sellable book = new JavaBook();
        System.out.println("计价单位：" + book.getUnits());
        System.out.println("单价：" + book.getPriceUnit() + " 元");
        System.out.println("库存：" + book.getAmount() + "，总重：" + book.getWeight() + " kg");
        System.out.println("库存总价：" + String.format("%.2f", book.getPriceUnit() * book.getAmount()) + " 元");
    }
}
