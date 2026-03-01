package Send_email;

public class Send_email {

    public static void main(String args[]) {

        Email email = new Email();

        String to = "madhusagar34@gmail.com";
        String from = "javaMailer64@gmail.com";
        String subject = "MY FIRST MAIL USING JAVA";
        String text = "Hello guys";

        int k = email.send(to, from, subject, text);

        if (k == 0) {
            System.out.print("Error");
        } else {
            System.out.print("Success");
        }
    }
}
