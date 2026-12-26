import java.io.FileNotFoundException;

public class ScoreReport {
    public static void main(String[] args) {
        ScoreLoader sl = new ScoreLoader();
        String fileLocation="bin/file/student_score.txt";
        try {
            ScoreLoader.readfile(fileLocation);
        } catch (FileNotFoundException e) {
            System.out.println("main中的catch");
            System.out.println(e);
        }
    }
}
