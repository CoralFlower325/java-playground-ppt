import java.io.IOException;

class SelectingException extends IOException
{
    public SelectingException(){};
    public SelectingException(String msg){
        super(msg);
    }
}

public class Test {
    int totalCount = 50;

    public void select(int aCount) throws SelectingException
    {
        if(aCount>totalCount) {
            throw new SelectingException(
            "无法从"+totalCount+"名同学中选出"+aCount+"名同学");
        }
    }

    public static void main(String[] args) {
        Test test = new Test();
        try {
            test.select(50);
            System.out.println("选取 50 人成功");
            test.select(51);
        } catch (SelectingException e) {
            System.out.println(e.getMessage());
        }
    }
}
