public class SparseTableLinkedList {

    RegisterNode[] students;
    RegisterNode[] classes;

    public SparseTableLinkedList(int amountOfStudents, int amountOfClasses) {
        students = new RegisterNode[amountOfStudents];
        classes = new RegisterNode[amountOfClasses];
    }

    public RegisterNode addRegister(int newStudentID, int newClassID) {

        if (newStudentID < 0 || newStudentID >= students.length ||
                newClassID < 0 || newClassID >= classes.length) {
            return null;
        }
        if (isRegister(newStudentID, newClassID)) {
            return null;
        }

        RegisterNode newRegis = new RegisterNode(newStudentID, newClassID);
        RegisterNode temp;

        if (students[newStudentID] == null) {
            students[newStudentID] = newRegis;
        } else if (newClassID < students[newStudentID].courseID) {
            newRegis.nextClass = students[newStudentID];
            students[newStudentID] = newRegis;
        } else {
            for (temp = students[newStudentID];
                 temp.nextClass != null && temp.nextClass.courseID < newClassID;
                 temp = temp.nextClass) {
            }
            newRegis.nextClass = temp.nextClass;
            temp.nextClass = newRegis;
        }

        if (classes[newClassID] == null) {
            classes[newClassID] = newRegis;
        } else if (newStudentID < classes[newClassID].studentID) {
            newRegis.nextStudent = classes[newClassID];
            classes[newClassID] = newRegis;
        } else {
            for (temp = classes[newClassID];
                 temp.nextStudent != null && temp.nextStudent.studentID < newStudentID;
                 temp = temp.nextStudent) {
            }
            newRegis.nextStudent = temp.nextStudent;
            temp.nextStudent = newRegis;
        }

        return newRegis;
    }

    public boolean isRegister(int studentID, int classID) {

        if (studentID < 0 || studentID >= students.length ||
                classID < 0 || classID >= classes.length) {
            return false;
        }

        RegisterNode temp;

        if (students[studentID] == null) {
            return false;
        } else {
            for (temp = students[studentID];
                 temp != null && temp.courseID < classID;
                 temp = temp.nextClass) {
            }
            if (temp == null || temp.courseID > classID) {
                return false;
            } else {
                return true;
            }
        }
    }

    public void printAllStudents(int classID) {
        if (classID < 0 || classID >= classes.length) {
            System.out.println("Invalid class ID.");
            return;
        }

        if (classes[classID] == null) {
            System.out.println("No students in class " + classID);
            return;
        }

        for (RegisterNode temp = classes[classID]; temp != null; temp = temp.nextStudent) {
            System.out.print(temp.studentID + " ");
        }
        System.out.println();
    }

    public RegisterNode addRegister(int newStudentID, int newClassID, int newGrade) {
        RegisterNode n = addRegister(newStudentID, newClassID);
        if (n == null) return null;  // ✅ Fixed: null check before setGrade
        n.setGrade(newGrade);
        return n;
    }

    public void calculateGPA(int studentID) {
        if (studentID < 0 || studentID >= students.length) {
            System.out.println("Invalid student ID.");
            return;
        }

        if (students[studentID] == null) {
            System.out.println("Student " + studentID + " has no registered classes.");
            return;
        }

        double totalPoints = 0.0;
        int totalClasses = 0;

        for (RegisterNode temp = students[studentID]; temp != null; temp = temp.nextClass) {
            totalPoints += gradeToPoint(temp.grade);
            totalClasses++;
        }

        double gpa = totalPoints / totalClasses;
        System.out.printf("Student %d GPA: %.2f%n", studentID, gpa);
    }

    private double gradeToPoint(int grade) {
        if (grade >= 10) return 4.0;
        if (grade == 9)  return 3.0;
        if (grade == 8)  return 2.0;
        if (grade == 7)  return 1.0;
        return 0.0;
    }

}
