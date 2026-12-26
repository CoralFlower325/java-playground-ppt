import java.util.Date;
import java.util.*;

public class AppletEx extends java.applet.Applet {
    public static void main(String[] args) {
        java.util.Date today = new java.util.Date();
        Date copy = new Date(today.getTime());
        System.out.println(today.getClass().getName());
        System.out.println(today.getClass() == copy.getClass());
    }
}
