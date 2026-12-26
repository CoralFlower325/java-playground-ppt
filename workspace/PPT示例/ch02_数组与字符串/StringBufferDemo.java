// PPT 2.2 P51-P52：StringBuffer 构造器与四大常用操作（append/toString/getChars/setLength/ensureCapacity）
public class StringBufferDemo {
    public static void main(String[] args) {
        // 三种构造方法：无参(默认容量16)、指定初始容量、从字符串构造
        StringBuffer emptyBuf = new StringBuffer();
        StringBuffer capBuf = new StringBuffer(32);
        StringBuffer sb = new StringBuffer("Hello");
        System.out.println("默认容量=" + emptyBuf.capacity() + ", 指定容量=" + capBuf.capacity());

        // 1. 链式 append 拼接与 toString
        sb.append(", ").append("Java").append('!').append(" 2026");
        System.out.println("1) append 后内容：" + sb.toString() + "（length=" + sb.length() + ", capacity=" + sb.capacity() + "）");

        // 2. charAt / setCharAt / getChars
        System.out.println("2) charAt(0) = " + sb.charAt(0));
        sb.setCharAt(0, 'h');
        char[] slice = new char[4];
        sb.getChars(7, 11, slice, 0);
        System.out.println("   setCharAt(0,'h') 后：" + sb + "；getChars(7,11) = " + new String(slice));

        // 3. ensureCapacity 预扩容与 setLength 截断（PPT 2.2 P52）
        sb.ensureCapacity(512);
        System.out.println("3) ensureCapacity(512) 后 capacity = " + sb.capacity());
        sb.setLength(6);
        System.out.println("   setLength(6) 截断后内容：\"" + sb + "\"（length=" + sb.length() + "）");

        // 4. reverse 反转
        sb.reverse();
        System.out.println("4) reverse() 反转后：" + sb);
    }
}
