class NumberRangeException extends Exception
{
    NumberRangeException(String msg)
    {
        super(msg);
    }
}

public class RangeCheck {
    double d1, d2;

    public double divide( ) throws NumberRangeException
    {
        double answer=0;
        if ((d1 < 0) || (d1 > 100) ||(d2 < 0) || (d2 > 100)){
            NumberRangeException ee = new NumberRangeException
            ("输入的数字不在指定的范围！请重新输入。");
            throw ee;
        }
        answer=d1/d2;
        return answer;
    }

    public static void main(String[] args) {
        RangeCheck test = new RangeCheck();
        double[][] pairs = {{12, 6}, {101, 6}, {1, 0}, {0, 0}};
        for (int i = 0; i < pairs.length; i++) {
            test.d1 = pairs[i][0];
            test.d2 = pairs[i][1];
            try {
                System.out.println(test.divide());
            } catch (NumberRangeException e) {
                System.out.println(e.getMessage());
            }
        }
    }
}
