import java.awt.*;
import java.awt.event.*;
class KeyListenerDemo extends Frame implements KeyListener
{
    KeyListenerDemo(String title)
    {  super(title);
        addKeyListener(this);
        setSize(300,300);
        addWindowListener(new WindowAdapter() {
            public void windowClosing(WindowEvent e) {
                e.getWindow().dispose();
            }
        });
        setVisible(true);
    }
    public void keyPressed(KeyEvent e)
    { System.out.println("Key Pressed:virtual key code="+e.getKeyCode());
    }
    public void keyReleased(KeyEvent e)
    { System.out.println("Key Released:virtual key code="+e.getKeyCode());
    }
    public void keyTyped(KeyEvent e)
    { System.out.println("Key typed:character="+e.getKeyChar());
    }
    public static void main(String[] args)
    { new KeyListenerDemo("Key Listener Demo");
    }
}
