public class SparseTableLab {
    public static void main(String[] args) {
        SparseTableLinkedList sp1 = new SparseTableLinkedList(8000, 500);
        sp1.addRegister(501, 10,0);
        RegisterNode temp =sp1.students[501];
        System.out.println(temp.courseID);
        sp1.addRegister(501, 45,1);
        System.out.println(temp.nextClass.courseID);
        sp1.addRegister(600, 45,2);
        sp1.addRegister(700, 45,2);
        temp = sp1.classes[45];

        System.out.print(temp.studentID+ " ");
        System.out.print(temp.nextStudent.studentID+" ");

        System.out.println(temp.nextStudent.nextStudent.studentID);
        //Printing all students in class 45
        sp1.printAllStudents(45);
        System.out.println(temp.grade);

        //gpa for student 501
        sp1.addRegister(712, 10, 10); // 4.0
        sp1.addRegister(712, 45, 9);  // 3.0
        sp1.addRegister(712, 99, 8);  // 2.0

        sp1.calculateGPA(712);

    }

}
