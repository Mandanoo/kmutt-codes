public class RegisterNode {
    int studentID;
    int courseID;
    int grade;
    RegisterNode nextStudent;
    RegisterNode nextClass;

    public RegisterNode(int studentID, int courseID, int grade, RegisterNode nextStudent, RegisterNode nextClass) {
        this.studentID = studentID;
        this.courseID = courseID;
        this.grade = grade;
        this.nextStudent = nextStudent;
        this.nextClass = nextClass;
    }

    public RegisterNode(int studentID, int courseID, int grade) {
        this(studentID, courseID, grade, null, null);
    }

    public RegisterNode(int studentID, int courseID) {
        this(studentID, courseID, 10, null, null);
    }

    public int getStudentID() {
        return studentID;
    }

    public void setStudentID(int studentID) {
        this.studentID = studentID;
    }

    public int getCourseID() {
        return courseID;
    }

    public void setCourseID(int courseID) {
        this.courseID = courseID;
    }

    public int getGrade() {
        return grade;
    }

    public void setGrade(int grade) {
        this.grade = grade;
    }

    public RegisterNode getNextStudent() {
        return nextStudent;
    }

    public void setNextStudent(RegisterNode nextStudent) {
        this.nextStudent = nextStudent;
    }

    public RegisterNode getNextClass() {
        return nextClass;
    }

    public void setNextClass(RegisterNode nextClass) {
        this.nextClass = nextClass;
    }




}