abstract class Figure {
    private String shape;

    public Figure(String shape) {
        this.shape = shape;
    }

    public abstract double area();

    public void print() {
        System.out.println(this.shape + " 面积为：" + String.format("%.2f", this.area()));
    }
}

class Circle extends Figure {
    double r;

    Circle(double r) {
        super("圆形");
        this.r = r;
    }

    @Override
    public double area() {
        return 3.14 * r * r;
    }
}

class Triangle extends Figure {
    double sideA, sideB, sideC;
    boolean valid;

    Triangle(double a, double b, double c) {
        super("三角形");
        sideA = a;
        sideB = b;
        sideC = c;
        if (a + b > c && a + c > b && c + b > a) {
            System.out.println("三边构成合法三角形");
            valid = true;
        } else {
            System.out.println("三边无法构成三角形");
            valid = false;
        }
    }

    @Override
    public double area() {
        if (valid) {
            double p = (sideA + sideB + sideC) / 2.0;
            return Math.sqrt(p * (p - sideA) * (p - sideB) * (p - sideC));
        }
        System.out.println("不是三角形，无法计算面积");
        return 0;
    }
}

public class FigureAbstractDemo {
    public static void main(String[] args) {
        Figure myCircle = new Circle(2);
        myCircle.print();

        Figure myTriangle = new Triangle(3, 4, 5);
        myTriangle.print();
    }
}
